import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  useCreateSection,
  useDeleteSection,
  useListDocuments,
  useListSections,
  useUpdateSection,
} from "@/hooks/useDocuments";
import type { Section } from "@/types";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Section colour helpers ───────────────────────────────────────────────────

const SECTION_COLORS = [
  "section-1",
  "section-2",
  "section-3",
  "section-4",
  "section-5",
  "section-6",
  "section-7",
  "section-8",
] as const;

type SectionColor = (typeof SECTION_COLORS)[number];

function sectionColorStyle(color: string): React.CSSProperties {
  const match = color.match(/^section-([1-8])$/);
  if (match) return { backgroundColor: `oklch(var(--section-${match[1]}))` };
  return { backgroundColor: color };
}

/** Auto-pick next unused colour, cycling if all are taken */
function pickNextColor(usedColors: string[]): SectionColor {
  const available = SECTION_COLORS.find((c) => !usedColors.includes(c));
  return available ?? SECTION_COLORS[usedColors.length % SECTION_COLORS.length];
}

// ─── Color picker swatches ───────────────────────────────────────────────────

function ColorSwatchPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (c: string) => void;
}) {
  return (
    <div className="flex items-center gap-1.5" aria-label="Pick section colour">
      {SECTION_COLORS.map((c) => {
        const isActive = value === c;
        return (
          <button
            key={c}
            type="button"
            aria-label={c}
            aria-pressed={isActive}
            onClick={() => onChange(c)}
            style={sectionColorStyle(c)}
            className={`h-5 w-5 shrink-0 rounded-full transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              isActive
                ? "scale-110 ring-2 ring-ring ring-offset-1 ring-offset-card"
                : "opacity-70 hover:opacity-100 hover:scale-110"
            }`}
          />
        );
      })}
    </div>
  );
}

// ─── Section row (display) ───────────────────────────────────────────────────

interface SectionManagerProps {
  open: boolean;
  onClose: () => void;
}

interface EditingState {
  id: bigint;
  name: string;
  color: string;
}

function SectionRow({
  section,
  docCount,
  onEdit,
  onDelete,
}: {
  section: Section;
  docCount: number;
  onEdit: (s: Section) => void;
  onDelete: (s: Section) => void;
}) {
  const dotStyle = section.color ? sectionColorStyle(section.color) : undefined;

  return (
    <div
      className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted/50"
      data-ocid={`section-row-${section.id}`}
    >
      {dotStyle && (
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={dotStyle}
          aria-hidden="true"
        />
      )}
      <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
        {section.name}
      </span>
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
        {docCount} doc{docCount !== 1 ? "s" : ""}
      </span>
      <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
        <button
          type="button"
          onClick={() => onEdit(section)}
          aria-label={`Rename ${section.name}`}
          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-ocid={`edit-section-${section.id}`}
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(section)}
          aria-label={`Delete ${section.name}`}
          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          data-ocid={`delete-section-${section.id}`}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

// ─── Inline edit row ──────────────────────────────────────────────────────────

function InlineEditRow({
  initial,
  initialColor,
  existingNames,
  onSave,
  onCancel,
  isPending,
}: {
  initial: string;
  initialColor: string;
  existingNames: string[];
  onSave: (name: string, color: string) => void;
  onCancel: () => void;
  isPending: boolean;
}) {
  const [value, setValue] = useState(initial);
  const [color, setColor] = useState(initialColor);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const trimmed = value.trim();
  const isDuplicate =
    trimmed.toLowerCase() !== initial.toLowerCase() &&
    existingNames.some((n) => n.toLowerCase() === trimmed.toLowerCase());
  const isInvalid = !trimmed || trimmed.length > 50 || isDuplicate;

  return (
    <div className="flex flex-col gap-2 px-2 py-2">
      <div className="flex items-center gap-2">
        <Input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !isInvalid && !isPending)
              onSave(trimmed, color);
            if (e.key === "Escape") onCancel();
          }}
          className="h-8 min-w-0 flex-1 text-sm"
          maxLength={50}
          aria-invalid={isInvalid}
          data-ocid="section-name-input"
        />
        <button
          type="button"
          disabled={isInvalid || isPending}
          onClick={() => onSave(trimmed, color)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground transition-opacity disabled:opacity-40 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Save"
          data-ocid="section-save-btn"
        >
          {isPending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <span className="text-xs font-bold">✓</span>
          )}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Cancel"
          data-ocid="section-cancel-btn"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <ColorSwatchPicker value={color} onChange={setColor} />
      {isDuplicate && (
        <p className="sr-only" role="alert">
          A section with this name already exists.
        </p>
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function SectionManager({ open, onClose }: SectionManagerProps) {
  const { data: sections = [] } = useListSections();
  const { data: allDocs = [] } = useListDocuments();
  const createSection = useCreateSection();
  const updateSection = useUpdateSection();
  const deleteSection = useDeleteSection();

  const [editing, setEditing] = useState<EditingState | null>(null);
  const [addingNew, setAddingNew] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Section | null>(null);

  const customSections = sections.filter((s) => !s.isBuiltIn);

  const docCountFor = (id: bigint) =>
    allDocs.filter((d) => d.sectionId === id).length;

  const existingNames = sections.map((s) => s.name);
  const usedCustomColors = customSections.map((s) => s.color).filter(Boolean);

  function handleSaveEdit(name: string, color: string) {
    if (!editing) return;
    updateSection.mutate(
      { id: editing.id, name, color },
      {
        onSuccess: () => {
          toast.success("Section updated");
          setEditing(null);
        },
        onError: (err) => {
          toast.error(err instanceof Error ? err.message : "Update failed");
        },
      },
    );
  }

  function handleCreate(name: string, color: string) {
    createSection.mutate(
      { name, color },
      {
        onSuccess: () => {
          toast.success("Section created");
          setAddingNew(false);
        },
        onError: (err) => {
          toast.error(err instanceof Error ? err.message : "Create failed");
        },
      },
    );
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    deleteSection.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success("Section deleted. Documents moved to Other.");
        setDeleteTarget(null);
      },
      onError: (err) => {
        toast.error(err instanceof Error ? err.message : "Delete failed");
        setDeleteTarget(null);
      },
    });
  }

  const deleteDocCount = deleteTarget ? docCountFor(deleteTarget.id) : 0;
  const newNamesForCreate = existingNames.filter(
    (n) => n !== (editing?.name ?? ""),
  );
  const nextColor = pickNextColor(usedCustomColors);

  return (
    <>
      <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
        <DialogContent className="max-w-md" data-ocid="section-manager-dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-base font-semibold">
              Manage Sections
            </DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-4">
            {/* Info note */}
            <div className="rounded-lg border border-border bg-muted/40 px-3.5 py-3">
              <p className="text-xs leading-relaxed text-muted-foreground">
                Built-in sections (Certificates, Reports, Other, and Policy
                sections) cannot be renamed or deleted. Add your own custom
                sections below.
              </p>
            </div>

            {/* Custom sections list */}
            <div className="flex flex-col">
              <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Your Custom Sections
              </p>

              <div className="rounded-lg border border-border bg-card">
                {customSections.length === 0 && !addingNew ? (
                  <p className="px-3.5 py-4 text-sm text-muted-foreground">
                    No custom sections yet. Add one below.
                  </p>
                ) : (
                  <div className="p-1">
                    {customSections.map((section) =>
                      editing?.id === section.id ? (
                        <InlineEditRow
                          key={section.id.toString()}
                          initial={editing.name}
                          initialColor={editing.color}
                          existingNames={existingNames.filter(
                            (n) => n !== section.name,
                          )}
                          onSave={handleSaveEdit}
                          onCancel={() => setEditing(null)}
                          isPending={updateSection.isPending}
                        />
                      ) : (
                        <SectionRow
                          key={section.id.toString()}
                          section={section}
                          docCount={docCountFor(section.id)}
                          onEdit={(s) =>
                            setEditing({
                              id: s.id,
                              name: s.name,
                              color: s.color || "section-1",
                            })
                          }
                          onDelete={(s) => setDeleteTarget(s)}
                        />
                      ),
                    )}

                    {addingNew && (
                      <InlineEditRow
                        initial=""
                        initialColor={nextColor}
                        existingNames={newNamesForCreate}
                        onSave={handleCreate}
                        onCancel={() => setAddingNew(false)}
                        isPending={createSection.isPending}
                      />
                    )}
                  </div>
                )}

                {!addingNew && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(null);
                      setAddingNew(true);
                    }}
                    className="flex w-full items-center gap-2 border-t border-border px-3.5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-muted/50"
                    data-ocid="add-section-btn"
                  >
                    <Plus className="h-4 w-4" />
                    Add new section
                  </button>
                )}
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <Button
                variant="outline"
                onClick={onClose}
                data-ocid="section-manager-close"
              >
                Done
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="delete-section-dialog">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              Delete section?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete{" "}
              <strong>&ldquo;{deleteTarget?.name}&rdquo;</strong>.
              {deleteDocCount > 0 ? (
                <span className="mt-1 block">
                  <strong>{deleteDocCount}</strong> document
                  {deleteDocCount !== 1 ? "s" : ""} will be moved to{" "}
                  <strong>Other</strong>.
                </span>
              ) : (
                <span className="mt-1 block">
                  This section has no documents.
                </span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="delete-section-cancel">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteSection.isPending}
              data-ocid="delete-section-confirm"
            >
              {deleteSection.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Delete section
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

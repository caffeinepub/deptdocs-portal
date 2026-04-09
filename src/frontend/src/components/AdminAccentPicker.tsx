import { useAccentColour, useSetAccentColour } from "@/hooks/useDocuments";
import { useIsAdmin } from "@/hooks/useDocuments";
import { Check, Palette, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface AccentOption {
  id: string;
  label: string;
  /** OKLCH light value */
  lightOklch: string;
  /** OKLCH dark value */
  darkOklch: string;
  /** Preview swatch colour (CSS) */
  swatch: string;
}

const ACCENT_OPTIONS: AccentOption[] = [
  {
    id: "indigo",
    label: "Indigo",
    lightOklch: "0.44 0.19 265",
    darkOklch: "0.68 0.18 258",
    swatch: "oklch(0.44 0.19 265)",
  },
  {
    id: "teal",
    label: "Teal",
    lightOklch: "0.48 0.14 180",
    darkOklch: "0.68 0.14 180",
    swatch: "oklch(0.48 0.14 180)",
  },
  {
    id: "amber",
    label: "Amber",
    lightOklch: "0.55 0.17 85",
    darkOklch: "0.75 0.17 85",
    swatch: "oklch(0.55 0.17 85)",
  },
  {
    id: "rose",
    label: "Rose",
    lightOklch: "0.52 0.2 15",
    darkOklch: "0.68 0.2 15",
    swatch: "oklch(0.52 0.2 15)",
  },
  {
    id: "violet",
    label: "Violet",
    lightOklch: "0.46 0.22 300",
    darkOklch: "0.66 0.2 300",
    swatch: "oklch(0.46 0.22 300)",
  },
  {
    id: "emerald",
    label: "Emerald",
    lightOklch: "0.5 0.16 155",
    darkOklch: "0.7 0.16 155",
    swatch: "oklch(0.5 0.16 155)",
  },
];

function applyAccentLive(option: AccentOption) {
  const isDark = document.documentElement.classList.contains("dark");
  const oklch = isDark ? option.darkOklch : option.lightOklch;
  document.documentElement.style.setProperty("--accent-admin", oklch);
  document.documentElement.style.setProperty("--primary", oklch);
  document.documentElement.style.setProperty("--ring", oklch);
  document.documentElement.style.setProperty("--sidebar-primary", oklch);
}

/** Loads the stored accent and applies it globally on mount. */
export function useApplyStoredAccent() {
  const { data: stored } = useAccentColour();

  useEffect(() => {
    if (!stored) return;
    const option = ACCENT_OPTIONS.find((o) => o.id === stored);
    if (option) applyAccentLive(option);
  }, [stored]);
}

interface Props {
  /** Controlled open state — optional; if omitted the component manages its own */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function AdminAccentPicker({
  open: controlledOpen,
  onOpenChange,
}: Props) {
  const isAdmin = useIsAdmin();
  const { data: currentAccent } = useAccentColour();
  const setAccentMutation = useSetAccentColour();
  const [internalOpen, setInternalOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const open = controlledOpen ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, setOpen]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, setOpen]);

  if (!isAdmin) return null;

  const handleSelect = async (option: AccentOption) => {
    applyAccentLive(option);
    await setAccentMutation.mutateAsync(option.id);
    setOpen(false);
  };

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => setOpen(!open)}
        aria-label="Admin settings"
        aria-expanded={open}
        data-ocid="admin-settings-btn"
      >
        <Palette className="h-4 w-4" />
      </button>

      {open && (
        <div
          className="absolute right-0 top-10 z-50 w-80 rounded-xl border border-border bg-card shadow-elevated animate-fade-up"
          aria-modal="true"
          aria-label="Admin Settings"
          data-ocid="admin-accent-panel"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-foreground">
                Admin Settings
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                System accent colour
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Close"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4">
            <p className="mb-3 text-xs text-muted-foreground">
              Choose a system-wide accent colour. All users will see this
              change.
            </p>

            <div className="grid grid-cols-3 gap-2">
              {ACCENT_OPTIONS.map((option) => {
                const isSelected = currentAccent === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelect(option)}
                    disabled={setAccentMutation.isPending}
                    className="group relative flex flex-col items-center gap-1.5 rounded-lg border border-border p-2.5 transition-colors hover:border-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
                    data-ocid={`accent-swatch-${option.id}`}
                    aria-pressed={isSelected}
                  >
                    <span
                      className="h-9 w-full rounded-md transition-transform group-hover:scale-[1.03]"
                      style={{ background: option.swatch }}
                    />
                    <span className="text-xs font-medium text-foreground">
                      {option.label}
                    </span>
                    {isSelected && (
                      <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                        <Check className="h-2.5 w-2.5 text-primary-foreground" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {setAccentMutation.isError && (
              <p className="mt-2 text-xs text-destructive">
                Failed to save. Please try again.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export { ACCENT_OPTIONS };

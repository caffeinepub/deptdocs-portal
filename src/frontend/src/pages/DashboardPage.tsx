import { useSearchContext } from "@/App";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useDocumentCounts,
  useIsAdmin,
  useListDocuments,
  useListSections,
} from "@/hooks/useDocuments";
import type { Document, Section } from "@/types";
import { SortField, SortOrder } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowUpDown,
  Calendar,
  FileText,
  Search,
  ShieldCheck,
  SortAsc,
  Upload,
  User,
} from "lucide-react";
import { useMemo, useState } from "react";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatFileSize(bytes: bigint): string {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getSectionName(sectionId: bigint, sections: Section[]): string {
  return sections.find((s) => s.id === sectionId)?.name ?? "Unknown";
}

function getSectionColor(sectionId: bigint, sections: Section[]): string {
  return sections.find((s) => s.id === sectionId)?.color ?? "";
}

/** Resolve a section color token to inline CSS for the badge dot */
function sectionColorStyle(color: string): React.CSSProperties {
  const match = color.match(/^section-([1-8])$/);
  if (match) return { backgroundColor: `oklch(var(--section-${match[1]}))` };
  return { backgroundColor: color };
}

/** Returns Tailwind classes for the badge based on color token */
function getSectionBadgeStyle(color: string): React.CSSProperties {
  const match = color.match(/^section-([1-8])$/);
  if (match) {
    return {
      borderColor: `oklch(var(--section-${match[1]}) / 0.35)`,
      backgroundColor: `oklch(var(--section-${match[1]}) / 0.1)`,
      color: `oklch(var(--section-${match[1]}))`,
    };
  }
  return {};
}

function TableRowSkeleton({ cols }: { cols: number }) {
  return (
    <TableRow>
      {Array.from({ length: cols }, (_, i) => `col-${i}`).map((k) => (
        <TableCell key={k}>
          <Skeleton className="h-4 w-full" />
        </TableCell>
      ))}
    </TableRow>
  );
}

// ─── Sort button ──────────────────────────────────────────────────────────────

function SortButton({
  label,
  field,
  active,
  order,
  onSort,
  ocid,
}: {
  label: string;
  field: SortField;
  active: boolean;
  order: SortOrder;
  onSort: (f: SortField) => void;
  ocid: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onSort(field)}
      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
      data-ocid={ocid}
    >
      {label}
      {active ? (
        <SortAsc
          className={`h-3.5 w-3.5 text-primary ${order === SortOrder.Desc ? "rotate-180" : ""}`}
        />
      ) : (
        <ArrowUpDown className="h-3.5 w-3.5 opacity-35" />
      )}
    </button>
  );
}

// ─── Document row ─────────────────────────────────────────────────────────────

function DocRow({
  doc,
  showUploader,
  sections,
}: {
  doc: Document;
  showUploader: boolean;
  sections: Section[];
}) {
  const navigate = useNavigate();
  const sectionName = getSectionName(doc.sectionId, sections);
  const sectionColor = getSectionColor(doc.sectionId, sections);
  const badgeStyle = sectionColor ? getSectionBadgeStyle(sectionColor) : {};

  return (
    <TableRow
      className="cursor-pointer transition-colors hover:bg-muted/40"
      onClick={() =>
        navigate({ to: "/documents/$id", params: { id: doc.id.toString() } })
      }
      data-ocid={`doc-row-${doc.id}`}
    >
      <TableCell>
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-primary/10">
            <FileText className="h-3.5 w-3.5 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {doc.name}
            </p>
            {doc.description && (
              <p className="truncate text-xs text-muted-foreground mt-0.5 leading-snug">
                {doc.description}
              </p>
            )}
          </div>
        </div>
      </TableCell>
      {showUploader && (
        <TableCell>
          <span className="text-sm text-muted-foreground">
            {doc.uploaderName || "Unknown"}
          </span>
        </TableCell>
      )}
      <TableCell>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="h-3 w-3 flex-shrink-0" />
          <span>{formatDate(doc.uploadDate)}</span>
        </div>
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          className="text-[11px] font-medium"
          style={badgeStyle}
        >
          {sectionColor && (
            <span
              className="mr-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full"
              style={sectionColorStyle(sectionColor)}
              aria-hidden="true"
            />
          )}
          {sectionName}
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        <span className="tabular-nums text-xs text-muted-foreground">
          {formatFileSize(doc.fileSize)}
        </span>
      </TableCell>
      <TableCell onClick={(e) => e.stopPropagation()} className="text-right">
        <Button
          size="sm"
          variant="outline"
          className="h-7 px-3 text-xs font-medium"
          onClick={() =>
            navigate({
              to: "/documents/$id",
              params: { id: doc.id.toString() },
            })
          }
          data-ocid={`view-btn-${doc.id}`}
        >
          View
        </Button>
      </TableCell>
    </TableRow>
  );
}

// ─── Table header shared ──────────────────────────────────────────────────────

function DocTableHeader({
  sortField,
  sortOrder,
  toggleSort,
  showUploader,
}: {
  sortField: SortField;
  sortOrder: SortOrder;
  toggleSort: (f: SortField) => void;
  showUploader?: boolean;
}) {
  return (
    <TableRow className="border-b border-border bg-muted/30 hover:bg-muted/30">
      <TableHead className="w-[38%] py-3">
        <SortButton
          label="Name"
          field={SortField.Name}
          active={sortField === SortField.Name}
          order={sortOrder}
          onSort={toggleSort}
          ocid="sort-name"
        />
      </TableHead>
      {showUploader && <TableHead className="py-3">Uploader</TableHead>}
      <TableHead className="py-3">
        <SortButton
          label="Date"
          field={SortField.UploadDate}
          active={sortField === SortField.UploadDate}
          order={sortOrder}
          onSort={toggleSort}
          ocid="sort-date"
        />
      </TableHead>
      <TableHead className="py-3">Section</TableHead>
      <TableHead className="py-3 text-right">Size</TableHead>
      <TableHead className="w-20 py-3" />
    </TableRow>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyState({ search }: { search?: string } = {}) {
  const navigate = useNavigate();
  return (
    <TableRow>
      <TableCell colSpan={6}>
        <div
          className="flex flex-col items-center justify-center gap-4 py-20 text-center"
          data-ocid="empty-state"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-card shadow-subtle">
            <FileText className="h-6 w-6 text-muted-foreground/60" />
          </div>
          <div>
            <p className="font-display text-base font-semibold text-foreground">
              No documents found
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {search
                ? `No results for "${search}"`
                : "Upload your first document to get started"}
            </p>
          </div>
          {!search && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: "/upload" })}
              data-ocid="empty-upload-cta"
              className="gap-2"
            >
              <Upload className="h-4 w-4" />
              Upload Document
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}

// ─── Admin grouped view ───────────────────────────────────────────────────────

interface UploaderGroup {
  uploaderName: string;
  uploaderId: string;
  docs: Document[];
}

function groupByUploader(docs: Document[]): UploaderGroup[] {
  const map = new Map<string, UploaderGroup>();
  for (const doc of docs) {
    const key = doc.uploader.toString();
    if (!map.has(key)) {
      map.set(key, {
        uploaderName: doc.uploaderName || "Unknown",
        uploaderId: key,
        docs: [],
      });
    }
    map.get(key)!.docs.push(doc);
  }
  return Array.from(map.values()).sort((a, b) =>
    a.uploaderName.localeCompare(b.uploaderName),
  );
}

function AdminGroupedTable({
  docs,
  isLoading,
  sortField,
  sortOrder,
  toggleSort,
  sections,
}: {
  docs: Document[];
  isLoading: boolean;
  sortField: SortField;
  sortOrder: SortOrder;
  toggleSort: (f: SortField) => void;
  sections: Section[];
}) {
  const groups = useMemo(() => groupByUploader(docs), [docs]);

  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-subtle">
        <Table>
          <TableHeader>
            <DocTableHeader
              sortField={sortField}
              sortOrder={sortOrder}
              toggleSort={toggleSort}
            />
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }, (_, i) => `sk-admin-${i}`).map((k) => (
              <TableRowSkeleton key={k} cols={6} />
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (groups.length === 0) {
    return (
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-subtle">
        <Table>
          <TableBody>
            <EmptyState />
          </TableBody>
        </Table>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5" data-ocid="admin-grouped-view">
      {groups.map((group) => (
        <div
          key={group.uploaderId}
          className="overflow-hidden rounded-xl border border-border bg-card shadow-subtle"
          data-ocid={`uploader-group-${group.uploaderId}`}
        >
          <div className="flex items-center gap-2.5 border-b border-border bg-muted/30 px-4 py-2.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/12">
              <User className="h-3 w-3 text-primary" />
            </div>
            <span className="text-sm font-semibold text-foreground">
              {group.uploaderName}
            </span>
            <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
              {group.docs.length} doc{group.docs.length !== 1 ? "s" : ""}
            </span>
          </div>
          <Table>
            <TableHeader>
              <DocTableHeader
                sortField={sortField}
                sortOrder={sortOrder}
                toggleSort={toggleSort}
              />
            </TableHeader>
            <TableBody>
              {group.docs.map((doc) => (
                <DocRow
                  key={doc.id.toString()}
                  doc={doc}
                  showUploader={false}
                  sections={sections}
                />
              ))}
            </TableBody>
          </Table>
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const navigate = useNavigate();
  const { searchQuery: ctxSearch, activeSectionId: ctxSectionId } =
    useSearchContext();

  const [localSearch, setLocalSearch] = useState("");
  const [filterSectionId, setFilterSectionId] = useState<bigint | "All">("All");
  const [sortField, setSortField] = useState<SortField>(SortField.UploadDate);
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.Desc);

  const isAdmin = useIsAdmin();
  const { data: sections = [] } = useListSections();

  const effectiveSectionId =
    ctxSectionId ?? (filterSectionId === "All" ? undefined : filterSectionId);
  const effectiveSearch = ctxSearch || localSearch;

  const { data: documents, isLoading } = useListDocuments({
    sortField,
    sortOrder,
    sectionId: effectiveSectionId,
    keyword: effectiveSearch || undefined,
  });

  const counts = useDocumentCounts();
  const activeFilter = ctxSectionId ?? filterSectionId;

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortOrder((o) =>
        o === SortOrder.Desc ? SortOrder.Asc : SortOrder.Desc,
      );
    } else {
      setSortField(field);
      setSortOrder(SortOrder.Desc);
    }
  }

  const docs = documents ?? [];
  const totalCount = counts.All ?? 0;

  const filterItems = [
    { label: "All", id: "All" as const, color: "" },
    ...sections.map((s) => ({ label: s.name, id: s.id, color: s.color })),
  ];

  return (
    <div
      className="flex flex-col gap-6 animate-fade-up"
      data-ocid="dashboard-page"
    >
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-xl font-semibold text-foreground">
              Documents
            </h1>
            {isAdmin && (
              <span
                className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary"
                data-ocid="admin-badge"
              >
                <ShieldCheck className="h-3 w-3" />
                Admin
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {totalCount} document{totalCount !== 1 ? "s" : ""}
            {isAdmin ? " across all users" : " in your account"}
          </p>
        </div>
        <Button
          onClick={() => navigate({ to: "/upload" })}
          data-ocid="upload-cta"
          className="gap-2 shrink-0"
        >
          <Upload className="h-4 w-4" />
          Upload
        </Button>
      </div>

      {/* Filter tabs + local search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Filter by section"
          data-ocid="category-filters"
        >
          {filterItems.map(({ label, id, color }) => {
            const isActive = activeFilter === id;
            const count =
              id === "All" ? (counts.All ?? 0) : (counts[id.toString()] ?? 0);

            // Derive filter button dot style for non-All items
            const match =
              id !== "All" && color ? color.match(/^section-([1-8])$/) : null;
            const dotBg = match
              ? `oklch(var(--section-${match[1]}))`
              : undefined;

            return (
              <button
                type="button"
                key={id === "All" ? "All" : id.toString()}
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilterSectionId(id)}
                data-ocid={`filter-${id === "All" ? "all" : id.toString()}`}
                className={[
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-smooth",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-subtle"
                    : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground",
                ].join(" ")}
              >
                {dotBg && !isActive && (
                  <span
                    className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: dotBg }}
                    aria-hidden="true"
                  />
                )}
                {label}
                <span
                  className={[
                    "rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums",
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-background text-muted-foreground",
                  ].join(" ")}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative min-w-0 sm:w-60" data-ocid="search-bar">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search documents…"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="h-9 pl-9 text-sm"
            aria-label="Search documents"
            data-ocid="search-input"
          />
        </div>
      </div>

      {/* Table */}
      {isAdmin ? (
        <AdminGroupedTable
          docs={docs}
          isLoading={isLoading}
          sortField={sortField}
          sortOrder={sortOrder}
          toggleSort={toggleSort}
          sections={sections}
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-subtle">
          <Table>
            <TableHeader>
              <DocTableHeader
                sortField={sortField}
                sortOrder={sortOrder}
                toggleSort={toggleSort}
              />
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }, (_, i) => `sk-row-${i}`).map((k) => (
                  <TableRowSkeleton key={k} cols={5} />
                ))
              ) : docs.length === 0 ? (
                <EmptyState search={effectiveSearch || undefined} />
              ) : (
                docs.map((doc) => (
                  <DocRow
                    key={doc.id.toString()}
                    doc={doc}
                    showUploader={false}
                    sections={sections}
                  />
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

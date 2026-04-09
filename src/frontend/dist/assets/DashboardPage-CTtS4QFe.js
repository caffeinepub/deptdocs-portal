import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, u as useNavigate, b as useSearchContext, r as reactExports, S as SortField, d as SortOrder, e as useIsAdmin, f as useListSections, g as useListDocuments, h as useDocumentCounts, i as ShieldCheck, B as Button, U as Upload, I as Input, F as FileText } from "./index-DVeWkrm8.js";
import { S as Skeleton, B as Badge } from "./skeleton-TEiUsuW_.js";
import { U as User, C as Calendar } from "./user-BDHqgc7x.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
];
const ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }],
  ["path", { d: "M11 12h4", key: "q8tih4" }],
  ["path", { d: "M11 16h7", key: "uosisv" }],
  ["path", { d: "M11 20h10", key: "jvxblo" }]
];
const ArrowUpNarrowWide = createLucideIcon("arrow-up-narrow-wide", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
function Table({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "table-container",
      className: "relative w-full overflow-x-auto",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "table",
        {
          "data-slot": "table",
          className: cn("w-full caption-bottom text-sm", className),
          ...props
        }
      )
    }
  );
}
function TableHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "thead",
    {
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props
    }
  );
}
function TableBody({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tbody",
    {
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
}
function TableRow({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tr",
    {
      "data-slot": "table-row",
      className: cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      ),
      ...props
    }
  );
}
function TableHead({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "th",
    {
      "data-slot": "table-head",
      className: cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCell({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "td",
    {
      "data-slot": "table-cell",
      className: cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function formatFileSize(bytes) {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function formatDate(ts) {
  const ms = Number(ts / 1000000n);
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function getSectionName(sectionId, sections) {
  var _a;
  return ((_a = sections.find((s) => s.id === sectionId)) == null ? void 0 : _a.name) ?? "Unknown";
}
function getSectionColor(sectionId, sections) {
  var _a;
  return ((_a = sections.find((s) => s.id === sectionId)) == null ? void 0 : _a.color) ?? "";
}
function sectionColorStyle(color) {
  const match = color.match(/^section-([1-8])$/);
  if (match) return { backgroundColor: `oklch(var(--section-${match[1]}))` };
  return { backgroundColor: color };
}
function getSectionBadgeStyle(color) {
  const match = color.match(/^section-([1-8])$/);
  if (match) {
    return {
      borderColor: `oklch(var(--section-${match[1]}) / 0.35)`,
      backgroundColor: `oklch(var(--section-${match[1]}) / 0.1)`,
      color: `oklch(var(--section-${match[1]}))`
    };
  }
  return {};
}
function TableRowSkeleton({ cols }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: Array.from({ length: cols }, (_, i) => `col-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, k)) });
}
function SortButton({
  label,
  field,
  active,
  order,
  onSort,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onSort(field),
      className: "inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground",
      "data-ocid": ocid,
      children: [
        label,
        active ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          ArrowUpNarrowWide,
          {
            className: `h-3.5 w-3.5 text-primary ${order === SortOrder.Desc ? "rotate-180" : ""}`
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "h-3.5 w-3.5 opacity-35" })
      ]
    }
  );
}
function DocRow({
  doc,
  showUploader,
  sections
}) {
  const navigate = useNavigate();
  const sectionName = getSectionName(doc.sectionId, sections);
  const sectionColor = getSectionColor(doc.sectionId, sections);
  const badgeStyle = sectionColor ? getSectionBadgeStyle(sectionColor) : {};
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    TableRow,
    {
      className: "cursor-pointer transition-colors hover:bg-muted/40",
      onClick: () => navigate({ to: "/documents/$id", params: { id: doc.id.toString() } }),
      "data-ocid": `doc-row-${doc.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-3.5 w-3.5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-medium text-foreground", children: doc.name }),
            doc.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-xs text-muted-foreground mt-0.5 leading-snug", children: doc.description })
          ] })
        ] }) }),
        showUploader && /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: doc.uploaderName || "Unknown" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(doc.uploadDate) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: "text-[11px] font-medium",
            style: badgeStyle,
            children: [
              sectionColor && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "mr-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full",
                  style: sectionColorStyle(sectionColor),
                  "aria-hidden": "true"
                }
              ),
              sectionName
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums text-xs text-muted-foreground", children: formatFileSize(doc.fileSize) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { onClick: (e) => e.stopPropagation(), className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "outline",
            className: "h-7 px-3 text-xs font-medium",
            onClick: () => navigate({
              to: "/documents/$id",
              params: { id: doc.id.toString() }
            }),
            "data-ocid": `view-btn-${doc.id}`,
            children: "View"
          }
        ) })
      ]
    }
  );
}
function DocTableHeader({
  sortField,
  sortOrder,
  toggleSort,
  showUploader
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "border-b border-border bg-muted/30 hover:bg-muted/30", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "w-[38%] py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      SortButton,
      {
        label: "Name",
        field: SortField.Name,
        active: sortField === SortField.Name,
        order: sortOrder,
        onSort: toggleSort,
        ocid: "sort-name"
      }
    ) }),
    showUploader && /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-3", children: "Uploader" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      SortButton,
      {
        label: "Date",
        field: SortField.UploadDate,
        active: sortField === SortField.UploadDate,
        order: sortOrder,
        onSort: toggleSort,
        ocid: "sort-date"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-3", children: "Section" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "py-3 text-right", children: "Size" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "w-20 py-3" })
  ] });
}
function EmptyState({ search } = {}) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { colSpan: 6, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center gap-4 py-20 text-center",
      "data-ocid": "empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-card shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-6 w-6 text-muted-foreground/60" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-semibold text-foreground", children: "No documents found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: search ? `No results for "${search}"` : "Upload your first document to get started" })
        ] }),
        !search && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => navigate({ to: "/upload" }),
            "data-ocid": "empty-upload-cta",
            className: "gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-4 w-4" }),
              "Upload Document"
            ]
          }
        )
      ]
    }
  ) }) });
}
function groupByUploader(docs) {
  const map = /* @__PURE__ */ new Map();
  for (const doc of docs) {
    const key = doc.uploader.toString();
    if (!map.has(key)) {
      map.set(key, {
        uploaderName: doc.uploaderName || "Unknown",
        uploaderId: key,
        docs: []
      });
    }
    map.get(key).docs.push(doc);
  }
  return Array.from(map.values()).sort(
    (a, b) => a.uploaderName.localeCompare(b.uploaderName)
  );
}
function AdminGroupedTable({
  docs,
  isLoading,
  sortField,
  sortOrder,
  toggleSort,
  sections
}) {
  const groups = reactExports.useMemo(() => groupByUploader(docs), [docs]);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl border border-border bg-card shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        DocTableHeader,
        {
          sortField,
          sortOrder,
          toggleSort
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: Array.from({ length: 5 }, (_, i) => `sk-admin-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableRowSkeleton, { cols: 6 }, k)) })
    ] }) });
  }
  if (groups.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl border border-border bg-card shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Table, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}) }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-5", "data-ocid": "admin-grouped-view", children: groups.map((group) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "overflow-hidden rounded-xl border border-border bg-card shadow-subtle",
      "data-ocid": `uploader-group-${group.uploaderId}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 border-b border-border bg-muted/30 px-4 py-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-6 w-6 items-center justify-center rounded-full bg-primary/12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3 w-3 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: group.uploaderName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground", children: [
            group.docs.length,
            " doc",
            group.docs.length !== 1 ? "s" : ""
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DocTableHeader,
            {
              sortField,
              sortOrder,
              toggleSort
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: group.docs.map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            DocRow,
            {
              doc,
              showUploader: false,
              sections
            },
            doc.id.toString()
          )) })
        ] })
      ]
    },
    group.uploaderId
  )) });
}
function DashboardPage() {
  const navigate = useNavigate();
  const { searchQuery: ctxSearch, activeSectionId: ctxSectionId } = useSearchContext();
  const [localSearch, setLocalSearch] = reactExports.useState("");
  const [filterSectionId, setFilterSectionId] = reactExports.useState("All");
  const [sortField, setSortField] = reactExports.useState(SortField.UploadDate);
  const [sortOrder, setSortOrder] = reactExports.useState(SortOrder.Desc);
  const isAdmin = useIsAdmin();
  const { data: sections = [] } = useListSections();
  const effectiveSectionId = ctxSectionId ?? (filterSectionId === "All" ? void 0 : filterSectionId);
  const effectiveSearch = ctxSearch || localSearch;
  const { data: documents, isLoading } = useListDocuments({
    sortField,
    sortOrder,
    sectionId: effectiveSectionId,
    keyword: effectiveSearch || void 0
  });
  const counts = useDocumentCounts();
  const activeFilter = ctxSectionId ?? filterSectionId;
  function toggleSort(field) {
    if (sortField === field) {
      setSortOrder(
        (o) => o === SortOrder.Desc ? SortOrder.Asc : SortOrder.Desc
      );
    } else {
      setSortField(field);
      setSortOrder(SortOrder.Desc);
    }
  }
  const docs = documents ?? [];
  const totalCount = counts.All ?? 0;
  const filterItems = [
    { label: "All", id: "All", color: "" },
    ...sections.map((s) => ({ label: s.name, id: s.id, color: s.color }))
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col gap-6 animate-fade-up",
      "data-ocid": "dashboard-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-semibold text-foreground", children: "Documents" }),
              isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary",
                  "data-ocid": "admin-badge",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-3 w-3" }),
                    "Admin"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-sm text-muted-foreground", children: [
              totalCount,
              " document",
              totalCount !== 1 ? "s" : "",
              isAdmin ? " across all users" : " in your account"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => navigate({ to: "/upload" }),
              "data-ocid": "upload-cta",
              className: "gap-2 shrink-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-4 w-4" }),
                "Upload"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex flex-wrap gap-1.5",
              role: "tablist",
              "aria-label": "Filter by section",
              "data-ocid": "category-filters",
              children: filterItems.map(({ label, id, color }) => {
                const isActive = activeFilter === id;
                const count = id === "All" ? counts.All ?? 0 : counts[id.toString()] ?? 0;
                const match = id !== "All" && color ? color.match(/^section-([1-8])$/) : null;
                const dotBg = match ? `oklch(var(--section-${match[1]}))` : void 0;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": isActive,
                    onClick: () => setFilterSectionId(id),
                    "data-ocid": `filter-${id === "All" ? "all" : id.toString()}`,
                    className: [
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-smooth",
                      isActive ? "bg-primary text-primary-foreground shadow-subtle" : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground"
                    ].join(" "),
                    children: [
                      dotBg && !isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "inline-block h-1.5 w-1.5 shrink-0 rounded-full",
                          style: { backgroundColor: dotBg },
                          "aria-hidden": "true"
                        }
                      ),
                      label,
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: [
                            "rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums",
                            isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-background text-muted-foreground"
                          ].join(" "),
                          children: count
                        }
                      )
                    ]
                  },
                  id === "All" ? "All" : id.toString()
                );
              })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-w-0 sm:w-60", "data-ocid": "search-bar", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search documents…",
                value: localSearch,
                onChange: (e) => setLocalSearch(e.target.value),
                className: "h-9 pl-9 text-sm",
                "aria-label": "Search documents",
                "data-ocid": "search-input"
              }
            )
          ] })
        ] }),
        isAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          AdminGroupedTable,
          {
            docs,
            isLoading,
            sortField,
            sortOrder,
            toggleSort,
            sections
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl border border-border bg-card shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DocTableHeader,
            {
              sortField,
              sortOrder,
              toggleSort
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: isLoading ? Array.from({ length: 5 }, (_, i) => `sk-row-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableRowSkeleton, { cols: 5 }, k)) : docs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { search: effectiveSearch || void 0 }) : docs.map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            DocRow,
            {
              doc,
              showUploader: false,
              sections
            },
            doc.id.toString()
          )) })
        ] }) })
      ]
    }
  );
}
export {
  DashboardPage as default
};

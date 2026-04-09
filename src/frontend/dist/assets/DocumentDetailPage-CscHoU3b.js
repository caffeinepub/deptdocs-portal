import { c as createLucideIcon, O as useInternetIdentity, Q as useQueryClient, T as useGetCallerUserProfile, r as reactExports, V as useParams, u as useNavigate, e as useIsAdmin, W as useGetDocument, f as useListSections, Y as useDeleteDocument, j as jsxRuntimeExports, G as Card, K as CardContent, B as Button, Z as LoaderCircle, _ as AlertDialog, $ as AlertDialogTrigger, a0 as Trash2, a1 as AlertDialogContent, a2 as AlertDialogHeader, a3 as AlertDialogTitle, a4 as AlertDialogDescription, a5 as AlertDialogFooter, a6 as AlertDialogCancel, a7 as AlertDialogAction, F as FileText, N as ue } from "./index-DVeWkrm8.js";
import { S as Skeleton, B as Badge } from "./skeleton-TEiUsuW_.js";
import { U as User, C as Calendar } from "./user-BDHqgc7x.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }]
];
const File = createLucideIcon("file", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["line", { x1: "22", x2: "2", y1: "12", y2: "12", key: "1y58io" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ],
  ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16", key: "sgf278" }],
  ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16", key: "1l4acy" }]
];
const HardDrive = createLucideIcon("hard-drive", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function useAuth() {
  const { login, clear, identity, loginStatus } = useInternetIdentity();
  const queryClient = useQueryClient();
  const {
    data: profile,
    isLoading: profileLoading,
    isFetched: profileFetched
  } = useGetCallerUserProfile();
  const isAuthenticated = !!identity;
  const isLoginSuccess = loginStatus === "success";
  const showProfileSetup = isLoginSuccess && !profileLoading && profileFetched && profile === null;
  const logout = reactExports.useCallback(async () => {
    await clear();
    queryClient.clear();
  }, [clear, queryClient]);
  return {
    identity,
    isAuthenticated,
    isLoginSuccess,
    loginStatus,
    profile,
    profileLoading,
    profileFetched,
    showProfileSetup,
    login,
    logout
  };
}
function formatFileSize(bytes) {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}
function formatDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function getFileType(name) {
  var _a;
  const ext = ((_a = name.split(".").pop()) == null ? void 0 : _a.toLowerCase()) ?? "";
  if (ext === "pdf") return "pdf";
  if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext))
    return "image";
  return "other";
}
function MetaItem({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5 text-muted-foreground" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 truncate text-sm font-medium text-foreground", children: value })
    ] })
  ] });
}
function PreviewSection({
  fileType,
  blobUrl,
  docName
}) {
  if (fileType === "pdf") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden rounded-xl border border-border bg-muted/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-muted/30 px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "PDF Preview" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "iframe",
        {
          src: blobUrl,
          title: `Preview of ${docName}`,
          className: "h-[540px] w-full"
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden rounded-xl border border-border bg-muted/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-muted/30 px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Image Preview" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: blobUrl,
        alt: docName,
        className: "max-h-96 max-w-full rounded-lg object-contain shadow-elevated"
      }
    ) })
  ] });
}
function DocumentDetailPage() {
  var _a;
  const { id } = useParams({ from: "/protected/documents/$id" });
  const navigate = useNavigate();
  const { identity } = useAuth();
  const isAdmin = useIsAdmin();
  const docId = (() => {
    try {
      return BigInt(id);
    } catch {
      return void 0;
    }
  })();
  const { data: doc, isLoading, isError } = useGetDocument(docId);
  const { data: sections = [] } = useListSections();
  const deleteDocument = useDeleteDocument();
  const [downloading, setDownloading] = reactExports.useState(false);
  const [blobUrl, setBlobUrl] = reactExports.useState(null);
  const [previewLoading, setPreviewLoading] = reactExports.useState(false);
  const callerPrincipal = identity == null ? void 0 : identity.getPrincipal().toString();
  const isOwner = !!callerPrincipal && !!doc && doc.uploader.toString() === callerPrincipal;
  const canDelete = isOwner || isAdmin;
  const fileType = doc ? getFileType(doc.name) : "other";
  const sectionName = doc ? ((_a = sections.find((s) => s.id === doc.sectionId)) == null ? void 0 : _a.name) ?? "Unknown" : "";
  async function handleDownload() {
    if (!doc) return;
    setDownloading(true);
    try {
      const bytes = await doc.blob.getBytes();
      const blob = new Blob([bytes]);
      const url = URL.createObjectURL(blob);
      const a = window.document.createElement("a");
      a.href = url;
      a.download = doc.name;
      a.click();
      URL.revokeObjectURL(url);
      ue.success("Download started");
    } catch {
      ue.error("Failed to download file");
    } finally {
      setDownloading(false);
    }
  }
  async function handleLoadPreview() {
    var _a2;
    if (!doc || blobUrl) return;
    setPreviewLoading(true);
    try {
      const bytes = await doc.blob.getBytes();
      const ext = ((_a2 = doc.name.split(".").pop()) == null ? void 0 : _a2.toLowerCase()) ?? "";
      const mimeType = fileType === "pdf" ? "application/pdf" : `image/${ext === "jpg" ? "jpeg" : ext}`;
      const blob = new Blob([bytes], { type: mimeType });
      setBlobUrl(URL.createObjectURL(blob));
    } catch {
      ue.error("Failed to load preview");
    } finally {
      setPreviewLoading(false);
    }
  }
  async function handleDelete() {
    if (!doc) return;
    try {
      await deleteDocument.mutateAsync(doc.id);
      ue.success("Document deleted");
      navigate({ to: "/dashboard" });
    } catch {
      ue.error("Failed to delete document");
    }
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl", "data-ocid": "document-detail-loading", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mb-6 h-4 w-28" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mb-2 h-6 w-24" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mb-8 h-8 w-2/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5 p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, k)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-28" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-9" })
        ] })
      ] }) })
    ] });
  }
  if (!isLoading && !isError && doc === null) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "mx-auto flex max-w-sm flex-col items-center px-4 py-20 text-center",
        "data-ocid": "document-detail-access-denied",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive/8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-7 w-7 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-2 font-display text-lg font-bold text-foreground", children: "Access denied" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-6 text-sm text-muted-foreground", children: "You don't have permission to view this document." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => navigate({ to: "/dashboard" }),
              "data-ocid": "access-denied-back-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "mr-2 h-4 w-4" }),
                "Back to Dashboard"
              ]
            }
          )
        ]
      }
    );
  }
  if (!doc || docId === void 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "mx-auto flex max-w-sm flex-col items-center px-4 py-20 text-center",
        "data-ocid": "document-detail-error",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-7 w-7 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-2 font-display text-lg font-bold text-foreground", children: "Document not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-6 text-sm text-muted-foreground", children: "This document may have been deleted or the link is invalid." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => navigate({ to: "/dashboard" }),
              "data-ocid": "error-back-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "mr-2 h-4 w-4" }),
                "Back to Dashboard"
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "mx-auto max-w-3xl animate-fade-up",
      "data-ocid": "document-detail-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => navigate({ to: "/dashboard" }),
            className: "mb-6 flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground",
            "data-ocid": "back-link",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
              "Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "inline-flex items-center gap-1 border-primary/20 bg-primary/8 text-xs font-semibold text-primary",
                "data-ocid": "category-badge",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-3 w-3" }),
                  sectionName
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleDownload,
                  disabled: downloading,
                  "data-ocid": "download-btn",
                  className: "gap-2",
                  children: [
                    downloading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
                    "Download"
                  ]
                }
              ),
              canDelete && /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "border-destructive/30 text-destructive hover:bg-destructive/8 hover:border-destructive/50",
                    "aria-label": "Delete document",
                    "data-ocid": "delete-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "delete-dialog", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "font-display", children: "Delete document?" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
                      "This will permanently delete",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                        "“",
                        doc.name,
                        "”"
                      ] }),
                      " and cannot be undone.",
                      isAdmin && !isOwner && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 block text-xs text-muted-foreground", children: "You are deleting this document as an admin." })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "delete-cancel", children: "Cancel" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      AlertDialogAction,
                      {
                        onClick: handleDelete,
                        className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                        "data-ocid": "delete-confirm",
                        disabled: deleteDocument.isPending,
                        children: [
                          deleteDocument.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }),
                          "Delete document"
                        ]
                      }
                    )
                  ] })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-2xl font-bold leading-tight text-foreground break-words",
              "data-ocid": "document-title",
              children: doc.name
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "mb-5 border-border shadow-subtle",
            "data-ocid": "document-meta-card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
              doc.description && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 pb-5 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground", children: "Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-relaxed text-foreground break-words", children: doc.description })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MetaItem,
                  {
                    icon: User,
                    label: "Uploaded by",
                    value: doc.uploaderName
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MetaItem,
                  {
                    icon: Calendar,
                    label: "Upload date",
                    value: formatDate(doc.uploadDate)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MetaItem,
                  {
                    icon: HardDrive,
                    label: "File size",
                    value: formatFileSize(doc.fileSize)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MetaItem, { icon: FileText, label: "Section", value: sectionName })
              ] })
            ] })
          }
        ),
        (fileType === "pdf" || fileType === "image") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5", "data-ocid": "preview-section", children: blobUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          PreviewSection,
          {
            fileType,
            blobUrl,
            docName: doc.name
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            onClick: handleLoadPreview,
            disabled: previewLoading,
            className: "w-full gap-2",
            "data-ocid": "load-preview-btn",
            children: [
              previewLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : fileType === "pdf" ? /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(File, { className: "h-4 w-4" }),
              previewLoading ? "Loading preview…" : fileType === "pdf" ? "Load PDF Preview" : "Load Image Preview"
            ]
          }
        ) }),
        fileType === "other" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "border-dashed border-border",
            "data-ocid": "preview-fallback",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col items-center justify-center gap-4 py-12", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(File, { className: "h-6 w-6 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Preview unavailable" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: "This file type cannot be previewed in the browser" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: handleDownload,
                  disabled: downloading,
                  className: "gap-2",
                  "data-ocid": "fallback-download-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
                    "Download to view"
                  ]
                }
              )
            ] })
          }
        )
      ]
    }
  );
}
export {
  DocumentDetailPage as default
};

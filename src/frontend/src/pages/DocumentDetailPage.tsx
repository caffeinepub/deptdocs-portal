import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import {
  useDeleteDocument,
  useGetDocument,
  useIsAdmin,
  useListSections,
} from "@/hooks/useDocuments";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  Download,
  File,
  FileText,
  HardDrive,
  Loader2,
  ShieldAlert,
  Tag,
  Trash2,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatFileSize(bytes: bigint): string {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

type FileType = "pdf" | "image" | "other";

function getFileType(name: string): FileType {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "pdf";
  if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext))
    return "image";
  return "other";
}

// ─── Meta item ────────────────────────────────────────────────────────────────

function MetaItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="mt-0.5 truncate text-sm font-medium text-foreground">
          {value}
        </p>
      </div>
    </div>
  );
}

// ─── Preview section ──────────────────────────────────────────────────────────

function PreviewSection({
  fileType,
  blobUrl,
  docName,
}: {
  fileType: FileType;
  blobUrl: string;
  docName: string;
}) {
  if (fileType === "pdf") {
    return (
      <div className="overflow-hidden rounded-xl border border-border bg-muted/20">
        <div className="border-b border-border bg-muted/30 px-4 py-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            PDF Preview
          </p>
        </div>
        <iframe
          src={blobUrl}
          title={`Preview of ${docName}`}
          className="h-[540px] w-full"
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-muted/20">
      <div className="border-b border-border bg-muted/30 px-4 py-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Image Preview
        </p>
      </div>
      <div className="flex items-center justify-center p-8">
        <img
          src={blobUrl}
          alt={docName}
          className="max-h-96 max-w-full rounded-lg object-contain shadow-elevated"
        />
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DocumentDetailPage() {
  const { id } = useParams({ from: "/protected/documents/$id" });
  const navigate = useNavigate();
  const { identity } = useAuth();
  const isAdmin = useIsAdmin();

  const docId = (() => {
    try {
      return BigInt(id);
    } catch {
      return undefined;
    }
  })();

  const { data: doc, isLoading, isError } = useGetDocument(docId);
  const { data: sections = [] } = useListSections();
  const deleteDocument = useDeleteDocument();

  const [downloading, setDownloading] = useState(false);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  const callerPrincipal = identity?.getPrincipal().toString();
  const isOwner =
    !!callerPrincipal && !!doc && doc.uploader.toString() === callerPrincipal;
  const canDelete = isOwner || isAdmin;
  const fileType = doc ? getFileType(doc.name) : "other";
  const sectionName = doc
    ? (sections.find((s) => s.id === doc.sectionId)?.name ?? "Unknown")
    : "";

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
      toast.success("Download started");
    } catch {
      toast.error("Failed to download file");
    } finally {
      setDownloading(false);
    }
  }

  async function handleLoadPreview() {
    if (!doc || blobUrl) return;
    setPreviewLoading(true);
    try {
      const bytes = await doc.blob.getBytes();
      const ext = doc.name.split(".").pop()?.toLowerCase() ?? "";
      const mimeType =
        fileType === "pdf"
          ? "application/pdf"
          : `image/${ext === "jpg" ? "jpeg" : ext}`;
      const blob = new Blob([bytes], { type: mimeType });
      setBlobUrl(URL.createObjectURL(blob));
    } catch {
      toast.error("Failed to load preview");
    } finally {
      setPreviewLoading(false);
    }
  }

  async function handleDelete() {
    if (!doc) return;
    try {
      await deleteDocument.mutateAsync(doc.id);
      toast.success("Document deleted");
      navigate({ to: "/dashboard" });
    } catch {
      toast.error("Failed to delete document");
    }
  }

  // ── Loading ──────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl" data-ocid="document-detail-loading">
        <Skeleton className="mb-6 h-4 w-28" />
        <Skeleton className="mb-2 h-6 w-24" />
        <Skeleton className="mb-8 h-8 w-2/3" />
        <Card>
          <CardContent className="space-y-5 p-6">
            <div className="grid grid-cols-2 gap-4">
              {(["a", "b", "c", "d"] as const).map((k) => (
                <Skeleton key={k} className="h-12 w-full" />
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-9 w-28" />
              <Skeleton className="h-9 w-9" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ── Access denied ────────────────────────────────────────────────────────
  if (!isLoading && !isError && doc === null) {
    return (
      <div
        className="mx-auto flex max-w-sm flex-col items-center px-4 py-20 text-center"
        data-ocid="document-detail-access-denied"
      >
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive/8">
          <ShieldAlert className="h-7 w-7 text-destructive" />
        </div>
        <h1 className="mb-2 font-display text-lg font-bold text-foreground">
          Access denied
        </h1>
        <p className="mb-6 text-sm text-muted-foreground">
          You don&apos;t have permission to view this document.
        </p>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/dashboard" })}
          data-ocid="access-denied-back-btn"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>
    );
  }

  // ── Not found ─────────────────────────────────────────────────────────────
  if (!doc || docId === undefined) {
    return (
      <div
        className="mx-auto flex max-w-sm flex-col items-center px-4 py-20 text-center"
        data-ocid="document-detail-error"
      >
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-muted">
          <AlertTriangle className="h-7 w-7 text-muted-foreground" />
        </div>
        <h1 className="mb-2 font-display text-lg font-bold text-foreground">
          Document not found
        </h1>
        <p className="mb-6 text-sm text-muted-foreground">
          This document may have been deleted or the link is invalid.
        </p>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/dashboard" })}
          data-ocid="error-back-btn"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>
    );
  }

  // ── Document detail ───────────────────────────────────────────────────────
  return (
    <div
      className="mx-auto max-w-3xl animate-fade-up"
      data-ocid="document-detail-page"
    >
      {/* Back link */}
      <button
        type="button"
        onClick={() => navigate({ to: "/dashboard" })}
        className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        data-ocid="back-link"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </button>

      {/* Page header */}
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between gap-4">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1 border-primary/20 bg-primary/8 text-xs font-semibold text-primary"
            data-ocid="category-badge"
          >
            <Tag className="h-3 w-3" />
            {sectionName}
          </Badge>

          {/* Actions row */}
          <div className="flex shrink-0 items-center gap-2">
            <Button
              onClick={handleDownload}
              disabled={downloading}
              data-ocid="download-btn"
              className="gap-2"
            >
              {downloading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              Download
            </Button>

            {canDelete && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-destructive/30 text-destructive hover:bg-destructive/8 hover:border-destructive/50"
                    aria-label="Delete document"
                    data-ocid="delete-btn"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent data-ocid="delete-dialog">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="font-display">
                      Delete document?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete{" "}
                      <strong>&ldquo;{doc.name}&rdquo;</strong> and cannot be
                      undone.
                      {isAdmin && !isOwner && (
                        <span className="mt-1.5 block text-xs text-muted-foreground">
                          You are deleting this document as an admin.
                        </span>
                      )}
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel data-ocid="delete-cancel">
                      Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleDelete}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      data-ocid="delete-confirm"
                      disabled={deleteDocument.isPending}
                    >
                      {deleteDocument.isPending && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      Delete document
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </div>

        <h1
          className="font-display text-2xl font-bold leading-tight text-foreground break-words"
          data-ocid="document-title"
        >
          {doc.name}
        </h1>
      </div>

      {/* Metadata card */}
      <Card
        className="mb-5 border-border shadow-subtle"
        data-ocid="document-meta-card"
      >
        <CardContent className="p-6">
          {doc.description && (
            <div className="mb-5 pb-5 border-b border-border">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Description
              </p>
              <p className="text-sm leading-relaxed text-foreground break-words">
                {doc.description}
              </p>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <MetaItem
              icon={User}
              label="Uploaded by"
              value={doc.uploaderName}
            />
            <MetaItem
              icon={Calendar}
              label="Upload date"
              value={formatDate(doc.uploadDate)}
            />
            <MetaItem
              icon={HardDrive}
              label="File size"
              value={formatFileSize(doc.fileSize)}
            />
            <MetaItem icon={FileText} label="Section" value={sectionName} />
          </div>
        </CardContent>
      </Card>

      {/* Preview */}
      {(fileType === "pdf" || fileType === "image") && (
        <div className="mb-5" data-ocid="preview-section">
          {blobUrl ? (
            <PreviewSection
              fileType={fileType}
              blobUrl={blobUrl}
              docName={doc.name}
            />
          ) : (
            <Button
              variant="outline"
              onClick={handleLoadPreview}
              disabled={previewLoading}
              className="w-full gap-2"
              data-ocid="load-preview-btn"
            >
              {previewLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : fileType === "pdf" ? (
                <FileText className="h-4 w-4" />
              ) : (
                <File className="h-4 w-4" />
              )}
              {previewLoading
                ? "Loading preview…"
                : fileType === "pdf"
                  ? "Load PDF Preview"
                  : "Load Image Preview"}
            </Button>
          )}
        </div>
      )}

      {/* Fallback for unsupported formats */}
      {fileType === "other" && (
        <Card
          className="border-dashed border-border"
          data-ocid="preview-fallback"
        >
          <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted">
              <File className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                Preview unavailable
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                This file type cannot be previewed in the browser
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              disabled={downloading}
              className="gap-2"
              data-ocid="fallback-download-btn"
            >
              <Download className="h-4 w-4" />
              Download to view
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

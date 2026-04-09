import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useListSections, useUploadDocument } from "@/hooks/useDocuments";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2, FileText, Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";

const ACCEPTED_EXTENSIONS = [
  ".pdf",
  ".doc",
  ".docx",
  ".jpg",
  ".jpeg",
  ".png",
  ".xlsx",
];
const ACCEPTED_ACCEPT = ".pdf,.doc,.docx,.jpg,.jpeg,.png,.xlsx";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileExt(name: string): string {
  return `.${name.split(".").pop()?.toLowerCase()}`;
}

function isAcceptedFile(file: File): boolean {
  return ACCEPTED_EXTENSIONS.includes(getFileExt(file.name));
}

export default function UploadPage() {
  const navigate = useNavigate();
  const upload = useUploadDocument();
  const { data: sections = [], isLoading: sectionsLoading } = useListSections();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [sectionId, setSectionId] = useState<string>("");
  const [description, setDescription] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    name: string;
    section: string;
  } | null>(null);

  const selectFile = useCallback((selected: File) => {
    setErrorMsg(null);
    setSuccessInfo(null);
    if (!isAcceptedFile(selected)) {
      setErrorMsg(
        `File type not supported. Accepted: ${ACCEPTED_EXTENSIONS.join(", ")}`,
      );
      return;
    }
    setFile(selected);
    setUploadProgress(0);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) selectFile(dropped);
    },
    [selectFile],
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) selectFile(selected);
    e.target.value = "";
  };

  const removeFile = () => {
    setFile(null);
    setUploadProgress(0);
    setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !sectionId) return;

    setErrorMsg(null);
    setSuccessInfo(null);
    setUploadProgress(0);

    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
        setUploadProgress(pct),
      );

      await upload.mutateAsync({
        name: file.name,
        description: description.trim(),
        sectionId: BigInt(sectionId),
        fileSize: BigInt(file.size),
        blob,
      });

      const sectionName =
        sections.find((s) => s.id.toString() === sectionId)?.name ?? sectionId;
      setSuccessInfo({ name: file.name, section: sectionName });
      setFile(null);
      setSectionId("");
      setDescription("");
      setUploadProgress(0);
      toast.success("Document uploaded successfully.");
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Upload failed. Please try again.";
      const isDuplicate =
        msg.toLowerCase().includes("duplicate") ||
        msg.toLowerCase().includes("already exists");
      setErrorMsg(
        isDuplicate
          ? "A document with this name already exists. Rename the file and try again."
          : msg,
      );
      setUploadProgress(0);
      toast.error("Upload failed.");
    }
  };

  const isSubmitting = upload.isPending;
  const canSubmit = !!file && !!sectionId && !isSubmitting;

  return (
    <div
      className="mx-auto max-w-2xl space-y-6 animate-fade-up"
      data-ocid="upload-page"
    >
      {/* Page header */}
      <div>
        <h1 className="font-display text-xl font-semibold text-foreground">
          Upload Document
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Add certificates, reports, and other files to the departmental
          library.
        </p>
      </div>

      {/* Success banner */}
      {successInfo && (
        <output
          data-ocid="upload-success-banner"
          className="flex items-start gap-3 rounded-xl border border-primary/25 bg-primary/8 p-4"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">
              Upload successful
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              <span className="font-medium">{successInfo.name}</span> saved to{" "}
              <Badge variant="secondary" className="ml-1 align-middle text-xs">
                {successInfo.section}
              </Badge>
            </p>
            <button
              type="button"
              onClick={() => navigate({ to: "/dashboard" })}
              className="mt-2 text-xs font-semibold text-primary hover:underline underline-offset-2"
            >
              View in dashboard →
            </button>
          </div>
          <button
            type="button"
            onClick={() => setSuccessInfo(null)}
            aria-label="Dismiss"
            className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </output>
      )}

      {/* Error banner */}
      {errorMsg && (
        <div
          data-ocid="upload-error-banner"
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive/25 bg-destructive/8 p-4"
        >
          <X className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
          <p className="min-w-0 flex-1 text-sm text-foreground">{errorMsg}</p>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            aria-label="Dismiss error"
            className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <Card className="border-border shadow-subtle">
        <CardHeader className="border-b border-border pb-4 pt-5">
          <CardTitle className="font-display text-base font-semibold text-foreground">
            Document Details
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6"
            noValidate
          >
            {/* Drop zone */}
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium">
                File <span className="text-destructive">*</span>
              </Label>

              <div
                data-ocid="file-dropzone"
                onDrop={handleDrop}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onClick={() => !file && fileInputRef.current?.click()}
                role={file ? undefined : "button"}
                tabIndex={file ? undefined : 0}
                aria-label={
                  file ? undefined : "Drop file here or click to browse"
                }
                onKeyDown={(e) => {
                  if (!file && (e.key === "Enter" || e.key === " "))
                    fileInputRef.current?.click();
                }}
                className={[
                  "rounded-xl border-2 border-dashed transition-smooth",
                  !file
                    ? "flex cursor-pointer flex-col items-center justify-center gap-3 px-6 py-12 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    : "p-4",
                  dragging
                    ? "border-primary bg-primary/6"
                    : !file
                      ? "border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50"
                      : "border-border bg-muted/20",
                ].join(" ")}
              >
                {!file ? (
                  <>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card shadow-subtle">
                      <Upload className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {dragging
                          ? "Drop to upload"
                          : "Drag & drop your file here"}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        or{" "}
                        <span className="font-medium text-primary underline underline-offset-2">
                          click to browse
                        </span>
                      </p>
                    </div>
                    <p className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                      PDF · DOC · DOCX · JPG · PNG · XLSX
                    </p>
                  </>
                ) : (
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">
                        {file.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {getFileExt(file.name).replace(".", "").toUpperCase()} ·{" "}
                        {formatBytes(file.size)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile();
                      }}
                      aria-label="Remove file"
                      className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_ACCEPT}
                onChange={handleInputChange}
                className="sr-only"
                tabIndex={-1}
                data-ocid="file-input"
              />

              {file && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="self-start text-xs font-medium text-primary hover:underline underline-offset-2"
                >
                  Replace file
                </button>
              )}
            </div>

            {/* Section */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="doc-section" className="text-sm font-medium">
                Section <span className="text-destructive">*</span>
              </Label>
              {sectionsLoading ? (
                <Skeleton className="h-10 w-full" />
              ) : (
                <Select
                  value={sectionId}
                  onValueChange={(v) => setSectionId(v)}
                >
                  <SelectTrigger
                    id="doc-section"
                    data-ocid="category-select"
                    className="w-full"
                  >
                    <SelectValue placeholder="Select a section…" />
                  </SelectTrigger>
                  <SelectContent>
                    {sections.map((s) => (
                      <SelectItem key={s.id.toString()} value={s.id.toString()}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="doc-description" className="text-sm font-medium">
                Description{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <Textarea
                id="doc-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief notes about this document…"
                className="resize-none"
                rows={3}
                data-ocid="description-input"
              />
            </div>

            {/* Upload progress */}
            {isSubmitting && uploadProgress > 0 && (
              <output
                data-ocid="upload-progress"
                className="flex flex-col gap-1.5"
                aria-label={`Upload progress: ${Math.round(uploadProgress)}%`}
              >
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Uploading…</span>
                  <span className="tabular-nums">
                    {Math.round(uploadProgress)}%
                  </span>
                </div>
                <Progress value={uploadProgress} className="h-1.5" />
              </output>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
              <p className="text-xs text-muted-foreground">
                {!file && !sectionId
                  ? "Select a file and section to continue"
                  : !file
                    ? "Select a file to continue"
                    : !sectionId
                      ? "Choose a section to continue"
                      : "Ready to upload"}
              </p>
              <div className="flex gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate({ to: "/dashboard" })}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={!canSubmit}
                  data-ocid="submit-upload"
                  className="min-w-[140px] gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                      Uploading…
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      Upload document
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

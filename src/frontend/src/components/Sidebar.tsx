import { SectionManager } from "@/components/SectionManager";
import {
  useDocumentCounts,
  useIsAdmin,
  useListSections,
} from "@/hooks/useDocuments";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import {
  FileText,
  LayoutDashboard,
  Settings2,
  Upload,
  Users,
} from "lucide-react";
import { useState } from "react";

interface SidebarProps {
  open: boolean;
  activeSectionId: bigint | null;
  onSectionChange: (id: bigint | null) => void;
  onClose: () => void;
}

/** Resolve a section's color string (e.g. "section-2") to a CSS variable value */
function getSectionColorStyle(color: string): React.CSSProperties {
  // color is e.g. "section-1" ... "section-8"
  const match = color.match(/^section-([1-8])$/);
  if (match) {
    return { backgroundColor: `oklch(var(--section-${match[1]}))` };
  }
  // fallback: treat as a raw colour value
  return { backgroundColor: color };
}

export function Sidebar({
  open,
  activeSectionId,
  onSectionChange,
  onClose,
}: SidebarProps) {
  const counts = useDocumentCounts();
  const { data: sections = [] } = useListSections();
  const isAdmin = useIsAdmin();
  const location = useLocation();
  const [managerOpen, setManagerOpen] = useState(false);

  const isDashboard =
    location.pathname === "/dashboard" || location.pathname === "/";
  const isUpload = location.pathname === "/upload";
  const isMembers = location.pathname === "/members";

  const builtInSections = sections.filter((s) => s.isBuiltIn);
  const customSections = sections.filter((s) => !s.isBuiltIn);
  const orderedSections = [...builtInSections, ...customSections];

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          role="button"
          tabIndex={0}
          className="fixed inset-0 z-20 bg-foreground/15 backdrop-blur-sm md:hidden"
          onClick={onClose}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onClose();
          }}
          aria-label="Close sidebar"
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-14 z-20 flex h-[calc(100vh-3.5rem)] w-60 flex-col border-r border-sidebar-border bg-sidebar transition-transform duration-200 md:sticky md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
        data-ocid="sidebar"
      >
        {/* Navigation section */}
        <div className="p-3 pb-2">
          <p className="text-label mb-1.5 px-2">Navigation</p>
          <nav className="flex flex-col gap-0.5">
            <Link
              to="/dashboard"
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                isDashboard
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
              )}
              data-ocid="nav-dashboard"
              onClick={onClose}
            >
              <LayoutDashboard className="h-4 w-4 shrink-0" />
              Dashboard
            </Link>
            <Link
              to="/upload"
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                isUpload
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
              )}
              data-ocid="nav-upload"
              onClick={onClose}
            >
              <Upload className="h-4 w-4 shrink-0" />
              Upload
            </Link>
            {isAdmin && (
              <Link
                to="/members"
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                  isMembers
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
                )}
                data-ocid="nav-members"
                onClick={onClose}
              >
                <Users className="h-4 w-4 shrink-0" />
                Members
              </Link>
            )}
          </nav>
        </div>

        <div className="mx-3 border-t border-sidebar-border" />

        {/* Sections */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-3 pt-2">
          <p className="text-label mb-1.5 px-2">Sections</p>

          <div className="flex flex-col gap-0.5">
            {/* All documents */}
            <Link
              to="/dashboard"
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                activeSectionId === null && isDashboard
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
              )}
              data-ocid="category-all"
              onClick={() => {
                onSectionChange(null);
                onClose();
              }}
            >
              <FileText className="h-4 w-4 shrink-0" />
              <span className="min-w-0 flex-1 truncate">All Documents</span>
              <span
                className={cn(
                  "ml-auto inline-flex min-w-[1.375rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                  activeSectionId === null && isDashboard
                    ? "bg-primary/15 text-primary"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {counts.All ?? 0}
              </span>
            </Link>

            {orderedSections.map((section) => {
              const isActive = activeSectionId === section.id && isDashboard;
              const count = counts[section.id.toString()] ?? 0;
              const dotStyle = section.color
                ? getSectionColorStyle(section.color)
                : undefined;

              return (
                <Link
                  key={section.id.toString()}
                  to="/dashboard"
                  className={cn(
                    "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
                  )}
                  data-ocid={`section-${section.id}`}
                  onClick={() => {
                    onSectionChange(section.id);
                    onClose();
                  }}
                >
                  {dotStyle ? (
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={dotStyle}
                      aria-hidden="true"
                    />
                  ) : (
                    <FileText className="h-4 w-4 shrink-0 opacity-70" />
                  )}
                  <span className="min-w-0 flex-1 truncate">
                    {section.name}
                  </span>
                  <span
                    className={cn(
                      "ml-auto inline-flex min-w-[1.375rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                      isActive
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Manage sections */}
          <div className="mt-auto pt-3">
            <div className="mx-0 mb-2 border-t border-sidebar-border" />
            <button
              type="button"
              onClick={() => setManagerOpen(true)}
              className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              data-ocid="manage-sections-btn"
            >
              <Settings2 className="h-4 w-4 shrink-0" />
              Manage sections
            </button>
          </div>
        </div>
      </aside>

      <SectionManager
        open={managerOpen}
        onClose={() => setManagerOpen(false)}
      />
    </>
  );
}

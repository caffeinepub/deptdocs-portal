import { AdminAccentPicker } from "@/components/AdminAccentPicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGetCallerUserProfile, useIsAdmin } from "@/hooks/useDocuments";
import { useTheme } from "@/hooks/useTheme";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Menu, Moon, Sun } from "lucide-react";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onMenuToggle: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  onMenuToggle,
}: HeaderProps) {
  const { clear, identity } = useInternetIdentity();
  const { data: profile } = useGetCallerUserProfile();
  const queryClient = useQueryClient();
  const { theme, toggle } = useTheme();
  const isAdmin = useIsAdmin();

  const displayName = profile?.name ?? (identity ? "Staff Member" : "");

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  return (
    <header
      className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-card px-4 shadow-subtle"
      data-ocid="app-header"
    >
      {/* Mobile menu toggle */}
      <button
        type="button"
        className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        onClick={onMenuToggle}
        aria-label="Toggle sidebar"
        data-ocid="sidebar-toggle"
      >
        <Menu className="h-4.5 w-4.5" />
      </button>

      {/* Brand */}
      <div className="hidden select-none items-center gap-2.5 md:flex">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-4 w-4 text-primary-foreground"
            aria-hidden="true"
          >
            <path
              d="M3 2h7l3 3v9H3V2z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M10 2v3h3"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M5.5 8.5h5M5.5 11h3.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <span className="font-display text-[15px] font-semibold tracking-tight text-foreground">
          DeptDocs
        </span>
      </div>

      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="h-9 pl-9 text-sm bg-muted/60 border-transparent focus:bg-card focus:border-input transition-smooth"
          placeholder="Search documents…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          data-ocid="search-input"
        />
      </div>

      {/* Right controls */}
      <div className="ml-auto flex items-center gap-1.5">
        {displayName && (
          <div
            className="hidden items-center gap-2 sm:flex"
            data-ocid="user-name"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/12 text-xs font-semibold text-primary">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-foreground">
              {displayName}
            </span>
          </div>
        )}

        <div className="h-4 w-px bg-border hidden sm:block mx-1" />

        {/* Dark mode toggle */}
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={toggle}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          data-ocid="theme-toggle"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>

        {/* Admin accent picker — only visible to admins */}
        {isAdmin && <AdminAccentPicker />}

        <div className="h-4 w-px bg-border hidden sm:block mx-1" />

        <Button
          variant="ghost"
          size="sm"
          className="h-8 gap-1.5 px-2.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          onClick={handleLogout}
          aria-label="Log out"
          data-ocid="logout-btn"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden text-sm sm:inline">Log out</span>
        </Button>
      </div>
    </header>
  );
}

// Re-exported to keep JSX below cleaner
function Search(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

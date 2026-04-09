import { useState } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: (props: {
    searchQuery: string;
    activeSectionId: bigint | null;
  }) => React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSectionId, setActiveSectionId] = useState<bigint | null>(null);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onMenuToggle={() => setSidebarOpen((o) => !o)}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          open={sidebarOpen}
          activeSectionId={activeSectionId}
          onSectionChange={setActiveSectionId}
          onClose={() => setSidebarOpen(false)}
        />
        <main
          className="flex-1 overflow-y-auto bg-background"
          data-ocid="main-content"
        >
          <div className="mx-auto max-w-6xl px-6 py-8">
            {children({ searchQuery, activeSectionId })}
          </div>
        </main>
      </div>
      <footer className="shrink-0 border-t border-border bg-card px-6 py-3 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground/60 underline-offset-2 transition-colors hover:text-foreground hover:underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}

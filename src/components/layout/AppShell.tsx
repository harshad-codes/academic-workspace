import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import {
  navSections,
  pageTitleFor,
  settingsNavItem,
  type NavItem,
} from "../../lib/navigation";
import { useWorkspace } from "../../lib/workspaceStore";
import { cn, initials } from "../../lib/utils";
import { Alert } from "../ui/Alert";

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 rounded-lg px-1 py-1 transition-opacity hover:opacity-90"
      aria-label="Academic AI home"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white shadow-sm">
        <GraduationCap className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-ink">
            Academic AI
          </span>
          <span className="mt-1 text-[11px] font-medium uppercase tracking-wider text-ink-faint">
            Learning workspace
          </span>
        </span>
      ) : null}
    </Link>
  );
}

function NavRow({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.to === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "group flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] transition-colors",
          isActive
            ? "bg-brand-50 font-medium text-brand-700"
            : "text-ink-muted hover:bg-slate-100 hover:text-ink",
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            className={cn(
              "h-[17px] w-[17px] shrink-0",
              isActive ? "text-brand-600" : "text-ink-faint group-hover:text-ink-subtle",
            )}
            aria-hidden="true"
          />
          <span className="truncate">{item.label}</span>
          {item.planned ? (
            <span
              className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full border border-slate-300"
              title="Planned for a later milestone"
            >
              <span className="sr-only">Planned for a later milestone</span>
            </span>
          ) : null}
        </>
      )}
    </NavLink>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { settings } = useWorkspace();

  return (
    <div className="flex h-full flex-col">
      <div className="px-4 pb-5 pt-5">
        <BrandMark />
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-4" aria-label="Main">
        {navSections.map((section) => (
          <div key={section.id}>
            <p className="px-3 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
              {section.label}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <NavRow key={item.to} item={item} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="space-y-3 border-t border-slate-100 px-3 py-3">
        <NavRow item={settingsNavItem} onNavigate={onNavigate} />
        <Link
          to="/settings"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-lg px-1 py-1 transition-colors hover:bg-slate-50"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-white">
            {initials(settings.displayName)}
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[13px] font-medium text-ink">
              {settings.displayName}
            </span>
            <span className="block truncate text-[11.5px] text-ink-faint">
              {settings.semester}
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { loadError, persistenceError, settings } = useWorkspace();

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="min-h-full bg-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-raised"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[280px] border-r border-slate-200 bg-white lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative h-full w-[280px] max-w-[85vw] border-r border-slate-200 bg-white shadow-popover animate-slide-up">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-2 text-ink-subtle transition-colors hover:bg-slate-100 hover:text-ink"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="lg:pl-[280px]">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-slate-200 bg-white/85 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="-ml-1 rounded-lg p-2 text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink lg:hidden"
            aria-label="Open navigation"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="lg:hidden">
            <BrandMark compact />
          </div>

          <p className="hidden truncate text-[13px] font-medium text-ink-subtle lg:block">
            {pageTitleFor(location.pathname)}
          </p>

          <div className="ml-auto flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-ink-subtle sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
              Demo workspace
            </span>
            <Link
              to="/settings"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-white transition-opacity hover:opacity-90"
              aria-label={`Open settings for ${settings.displayName}`}
            >
              {initials(settings.displayName)}
            </Link>
          </div>
        </header>

        <main id="main-content" className="mx-auto w-full max-w-[1180px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {loadError ? (
            <Alert tone="warning" title="Saved workspace could not be loaded" className="mb-5">
              {loadError}
            </Alert>
          ) : null}
          {persistenceError ? (
            <Alert tone="danger" title="Changes are not being saved" className="mb-5">
              {persistenceError}
            </Alert>
          ) : null}
          {children}
        </main>
      </div>
    </div>
  );
}

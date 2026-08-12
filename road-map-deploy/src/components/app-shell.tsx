import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Briefcase,
  Hammer,
  LayoutDashboard,
  ListChecks,
  ScrollText,
  Trophy,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { SignedIn, SignedOut, UserButton } from "@/lib/auth/gates";
import { useProgress, useProgressStats } from "@/lib/progress-store";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/builder", label: "Builder", icon: Hammer },
  { to: "/librarian", label: "Librarian", icon: BookOpen },
  { to: "/venture", label: "15.390x", icon: Briefcase },
  { to: "/contract", label: "Contract", icon: ScrollText },
  { to: "/exit", label: "Exit", icon: ListChecks },
  { to: "/achievements", label: "Badges", icon: Trophy },
] as const;

export function AppShell({
  children,
  active,
}: {
  children: React.ReactNode;
  active: (typeof NAV)[number]["to"];
}) {
  const stats = useProgressStats();
  const streak = useProgress((s) => s.streak);
  const { user, isPending } = useCurrentUserState();

  return (
    <div className="app-bg min-h-dvh">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/85 backdrop-blur-md pt-[var(--grok-banner-h,0px)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="min-w-0 shrink">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg font-medium tracking-tight text-fg sm:text-xl">
                Builder
              </span>
              <span className="text-fg-subtle">·</span>
              <span className="font-display text-lg font-medium tracking-tight text-librarian sm:text-xl">
                Librarian
              </span>
            </div>
            <p className="hidden text-xs text-fg-subtle sm:block">
              45 CS · 45 calc · 30 lang
            </p>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-3 rounded-full border border-border bg-bg-elevated px-3 py-1.5 text-xs sm:flex">
              <span className="font-mono-stats text-builder">
                {stats.xp.toLocaleString()} XP
              </span>
              <span className="text-border-strong">|</span>
              <span className="text-fg-muted">{stats.level.current.name}</span>
              <span className="text-border-strong">|</span>
              <span className="text-fg-muted">
                Streak{" "}
                <span className="font-mono-stats text-fg">{streak}</span>
              </span>
            </div>
            {isPending ? (
              <div className="h-8 w-8 animate-pulse rounded-full bg-bg-subtle" />
            ) : user ? (
              <SignedIn>
                <UserButton />
              </SignedIn>
            ) : (
              <SignedOut>
                <Link
                  to="/login"
                  className="rounded-[var(--radius-sm)] border border-border px-3 py-1.5 text-xs text-fg-muted transition-colors hover:bg-bg-subtle hover:text-fg"
                >
                  Sign in
                </Link>
              </SignedOut>
            )}
          </div>
        </div>

        <nav className="mx-auto max-w-6xl overflow-x-auto px-2 sm:px-4">
          <ul className="flex min-w-max gap-0.5 pb-2">
            {NAV.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={cn(
                      "flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-2 text-sm transition-colors",
                      isActive
                        ? "bg-bg-subtle text-fg"
                        : "text-fg-muted hover:bg-bg-subtle/60 hover:text-fg",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 opacity-80" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}

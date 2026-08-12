import { ACHIEVEMENTS } from "@/data/roadmap";
import { useProgress, useProgressStats } from "@/lib/progress-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trophy } from "lucide-react";

export function AchievementsView() {
  const stats = useProgressStats();
  const resetAll = useProgress((s) => s.resetAll);
  const unlocked = new Set(stats.unlocked);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <Badge variant="builder">
            <Trophy className="mr-1 h-3 w-3" />
            {stats.unlocked.length}/{ACHIEVEMENTS.length}
          </Badge>
          <h1 className="mt-3 font-display text-3xl font-medium tracking-tight">
            Badges
          </h1>
          <p className="mt-2 text-fg-muted">
            Earn XP for milestones that matter — rituals installed, projects
            shipped, exit criteria met.
          </p>
        </div>
        <Button
          type="button"
          variant="danger"
          size="sm"
          onClick={() => {
            if (
              window.confirm(
                "Reset all progress on this device? This cannot be undone.",
              )
            ) {
              resetAll();
            }
          }}
        >
          Reset progress
        </Button>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        {ACHIEVEMENTS.map((a) => {
          const on = unlocked.has(a.id);
          return (
            <article
              key={a.id}
              className={`rounded-[var(--radius-xl)] border p-5 ${
                on
                  ? "border-builder/40 bg-builder-dim"
                  : "border-border bg-bg-elevated opacity-70"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display text-lg font-medium">{a.title}</h2>
                <span className="font-mono-stats shrink-0 text-xs text-fg-subtle">
                  +{a.xp} XP
                </span>
              </div>
              <p className="mt-2 text-sm text-fg-muted">{a.description}</p>
              <p className="mt-3 text-xs uppercase tracking-wide text-fg-subtle">
                {on ? "Unlocked" : "Locked"}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

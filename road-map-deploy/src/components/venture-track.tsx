import { useState } from "react";
import { VENTURE_TRACK } from "@/data/roadmap";
import { useProgress, useProgressStats } from "@/lib/progress-store";
import { TaskRow } from "@/components/task-row";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { pct } from "@/lib/utils";
import { ChevronDown, ChevronRight } from "lucide-react";

export function VentureTrack() {
  const completed = useProgress((s) => s.completed);
  const stats = useProgressStats();
  const [open, setOpen] = useState<string | null>(() => {
    for (const v of VENTURE_TRACK) {
      if (v.tasks.some((t) => !completed[t.id])) return v.id;
    }
    return VENTURE_TRACK[0]?.id ?? null;
  });

  return (
    <div className="space-y-6">
      <header className="max-w-2xl">
        <Badge variant="outline">Capped side track · 1–2h/week</Badge>
        <h1 className="mt-3 font-display text-3xl font-medium tracking-tight">
          MIT 15.390x
        </h1>
        <p className="mt-2 text-fg-muted leading-relaxed">
          Entrepreneurship, starting Month 6. Same rule as the Librarian: capped,
          never grows, never touches the 45/45/30 desk split. Bad CS week?
          Pause this first.
        </p>
        <div className="mt-4 flex items-center gap-3">
          <Progress
            value={pct(stats.ventureDone, stats.ventureTotal)}
            className="h-1.5 max-w-xs flex-1"
            indicatorClassName="bg-venture"
          />
          <span className="font-mono-stats text-xs text-fg-muted">
            {stats.ventureDone}/{stats.ventureTotal}
          </span>
        </div>
      </header>

      <div className="space-y-3">
        {VENTURE_TRACK.map((block) => {
          const done = block.tasks.filter((t) => completed[t.id]).length;
          const isOpen = open === block.id;
          const complete = done === block.tasks.length;
          return (
            <section
              key={block.id}
              className="surface overflow-hidden rounded-[var(--radius-xl)]"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : block.id)}
                className="flex w-full items-start gap-3 px-4 py-4 text-left sm:px-5"
              >
                <span className="mt-1 text-fg-subtle">
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-stats text-xs text-venture">
                      Month {block.month}
                    </span>
                    {complete ? <Badge variant="success">Done</Badge> : null}
                  </div>
                  <h2 className="mt-1 font-display text-xl font-medium">
                    {block.title}
                  </h2>
                  <p className="mt-1 text-sm text-fg-muted">{block.detail}</p>
                  <p className="mt-2 font-mono-stats text-xs text-fg-subtle">
                    {done}/{block.tasks.length} tasks
                  </p>
                </div>
              </button>
              {isOpen ? (
                <div className="space-y-0.5 border-t border-border px-2 pb-3 sm:px-3">
                  {block.tasks.map((t) => (
                    <TaskRow key={t.id} task={t} />
                  ))}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}

import { useState } from "react";
import { SIDE_WEEKS } from "@/data/roadmap";
import { useProgress, useProgressStats } from "@/lib/progress-store";
import { TaskRow } from "@/components/task-row";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { pct } from "@/lib/utils";
import { ChevronDown, ChevronRight } from "lucide-react";

export function LibrarianTrack() {
  const completed = useProgress((s) => s.completed);
  const stats = useProgressStats();
  const [open, setOpen] = useState<string | null>(() => {
    for (const s of SIDE_WEEKS) {
      if (s.tasks.some((t) => !completed[t.id])) return s.id;
    }
    return SIDE_WEEKS[0]?.id ?? null;
  });

  return (
    <div className="space-y-6">
      <header className="max-w-2xl">
        <Badge variant="librarian">Side track · 10%</Badge>
        <h1 className="mt-3 font-display text-3xl font-medium tracking-tight">
          The Librarian
        </h1>
        <p className="mt-2 text-fg-muted leading-relaxed">
          Three sessions a week, lunch or pre-bed. Memory and learning only. Each
          unit ends with a Bridge that changes how you study code the same week.
          After week 16: maintenance mode.
        </p>
        <div className="mt-4 flex items-center gap-3">
          <Progress
            value={pct(stats.sideDone, stats.sideTotal)}
            className="h-1.5 max-w-xs flex-1"
            indicatorClassName="bg-librarian"
          />
          <span className="font-mono-stats text-xs text-fg-muted">
            {stats.sideDone}/{stats.sideTotal}
          </span>
        </div>
      </header>

      <div className="space-y-3">
        {SIDE_WEEKS.map((week) => {
          const done = week.tasks.filter((t) => completed[t.id]).length;
          const isOpen = open === week.id;
          const complete = done === week.tasks.length;
          return (
            <section
              key={week.id}
              className="surface overflow-hidden rounded-[var(--radius-xl)]"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : week.id)}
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
                    <span className="font-mono-stats text-xs text-librarian">
                      Week {week.week}
                    </span>
                    {complete ? <Badge variant="success">Done</Badge> : null}
                  </div>
                  <h2 className="mt-1 font-display text-xl font-medium">
                    {week.title}
                  </h2>
                  <p className="mt-1 text-sm text-fg-muted">
                    Watch: {week.watch}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {week.story}
                  </p>
                  <div className="mt-3 rounded-[var(--radius-md)] border border-librarian/20 bg-librarian-dim px-3 py-2">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-librarian">
                      Bridge
                    </p>
                    <p className="mt-0.5 text-sm text-fg">{week.bridge}</p>
                  </div>
                  <p className="mt-2 font-mono-stats text-xs text-fg-subtle">
                    {done}/{week.tasks.length} tasks
                  </p>
                </div>
              </button>
              {isOpen ? (
                <div className="space-y-0.5 border-t border-border px-2 pb-3 sm:px-3">
                  {week.tasks.map((t) => (
                    <TaskRow key={t.id} task={t} />
                  ))}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      <aside className="surface-subtle rounded-[var(--radius-xl)] p-5 text-sm text-fg-muted">
        <p className="font-medium text-fg">Maintenance mode (Week 17 →)</p>
        <p className="mt-2 leading-relaxed">
          At most one optional session per week. Re-read the Manual monthly. Free
          lunch slots go to rest or reading about the AI industry. The
          Librarian's job was never a second career — only better tools for
          the Builder.
        </p>
      </aside>
    </div>
  );
}

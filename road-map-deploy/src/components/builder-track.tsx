import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { MONTHS, monthTasks } from "@/data/roadmap";
import { monthProgress, useProgress } from "@/lib/progress-store";
import { TaskRow } from "@/components/task-row";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export function BuilderTrack({ initialMonth }: { initialMonth?: number }) {
  const completed = useProgress((s) => s.completed);
  const [open, setOpen] = useState<string>(() => {
    if (initialMonth) {
      const m = MONTHS.find((x) => x.number === initialMonth);
      if (m) return m.id;
    }
    for (const m of MONTHS) {
      const p = monthProgress(m.id, completed);
      if (p.pct < 100) return m.id;
    }
    return MONTHS[0].id;
  });
  const [openWeek, setOpenWeek] = useState<string | null>(null);

  const stats = useMemo(() => {
    return MONTHS.map((m) => ({
      month: m,
      progress: monthProgress(m.id, completed),
    }));
  }, [completed]);

  return (
    <div className="space-y-6">
      <header className="max-w-2xl">
        <Badge variant="builder">Main track · 45 CS / day</Badge>
        <h1 className="mt-3 font-display text-3xl font-medium tracking-tight">
          The Builder
        </h1>
        <p className="mt-2 text-fg-muted leading-relaxed">
          Desk every weekday: 45 CS + 45 calc + 30 languages. CS50x starts at
          Week 1 (C) — Lecture 0 and Scratch are behind you. Statistical Learning
          rides alongside Ng in Months 7–8. Saturday long block; Sunday rest +
          BuildPath planning.
        </p>
      </header>

      <div className="space-y-3">
        {stats.map(({ month, progress }) => {
          const isOpen = open === month.id;
          const tasks = monthTasks(month);
          return (
            <section
              key={month.id}
              className="surface overflow-hidden rounded-[var(--radius-xl)]"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? "" : month.id)}
                className="flex w-full items-start gap-3 px-4 py-4 text-left sm:px-5 sm:py-5"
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
                    <span className="font-mono-stats text-xs text-builder">
                      Month {month.number}
                    </span>
                    {progress.pct === 100 ? (
                      <Badge variant="success">Complete</Badge>
                    ) : progress.done > 0 ? (
                      <Badge variant="outline">In progress</Badge>
                    ) : null}
                  </div>
                  <h2 className="mt-1 font-display text-xl font-medium">
                    {month.title}
                  </h2>
                  <p className="mt-0.5 text-sm text-fg-muted">
                    {month.subtitle}
                  </p>
                  <p className="mt-2 text-xs text-fg-subtle">
                    Milestone: {month.milestone}
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <Progress value={progress.pct} className="h-1.5 flex-1" />
                    <span className="font-mono-stats shrink-0 text-xs text-fg-muted">
                      {progress.done}/{progress.total}
                    </span>
                  </div>
                </div>
              </button>

              {isOpen ? (
                <div className="border-t border-border px-2 pb-4 sm:px-3">
                  {month.weeks ? (
                    <div className="space-y-2 pt-2">
                      {month.weeks.map((week) => {
                        const wDone = week.tasks.filter(
                          (t) => completed[t.id],
                        ).length;
                        const defaultOpenId =
                          month.weeks!.find((w) =>
                            w.tasks.some((t) => !completed[t.id]),
                          )?.id ?? month.weeks![0].id;
                        const expanded =
                          openWeek === week.id ||
                          (openWeek === null && week.id === defaultOpenId);

                        return (
                          <div
                            key={week.id}
                            className="rounded-[var(--radius-lg)] border border-border bg-bg-subtle/40"
                          >
                            <button
                              type="button"
                              className="flex w-full items-start gap-2 px-3 py-3 text-left"
                              onClick={() =>
                                setOpenWeek(expanded ? "__none__" : week.id)
                              }
                            >
                              <span className="mt-0.5 font-mono-stats text-xs text-fg-subtle">
                                {wDone}/{week.tasks.length}
                              </span>
                              <div>
                                <p className="text-sm font-medium">
                                  {week.title}
                                </p>
                                {week.story ? (
                                  <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                                    {week.story}
                                  </p>
                                ) : null}
                              </div>
                            </button>
                            {expanded && openWeek !== "__none__" ? (
                              <div className="space-y-0.5 px-1 pb-2">
                                {week.tasks.map((t) => (
                                  <TaskRow key={t.id} task={t} />
                                ))}
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="space-y-0.5 pt-2">
                      {tasks.map((t) => (
                        <TaskRow key={t.id} task={t} />
                      ))}
                    </div>
                  )}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}

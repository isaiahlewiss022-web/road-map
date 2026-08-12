import { EXIT_CHECKLIST } from "@/data/roadmap";
import { useProgress } from "@/lib/progress-store";
import { TaskRow } from "@/components/task-row";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { pct } from "@/lib/utils";

export function ExitView() {
  const completed = useProgress((s) => s.completed);
  const done = EXIT_CHECKLIST.filter((t) => completed[t.id]).length;
  const total = EXIT_CHECKLIST.length;
  const p = pct(done, total);

  return (
    <div className="space-y-6">
      <header className="max-w-2xl">
        <Badge variant="outline">Job-ready defined</Badge>
        <h1 className="mt-3 font-display text-3xl font-medium tracking-tight">
          Exit checklist
        </h1>
        <p className="mt-2 text-fg-muted leading-relaxed">
          The doors that open at this level are data analyst → data scientist →
          ML engineer. The keys: SQL + Python + solid ML fundamentals + proof you
          can ship.
        </p>
        <div className="mt-4 flex items-center gap-3">
          <Progress value={p} className="h-1.5 max-w-xs flex-1" />
          <span className="font-mono-stats text-xs text-fg-muted">
            {done}/{total}
          </span>
        </div>
      </header>

      <div className="surface rounded-[var(--radius-xl)] p-2 sm:p-3">
        {EXIT_CHECKLIST.map((t) => (
          <TaskRow key={t.id} task={t} />
        ))}
      </div>

      {p === 100 ? (
        <div className="rounded-[var(--radius-xl)] border border-builder/35 bg-builder-dim p-5 text-center">
          <p className="font-display text-xl font-medium text-builder">
            Exit checklist clear
          </p>
          <p className="mt-2 text-sm text-fg-muted">
            Apply with a straight face and receipts.
          </p>
        </div>
      ) : null}
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  Flame,
  Hammer,
  Languages,
  Sparkles,
  Target,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  MONTHS,
  SIDE_WEEKS,
  VENTURE_TRACK,
  monthTasks,
  type Task,
} from "@/data/roadmap";
import {
  monthProgress,
  useProgress,
  useProgressStats,
} from "@/lib/progress-store";
import { ProgressRing } from "@/components/progress-ring";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TaskRow } from "@/components/task-row";
import { pct } from "@/lib/utils";

function nextOpenTasks(completed: Record<string, boolean>, limit = 5) {
  const out: { task: Task; context: string }[] = [];
  for (const m of MONTHS) {
    for (const t of monthTasks(m)) {
      if (!completed[t.id]) {
        out.push({ task: t, context: `Month ${m.number} · ${m.title}` });
        if (out.length >= limit) return out;
      }
    }
  }
  for (const s of SIDE_WEEKS) {
    for (const t of s.tasks) {
      if (!completed[t.id]) {
        out.push({
          task: t,
          context: `Librarian W${s.week} · ${s.title}`,
        });
        if (out.length >= limit) return out;
      }
    }
  }
  for (const v of VENTURE_TRACK) {
    for (const t of v.tasks) {
      if (!completed[t.id]) {
        out.push({
          task: t,
          context: `15.390x · M${v.month}`,
        });
        if (out.length >= limit) return out;
      }
    }
  }
  return out;
}

export function Dashboard() {
  const completed = useProgress((s) => s.completed);
  const stats = useProgressStats();
  const streak = useProgress((s) => s.streak);
  const logDesk = useProgress((s) => s.logDeskDay);
  const next = nextOpenTasks(completed, 6);
  const overall = pct(stats.done, stats.total);
  const mainPct = pct(stats.mainDone, stats.mainTotal);
  const calcPct = pct(stats.calcDone, stats.calcTotal);
  const langPct = pct(stats.langDone, stats.langTotal);
  const sidePct = pct(stats.sideDone, stats.sideTotal);
  const venturePct = pct(stats.ventureDone, stats.ventureTotal);
  const exitPct = pct(stats.exitDone, stats.exitTotal);
  const unlockedSet = new Set(stats.unlocked);

  return (
    <div className="space-y-8">
      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="surface rounded-[var(--radius-xl)] p-5 sm:p-7">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle">
            Campaign progress
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl">
            45 · 45 · 30
          </h1>
          <p className="mt-3 max-w-xl text-fg-muted leading-relaxed">
            Desk split is fixed: 45 CS, 45 calc, 30 languages. Neuro and 15.390x
            stay in the margins. Progress saves on this device.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6">
            <ProgressRing value={overall} size={104} stroke={8}>
              <div className="text-center">
                <div className="font-mono-stats text-xl font-medium">
                  {overall}%
                </div>
                <div className="text-[10px] uppercase tracking-wide text-fg-subtle">
                  done
                </div>
              </div>
            </ProgressRing>
            <div className="min-w-[12rem] flex-1 space-y-2.5">
              <div>
                <div className="mb-1 flex justify-between text-xs text-fg-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Hammer className="h-3 w-3 text-builder" /> CS / main
                  </span>
                  <span className="font-mono-stats">
                    {stats.mainDone}/{stats.mainTotal}
                  </span>
                </div>
                <Progress value={mainPct} />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs text-fg-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calculator className="h-3 w-3 text-calc" /> Calculus
                  </span>
                  <span className="font-mono-stats">
                    {stats.calcDone}/{stats.calcTotal}
                  </span>
                </div>
                <Progress value={calcPct} indicatorClassName="bg-calc" />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs text-fg-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Languages className="h-3 w-3 text-language" /> Languages
                  </span>
                  <span className="font-mono-stats">
                    {stats.langDone}/{stats.langTotal}
                  </span>
                </div>
                <Progress value={langPct} indicatorClassName="bg-language" />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs text-fg-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3 w-3 text-librarian" /> Librarian
                  </span>
                  <span className="font-mono-stats">
                    {stats.sideDone}/{stats.sideTotal}
                  </span>
                </div>
                <Progress value={sidePct} indicatorClassName="bg-librarian" />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs text-fg-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3 w-3 text-venture" /> 15.390x
                  </span>
                  <span className="font-mono-stats">
                    {stats.ventureDone}/{stats.ventureTotal}
                  </span>
                </div>
                <Progress value={venturePct} indicatorClassName="bg-venture" />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs text-fg-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Target className="h-3 w-3" /> Exit
                  </span>
                  <span className="font-mono-stats">
                    {stats.exitDone}/{stats.exitTotal}
                  </span>
                </div>
                <Progress value={exitPct} indicatorClassName="bg-fg-muted" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="surface rounded-[var(--radius-xl)] p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.12em] text-fg-subtle">
                  Rank
                </p>
                <p className="mt-1 font-display text-xl font-medium leading-snug sm:text-2xl">
                  {stats.level.current.name}
                </p>
                <p className="mt-1 text-sm text-fg-muted">
                  {stats.level.next
                    ? `${stats.xp.toLocaleString()} / ${stats.level.next.minXp.toLocaleString()} XP → ${stats.level.next.name}`
                    : `${stats.xp.toLocaleString()} XP · max rank`}
                </p>
              </div>
              <Badge variant="builder" className="shrink-0">
                <Sparkles className="mr-1 h-3 w-3" />
                Level
              </Badge>
            </div>
            <Progress
              className="mt-4"
              value={Math.round(stats.level.progress * 100)}
            />
          </div>

          <div className="surface rounded-[var(--radius-xl)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-fg-subtle">
                  Desk streak
                </p>
                <p className="mt-1 flex items-center gap-2 font-display text-2xl font-medium">
                  <Flame className="h-5 w-5 text-warn" />
                  <span className="font-mono-stats">{streak}</span>
                  <span className="text-base font-normal text-fg-muted">
                    days
                  </span>
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="builder"
                onClick={logDesk}
              >
                Log desk day
              </Button>
            </div>
            <p className="mt-3 text-sm text-fg-muted">
              CS, calc, or language blocks all count. Protect the chain.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="surface rounded-[var(--radius-xl)] p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-medium">Up next</h2>
            <Link
              to="/builder"
              className="inline-flex items-center gap-1 text-sm text-builder hover:opacity-80"
            >
              Full track <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {next.length === 0 ? (
            <p className="text-fg-muted">Everything is checked. You did it.</p>
          ) : (
            <ul className="space-y-1">
              {next.map(({ task, context }) => (
                <li key={task.id}>
                  <p className="px-3 text-[11px] uppercase tracking-wide text-fg-subtle">
                    {context}
                  </p>
                  <TaskRow task={task} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="surface rounded-[var(--radius-xl)] p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-medium">12-month map</h2>
            <Badge variant="outline">
              {stats.mainDone}/{stats.mainTotal} CS
            </Badge>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {MONTHS.map((m) => {
              const p = monthProgress(m.id, completed);
              return (
                <Link
                  key={m.id}
                  to="/builder"
                  search={{ month: m.number }}
                  className="surface-subtle rounded-[var(--radius-md)] p-3 transition-colors hover:border-builder/40 hover:bg-bg-hover"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono-stats text-xs text-fg-subtle">
                      M{m.number}
                    </span>
                    <span className="font-mono-stats text-xs text-builder">
                      {p.pct}%
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-snug text-fg">
                    {m.title}
                  </p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-bg">
                    <div
                      className="h-full rounded-full bg-builder transition-[width] duration-300"
                      style={{ width: `${p.pct}%` }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-5 rounded-[var(--radius-md)] border border-venture/25 bg-venture-dim p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-medium uppercase tracking-wide text-venture">
                MIT 15.390x (capped)
              </p>
              <span className="font-mono-stats text-xs text-fg-muted">
                {stats.ventureDone}/{stats.ventureTotal}
              </span>
            </div>
            <Progress value={venturePct} className="h-1.5" indicatorClassName="bg-venture" />
            <p className="mt-2 text-xs text-fg-muted">
              Starts Month 6 · 1–2h/week max · never grows into the desk
            </p>
            <Link
              to="/venture"
              className="mt-2 inline-flex items-center gap-1 text-xs text-venture hover:opacity-80"
            >
              Open venture track <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      <section className="surface rounded-[var(--radius-xl)] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-medium">Badges</h2>
          <Link
            to="/achievements"
            className="text-sm text-fg-muted hover:text-fg"
          >
            All badges
          </Link>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a) => {
            const on = unlockedSet.has(a.id);
            return (
              <div
                key={a.id}
                className={`rounded-[var(--radius-md)] border px-3 py-3 ${
                  on
                    ? "border-builder/35 bg-builder-dim"
                    : "border-border bg-bg-subtle/50 opacity-60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{a.title}</p>
                  <span className="font-mono-stats text-[11px] text-fg-subtle">
                    +{a.xp}
                  </span>
                </div>
                <p className="mt-1 text-xs text-fg-muted">{a.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

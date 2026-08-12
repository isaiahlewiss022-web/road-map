import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Task, TaskKind } from "@/data/roadmap";
import { useProgress } from "@/lib/progress-store";

const KIND_LABEL: Record<TaskKind, string> = {
  desk: "CS",
  calc: "Calc",
  language: "Lang",
  neuro: "Neuro",
  bridge: "Bridge",
  milestone: "Milestone",
  project: "Project",
  exit: "Exit",
  ritual: "Ritual",
  venture: "15.390x",
  secondary: "StatLearn",
};

const KIND_TONE: Record<TaskKind, string> = {
  desk: "text-builder border-builder/25 bg-builder-dim",
  calc: "text-calc border-calc/30 bg-calc-dim",
  language: "text-language border-language/30 bg-language-dim",
  neuro: "text-librarian border-librarian/25 bg-librarian-dim",
  bridge: "text-fg border-border-strong bg-bg-subtle",
  milestone: "text-warn border-warn/30 bg-warn/10",
  project: "text-builder border-builder/40 bg-builder-dim",
  exit: "text-fg border-border-strong bg-bg-subtle",
  ritual: "text-fg-muted border-border bg-bg-subtle",
  venture: "text-venture border-venture/30 bg-venture-dim",
  secondary: "text-fg-muted border-border-strong bg-bg-subtle",
};

export function TaskRow({ task }: { task: Task }) {
  const done = useProgress((s) => !!s.completed[task.id]);
  const toggle = useProgress((s) => s.toggle);

  return (
    <button
      type="button"
      onClick={() => toggle(task.id)}
      className={cn(
        "group flex w-full items-start gap-3 rounded-[var(--radius-md)] border border-transparent px-3 py-3 text-left transition-[background-color,border-color,opacity] duration-150",
        "hover:bg-bg-subtle/80 hover:border-border",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-builder/40",
        done && "opacity-70",
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border transition-[background-color,border-color,transform] duration-150",
          done
            ? "border-builder bg-builder text-builder-fg check-pop"
            : "border-border-strong bg-bg group-hover:border-builder/50",
        )}
        aria-hidden
      >
        {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "text-[0.9375rem] leading-snug",
              done && "line-through text-fg-muted",
            )}
          >
            {task.label}
          </span>
          <span
            className={cn(
              "rounded-full border px-2 py-px text-[10px] font-medium uppercase tracking-wide",
              KIND_TONE[task.kind],
            )}
          >
            {KIND_LABEL[task.kind]}
          </span>
          <span className="font-mono-stats text-[11px] text-fg-subtle">
            +{task.xp} XP
          </span>
        </span>
        {task.detail ? (
          <span className="mt-1 block text-sm text-fg-muted leading-relaxed">
            {task.detail}
          </span>
        ) : null}
      </span>
    </button>
  );
}

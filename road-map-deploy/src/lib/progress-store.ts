import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { useMemo } from "react";
import {
  ACHIEVEMENTS,
  allTasks,
  isCsKind,
  levelForXp,
  monthTasks,
  MONTHS,
  SIDE_WEEKS,
  taskMap,
  ventureTasks,
  type Task,
} from "@/data/roadmap";

const TASKS = allTasks();
const MAP = taskMap();

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export type ProgressStats = {
  done: number;
  total: number;
  xp: number;
  totalXp: number;
  achievementXp: number;
  level: ReturnType<typeof levelForXp>;
  mainDone: number;
  mainTotal: number;
  calcDone: number;
  calcTotal: number;
  langDone: number;
  langTotal: number;
  sideDone: number;
  sideTotal: number;
  ventureDone: number;
  ventureTotal: number;
  exitDone: number;
  exitTotal: number;
  unlocked: string[];
};

function computeXp(completed: Record<string, boolean>) {
  let xp = 0;
  for (const t of TASKS) {
    if (completed[t.id]) xp += t.xp;
  }
  const unlocked: string[] = [];
  let achievementXp = 0;
  for (const a of ACHIEVEMENTS) {
    if (a.requires.every((id) => completed[id])) {
      unlocked.push(a.id);
      achievementXp += a.xp;
    }
  }
  return { xp: xp + achievementXp, achievementXp, unlocked };
}

function countBy(
  tasks: Task[],
  completed: Record<string, boolean>,
  pred: (t: Task) => boolean,
) {
  const filtered = tasks.filter(pred);
  return {
    done: filtered.filter((t) => completed[t.id]).length,
    total: filtered.length,
  };
}

export function computeStats(completed: Record<string, boolean>): ProgressStats {
  const { xp, achievementXp, unlocked } = computeXp(completed);
  const total = TASKS.length;
  const done = TASKS.filter((t) => completed[t.id]).length;
  const totalXp =
    TASKS.reduce((s, t) => s + t.xp, 0) +
    ACHIEVEMENTS.reduce((s, a) => s + a.xp, 0);

  const monthAll = MONTHS.flatMap(monthTasks);
  const main = countBy(monthAll, completed, (t) => isCsKind(t.kind));
  const calc = countBy(TASKS, completed, (t) => t.kind === "calc");
  const lang = countBy(TASKS, completed, (t) => t.kind === "language");
  const side = countBy(
    SIDE_WEEKS.flatMap((s) => s.tasks),
    completed,
    () => true,
  );
  const venture = countBy(ventureTasks(), completed, () => true);
  const exit = countBy(TASKS, completed, (t) => t.kind === "exit");

  return {
    done,
    total,
    xp,
    totalXp,
    achievementXp,
    level: levelForXp(xp),
    mainDone: main.done,
    mainTotal: main.total,
    calcDone: calc.done,
    calcTotal: calc.total,
    langDone: lang.done,
    langTotal: lang.total,
    sideDone: side.done,
    sideTotal: side.total,
    ventureDone: venture.done,
    ventureTotal: venture.total,
    exitDone: exit.done,
    exitTotal: exit.total,
    unlocked,
  };
}

type ProgressState = {
  completed: Record<string, boolean>;
  completedAt: Record<string, string>;
  deskDates: string[];
  streak: number;
  lastDeskDate: string | null;
  celebratedAchievements: string[];
  toast: string | null;
  toggle: (taskId: string) => void;
  logDeskDay: () => void;
  clearToast: () => void;
  resetAll: () => void;
};

const emptyStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

const DESK_STREAK_KINDS = new Set(["desk", "calc", "language"]);

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      completed: {},
      completedAt: {},
      deskDates: [],
      streak: 0,
      lastDeskDate: null,
      celebratedAchievements: [],
      toast: null,

      toggle: (taskId) => {
        const task = MAP.get(taskId);
        if (!task) return;
        const prev = get().completed;
        const nextDone = !prev[taskId];
        const completed = { ...prev };
        if (nextDone) completed[taskId] = true;
        else delete completed[taskId];

        const completedAt = { ...get().completedAt };
        if (nextDone) completedAt[taskId] = new Date().toISOString();
        else delete completedAt[taskId];

        const { unlocked } = computeXp(completed);
        const celebrated = get().celebratedAchievements;
        const newly = unlocked.filter((id) => !celebrated.includes(id));
        let toast: string | null = null;
        let celebratedAchievements = celebrated;
        if (nextDone && newly.length) {
          const a = ACHIEVEMENTS.find((x) => x.id === newly[0]);
          toast = a
            ? `Achievement unlocked: ${a.title} (+${a.xp} XP)`
            : "Achievement unlocked";
          celebratedAchievements = [...celebrated, ...newly];
        } else if (nextDone && task) {
          toast = `+${task.xp} XP · ${task.label}`;
        }

        set({
          completed,
          completedAt,
          celebratedAchievements,
          toast,
        });

        if (nextDone && DESK_STREAK_KINDS.has(task.kind)) {
          get().logDeskDay();
        }
      },

      logDeskDay: () => {
        const key = todayKey();
        const dates = get().deskDates;
        if (dates.includes(key)) return;
        const last = get().lastDeskDate;
        let streak = get().streak;
        if (last === yesterdayKey()) streak += 1;
        else streak = 1;
        set({
          deskDates: [...dates, key],
          lastDeskDate: key,
          streak,
        });
      },

      clearToast: () => set({ toast: null }),

      resetAll: () =>
        set({
          completed: {},
          completedAt: {},
          deskDates: [],
          streak: 0,
          lastDeskDate: null,
          celebratedAchievements: [],
          toast: "Progress reset",
        }),
    }),
    {
      name: "builder-librarian-progress-v2",
      storage: createJSONStorage(() =>
        typeof window === "undefined" ? emptyStorage : localStorage,
      ),
      partialize: (s) => ({
        completed: s.completed,
        completedAt: s.completedAt,
        deskDates: s.deskDates,
        streak: s.streak,
        lastDeskDate: s.lastDeskDate,
        celebratedAchievements: s.celebratedAchievements,
      }),
    },
  ),
);

/** Safe derived stats — never call inside a zustand selector (new object each time). */
export function useProgressStats(): ProgressStats {
  const completed = useProgress((s) => s.completed);
  return useMemo(() => computeStats(completed), [completed]);
}

export function tasksForMonth(monthId: string): Task[] {
  const m = MONTHS.find((x) => x.id === monthId);
  return m ? monthTasks(m) : [];
}

export function monthProgress(
  monthId: string,
  completed: Record<string, boolean>,
) {
  const tasks = tasksForMonth(monthId);
  const done = tasks.filter((t) => completed[t.id]).length;
  return {
    done,
    total: tasks.length,
    pct: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
  };
}

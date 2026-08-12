export type TaskKind =
  | "desk"
  | "calc"
  | "language"
  | "neuro"
  | "bridge"
  | "milestone"
  | "project"
  | "exit"
  | "ritual"
  | "venture"
  | "secondary";

export type Task = {
  id: string;
  label: string;
  kind: TaskKind;
  detail?: string;
  xp: number;
};

export type WeekBlock = {
  id: string;
  title: string;
  story?: string;
  tasks: Task[];
};

export type MonthBlock = {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  milestone: string;
  track: "main";
  weeks?: WeekBlock[];
  tasks?: Task[];
};

export type SideWeek = {
  id: string;
  week: number;
  title: string;
  watch: string;
  story: string;
  bridge: string;
  tasks: Task[];
};

export type VentureBlock = {
  id: string;
  month: number;
  title: string;
  detail: string;
  tasks: Task[];
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  requires: string[];
  xp: number;
};

export type Level = { name: string; minXp: number };

/** Mon–Fri parallel desk rituals: 45 calc + 30 language */
function dayParallel(weekId: string, day: string): Task[] {
  const d = day.toLowerCase().slice(0, 3);
  return [
    {
      id: `${weekId}-${d}-calc`,
      label: `Calc block — ${day} (45 min)`,
      kind: "calc",
      detail: "Khan Academy / Engineer4Free",
      xp: 15,
    },
    {
      id: `${weekId}-${d}-lang`,
      label: `Language block — ${day} (30 min)`,
      kind: "language",
      detail: "Spanish · Portuguese · Mandarin HSK",
      xp: 12,
    },
  ];
}

/** Week-level parallel blocks for months without day-by-day rows */
function weekParallel(monthId: string, week: number): Task[] {
  return [
    {
      id: `${monthId}-w${week}-calc`,
      label: `Week ${week}: 5× calc blocks (45 min)`,
      kind: "calc",
      detail: "Khan Academy / Engineer4Free — Mon–Fri",
      xp: 50,
    },
    {
      id: `${monthId}-w${week}-lang`,
      label: `Week ${week}: 5× language blocks (30 min)`,
      kind: "language",
      detail: "Spanish · Portuguese · Mandarin HSK — Mon–Fri",
      xp: 40,
    },
  ];
}

function monthParallels(monthId: string, weeks = 4): Task[] {
  return Array.from({ length: weeks }, (_, i) => weekParallel(monthId, i + 1)).flat();
}

export const CONTRACT = [
  {
    id: "c1",
    title: "Desk split is fixed",
    body: "The desk split is fixed: 45 CS / 45 calc / 30 languages — neuro never touches any of it.",
  },
  {
    id: "c2",
    title: "Side track is capped",
    body: "3 sessions/week, 30–40 min each. It never grows. There is no extra credit in neuro.",
  },
  {
    id: "c3",
    title: "Desk never pauses for neuro",
    body: "Bad week? The Librarian takes the week off. The Builder shows up to the desk split anyway — even a short CS block beats zero.",
  },
  {
    id: "c4",
    title: "Every neuro session pays rent",
    body: "Each unit ends with a Bridge: one concrete change to that same week's CS studying.",
  },
  {
    id: "c5",
    title: "Slack, not shortcuts",
    body: "Falling behind means using the slack, not skipping fundamentals and not donating desk time to catch up on videos.",
  },
  {
    id: "c6",
    title: "Venture is capped too",
    body: "MIT 15.390x (from Month 6) is 1–2 hours/week max. Same rule as the Librarian: it never grows into the desk block.",
  },
] as const;

export const RHYTHM = [
  {
    id: "r-weekday",
    label: "Mon–Fri desk block (2h)",
    detail:
      "5-min warm-up → 45 CS + 45 calc + 30 languages → blank-page recall on the CS slice",
  },
  {
    id: "r-sat",
    label: "Saturday long block",
    detail: "20-min spaced review first, then finish the week's CS problem set",
  },
  {
    id: "r-sun",
    label: "Sunday: rest + BuildPath planning",
    detail:
      "Rest + 20-minute BuildPath planning meeting — review the week, set next week's three wins",
  },
  {
    id: "r-neuro",
    label: "Librarian sessions",
    detail: "Lunch or pre-bed, Mon/Wed/Fri-ish — 3× only, never at the desk",
  },
  {
    id: "r-venture",
    label: "15.390x (from Month 6)",
    detail: "1–2 hours/week max — capped, never grows, never eats desk time",
  },
] as const;

export const MONTHS: MonthBlock[] = [
  {
    id: "m1",
    number: 1,
    title: "CS50x Weeks 1–3 (+ Memory start)",
    subtitle: "C → Arrays → Algorithms · calc & languages daily",
    milestone: "First C programs; question bank running; desk split automatic",
    track: "main",
    weeks: [
      {
        id: "m1-w1",
        title: "Week 1 — CS50x Week 1 (C)",
        story:
          "Lecture 0 and Scratch (Pset 0) are done/skipped. You start where it counts: C. Fifty years old and everything you'll ever use is built on it.",
        tasks: [
          {
            id: "m1-w1-mon",
            label: "Lecture 1, first half (question-notes)",
            kind: "desk",
            xp: 20,
          },
          ...dayParallel("m1-w1", "Mon"),
          {
            id: "m1-w1-tue",
            label: "Lecture 1, second half + shorts",
            kind: "desk",
            xp: 20,
          },
          ...dayParallel("m1-w1", "Tue"),
          {
            id: "m1-w1-wed",
            label: "cs50.dev setup + hello.c",
            kind: "desk",
            detail: "Environment live, first C program compiles and runs",
            xp: 30,
          },
          ...dayParallel("m1-w1", "Wed"),
          {
            id: "m1-w1-thu",
            label: "Pset 1: mario (type every line — no copy-paste)",
            kind: "desk",
            xp: 35,
          },
          ...dayParallel("m1-w1", "Thu"),
          {
            id: "m1-w1-fri",
            label: "Pset 1: cash/credit + Friday harvest",
            kind: "desk",
            detail: "Finish credit if strong; harvest = question bank + retype mario from memory if time",
            xp: 40,
          },
          ...dayParallel("m1-w1", "Fri"),
          {
            id: "m1-w1-sat",
            label: "Saturday: Week 1 quiz from memory + finish any open pset",
            kind: "desk",
            xp: 30,
          },
          {
            id: "m1-w1-plan",
            label: "Sunday BuildPath: three wins for Week 2",
            kind: "ritual",
            xp: 15,
          },
          {
            id: "m1-w1-neuro",
            label: "Neuro: Kanwisher ep. 2 (split) + Unit 1 application",
            kind: "neuro",
            xp: 25,
          },
          {
            id: "m1-w1-bridge",
            label:
              "Bridge: blank-page ritual on the CS slice (last 5 min)",
            kind: "bridge",
            xp: 40,
          },
        ],
      },
      {
        id: "m1-w2",
        title: "Week 2 — CS50x Week 2 (Arrays)",
        story:
          "Strings are a lie. Cryptography week is when programming starts feeling like power.",
        tasks: [
          {
            id: "m1-w2-mon",
            label: "Lecture 2, first half",
            kind: "desk",
            xp: 20,
          },
          ...dayParallel("m1-w2", "Mon"),
          {
            id: "m1-w2-tue",
            label: "Lecture 2, second half + shorts",
            kind: "desk",
            xp: 20,
          },
          ...dayParallel("m1-w2", "Tue"),
          {
            id: "m1-w2-wed",
            label: "Pset 2: scrabble/readability + caesar (start)",
            kind: "desk",
            xp: 35,
          },
          ...dayParallel("m1-w2", "Wed"),
          {
            id: "m1-w2-thu",
            label: "Pset 2 continued",
            kind: "desk",
            xp: 30,
          },
          ...dayParallel("m1-w2", "Thu"),
          {
            id: "m1-w2-fri",
            label: "Finish pset / harvest day",
            kind: "desk",
            xp: 30,
          },
          ...dayParallel("m1-w2", "Fri"),
          {
            id: "m1-w2-sat",
            label: "Saturday: 20-min spaced review + finish pset",
            kind: "desk",
            xp: 30,
          },
          {
            id: "m1-w2-plan",
            label: "Sunday BuildPath: three wins for Week 3",
            kind: "ritual",
            xp: 15,
          },
          {
            id: "m1-w2-neuro",
            label: "Neuro: Unit 2 — Memory I (encoding & testing effect)",
            kind: "neuro",
            xp: 25,
          },
          {
            id: "m1-w2-bridge",
            label: "Bridge: question bank is the only allowed review",
            kind: "bridge",
            xp: 40,
          },
        ],
      },
      {
        id: "m1-w3",
        title: "Week 3 — CS50x Week 3 (Algorithms)",
        story:
          "Two correct programs are not equal. Big-O is warehouse-scale vocabulary — and the #1 junior interview topic.",
        tasks: [
          {
            id: "m1-w3-mon",
            label: "Lecture 3, first half",
            kind: "desk",
            xp: 20,
          },
          ...dayParallel("m1-w3", "Mon"),
          {
            id: "m1-w3-tue",
            label: "Lecture 3, second half + shorts",
            kind: "desk",
            xp: 20,
          },
          ...dayParallel("m1-w3", "Tue"),
          {
            id: "m1-w3-wed",
            label: "Pset 3: sort / plurality / runoff (skip tideman)",
            kind: "desk",
            xp: 40,
          },
          ...dayParallel("m1-w3", "Wed"),
          {
            id: "m1-w3-thu",
            label: "Pset 3 continued",
            kind: "desk",
            xp: 35,
          },
          ...dayParallel("m1-w3", "Thu"),
          {
            id: "m1-w3-fri",
            label: "Finish pset 3",
            kind: "desk",
            xp: 35,
          },
          ...dayParallel("m1-w3", "Fri"),
          {
            id: "m1-w3-sat",
            label: "Boss fight: rewrite caesar from blank file",
            kind: "milestone",
            detail: "If it compiles and runs, the early-C stretch is won",
            xp: 80,
          },
          {
            id: "m1-w3-plan",
            label: "Sunday BuildPath: three wins for Week 4",
            kind: "ritual",
            xp: 15,
          },
          {
            id: "m1-w3-neuro",
            label: "Neuro: Unit 3 — consolidation & sleep (Healthy Sleep)",
            kind: "neuro",
            xp: 25,
          },
          {
            id: "m1-w3-bridge",
            label: "Bridge: 1·3·7·21 system live + bedtime recall",
            kind: "bridge",
            detail:
              "New material only in the CS slice; pre-sleep is retrieval-only",
            xp: 50,
          },
        ],
      },
      {
        id: "m1-w4",
        title: "Week 4 — CS50x Week 4 (Memory) begins",
        story:
          "Pointers week starts early — recovered Scratch time. Memory is a warehouse: addresses, pick-slips, forklifts.",
        tasks: [
          {
            id: "m1-w4-mon",
            label: "Lecture 4, first half — pointers & memory model",
            kind: "desk",
            xp: 25,
          },
          ...dayParallel("m1-w4", "Mon"),
          {
            id: "m1-w4-tue",
            label: "Lecture 4, second half + shorts",
            kind: "desk",
            xp: 25,
          },
          ...dayParallel("m1-w4", "Tue"),
          {
            id: "m1-w4-wed",
            label: "Start filter (image processing)",
            kind: "desk",
            xp: 35,
          },
          ...dayParallel("m1-w4", "Wed"),
          {
            id: "m1-w4-thu",
            label: "filter continued",
            kind: "desk",
            xp: 30,
          },
          ...dayParallel("m1-w4", "Thu"),
          {
            id: "m1-w4-fri",
            label: "filter progress + harvest",
            kind: "desk",
            xp: 30,
          },
          ...dayParallel("m1-w4", "Fri"),
          {
            id: "m1-w4-sat",
            label: "Saturday: spaced review + filter push",
            kind: "desk",
            xp: 30,
          },
          {
            id: "m1-w4-plan",
            label: "Sunday BuildPath: three wins for Month 2",
            kind: "ritual",
            xp: 15,
          },
          {
            id: "m1-w4-neuro",
            label: "Neuro: Unit 4 — Memory II (H.M. and two systems)",
            kind: "neuro",
            xp: 25,
          },
          {
            id: "m1-w4-bridge",
            label: "Bridge: split bank into explain-cards and do-cards",
            kind: "bridge",
            xp: 40,
          },
        ],
      },
    ],
  },
  {
    id: "m2",
    number: 2,
    title: "The Crucible (compressed)",
    subtitle: "Finish Memory + Data Structures · Week 4–5",
    milestone: "Survived pointers; speller done",
    track: "main",
    tasks: [
      {
        id: "m2-filter",
        label: "Complete filter (image processing)",
        kind: "desk",
        xp: 60,
      },
      {
        id: "m2-palace",
        label: "Build the warehouse palace (addresses, malloc, segfaults)",
        kind: "bridge",
        detail:
          "RAM = racking, pointers = pick-slips, segfault = forklift to missing bin",
        xp: 50,
      },
      {
        id: "m2-lec5",
        label: "Week 5 lectures: data structures",
        kind: "desk",
        xp: 40,
      },
      {
        id: "m2-speller",
        label: "Complete speller (hash tables)",
        kind: "project",
        detail:
          "First real program — hash tables return in every ML feature conversation",
        xp: 100,
      },
      {
        id: "m2-review",
        label: "Spaced review of Months 1–2 bank clean",
        kind: "ritual",
        xp: 30,
      },
      {
        id: "m2-plan",
        label: "Sunday BuildPaths this month (4× planning meetings)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m2", 4),
    ],
  },
  {
    id: "m3",
    number: 3,
    title: "The Ascent",
    subtitle: "CS50x Weeks 6–8 — Python, AI lecture, SQL, Web",
    milestone: "Comfortable in Python + SQL basics",
    track: "main",
    tasks: [
      {
        id: "m3-python",
        label: "Week 6: Python lectures + problem sets",
        kind: "desk",
        xp: 50,
      },
      {
        id: "m3-ai-lec",
        label: "Watch CS50 standalone Artificial Intelligence lecture",
        kind: "desk",
        detail: "Trailer for Months 6–10",
        xp: 30,
      },
      {
        id: "m3-sql",
        label: "Week 7: SQL lectures + problem sets",
        kind: "desk",
        xp: 50,
      },
      {
        id: "m3-web",
        label: "Week 8: HTML/CSS/JS — enough to demo models later",
        kind: "desk",
        xp: 45,
      },
      {
        id: "m3-harvest",
        label: "Month harvest: question bank updated, oldie reps mixed in",
        kind: "ritual",
        xp: 25,
      },
      {
        id: "m3-plan",
        label: "Sunday BuildPaths this month (4×)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m3", 4),
    ],
  },
  {
    id: "m4",
    number: 4,
    title: "The Flag Plant (extra Forge time)",
    subtitle: "CS50x Weeks 9–10 compressed + Final Project runway",
    milestone: "CS50x certificate-worthy; Forge on GitHub",
    track: "main",
    tasks: [
      {
        id: "m4-flask",
        label: "Flask week lectures + practice (compressed)",
        kind: "desk",
        xp: 45,
      },
      {
        id: "m4-security",
        label: "Security lecture watched",
        kind: "desk",
        xp: 25,
      },
      {
        id: "m4-forge-plan",
        label: "Design Forge: spaced-repetition study trainer",
        kind: "project",
        detail:
          "Flask + SQL, 1·3·7·21 scheduling — the roadmap eating its dog food",
        xp: 40,
      },
      {
        id: "m4-forge-core",
        label: "Forge: cards, scheduling, quiz loop",
        kind: "project",
        detail: "Recovered Scratch week goes here — deeper build",
        xp: 80,
      },
      {
        id: "m4-forge-polish",
        label: "Forge: polish UX + edge cases + tests",
        kind: "project",
        xp: 60,
      },
      {
        id: "m4-forge-ship",
        label: "Push Forge to GitHub with a real README",
        kind: "milestone",
        xp: 60,
      },
      {
        id: "m4-cs50-done",
        label: "CS50x final project submitted / certificate path clear",
        kind: "milestone",
        xp: 80,
      },
      {
        id: "m4-plan",
        label: "Sunday BuildPaths this month (4×)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m4", 4),
    ],
  },
  {
    id: "m5",
    number: 5,
    title: "The Bridge",
    subtitle: "Python hardening + just-in-time linear algebra & probability",
    milestone: "Fluent enough for ML (calc already parallel)",
    track: "main",
    tasks: [
      {
        id: "m5-cs50p",
        label: "CS50P selective: file I/O, libraries, tests, regex, OOP psets",
        kind: "desk",
        xp: 60,
      },
      {
        id: "m5-la",
        label: "MIT 18.06SC: vectors & matrix mult as table ops",
        kind: "desk",
        detail: "Just-in-time only — calc is already your daily 45",
        xp: 45,
      },
      {
        id: "m5-prob",
        label: "MIT 18.05: mean, variance, basic probability",
        kind: "desk",
        xp: 40,
      },
      {
        id: "m5-ready",
        label: "Self-check: ready to open Ng Course 1",
        kind: "milestone",
        xp: 40,
      },
      {
        id: "m5-plan",
        label: "Sunday BuildPaths this month (4×)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m5", 4),
    ],
  },
  {
    id: "m6",
    number: 6,
    title: "Ng ML — Course 1",
    subtitle: "Regression & Classification · 15.390x opens (capped)",
    milestone: "First models trained from scratch",
    track: "main",
    tasks: [
      {
        id: "m6-videos",
        label: "Course 1 videos complete (audit)",
        kind: "desk",
        xp: 50,
      },
      {
        id: "m6-linreg",
        label: "No-Magic: linear_regression.py (NumPy only)",
        kind: "project",
        xp: 80,
      },
      {
        id: "m6-logreg",
        label: "No-Magic: logistic_regression.py on real CSV",
        kind: "project",
        xp: 80,
      },
      {
        id: "m6-plot",
        label: "Loss curve plotted and saved in repo",
        kind: "desk",
        xp: 30,
      },
      {
        id: "m6-repo",
        label: "ml-from-scratch repo initialized on GitHub",
        kind: "milestone",
        xp: 40,
      },
      {
        id: "m6-plan",
        label: "Sunday BuildPaths this month (4×)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m6", 4),
    ],
  },
  {
    id: "m7",
    number: 7,
    title: "Ng ML — Course 2 + Statistical Learning",
    subtitle: "Advanced algorithms · Hastie/Tibshirani as secondary desk resource",
    milestone: "Neural nets, trees, ML advice + SL foundations",
    track: "main",
    tasks: [
      {
        id: "m7-videos",
        label: "Ng Course 2 videos complete",
        kind: "desk",
        xp: 50,
      },
      {
        id: "m7-advice",
        label: "Bias/variance & error analysis weeks — notes as explain-cards",
        kind: "desk",
        detail: "50% of real ML work, 90% of interviews",
        xp: 60,
      },
      {
        id: "m7-xor",
        label: "From-scratch: 2-layer net learns XOR",
        kind: "project",
        xp: 80,
      },
      {
        id: "m7-mnist",
        label: "From-scratch: tiny net on MNIST digits",
        kind: "project",
        xp: 100,
      },
      {
        id: "m7-sl-start",
        label: "Stanford Statistical Learning: enroll / open ISL chapters 1–3",
        kind: "secondary",
        detail: "Hastie/Tibshirani — secondary desk resource alongside Ng",
        xp: 40,
      },
      {
        id: "m7-sl-labs",
        label: "Statistical Learning: lab work for early chapters",
        kind: "secondary",
        xp: 45,
      },
      {
        id: "m7-plan",
        label: "Sunday BuildPaths this month (4×)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m7", 4),
    ],
  },
  {
    id: "m8",
    number: 8,
    title: "Ng Course 3 + SL + Project #1",
    subtitle: "Unsupervised / RL · Statistical Learning continues · end-to-end ML",
    milestone: "Full ML pipeline on real data",
    track: "main",
    tasks: [
      {
        id: "m8-c3",
        label: "Ng Course 3 complete (~2.5 weeks)",
        kind: "desk",
        xp: 50,
      },
      {
        id: "m8-sl-mid",
        label: "Statistical Learning: linear models, resampling, tree methods",
        kind: "secondary",
        detail: "Hastie/Tibshirani — keep as secondary, not a third career",
        xp: 50,
      },
      {
        id: "m8-sl-close",
        label: "Statistical Learning: wrap key chapters + notes in bank",
        kind: "secondary",
        xp: 40,
      },
      {
        id: "m8-dataset",
        label: "Choose warehouse-DNA public dataset",
        kind: "project",
        detail: "Shipment delays, package volume, logistics/e-commerce",
        xp: 30,
      },
      {
        id: "m8-pipeline",
        label: "Project #1: raw → clean → features → baseline → improved → eval",
        kind: "project",
        xp: 120,
      },
      {
        id: "m8-readme",
        label: "README a recruiter can read in 90 seconds",
        kind: "milestone",
        xp: 50,
      },
      {
        id: "m8-plan",
        label: "Sunday BuildPaths this month (4×)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m8", 4),
    ],
  },
  {
    id: "m9",
    number: 9,
    title: "MIT 6.S191",
    subtitle: "Deep learning foundations",
    milestone: "Lectures + labs underway",
    track: "main",
    tasks: [
      {
        id: "m9-lectures",
        label: "Lecture series (~10 lectures) watched",
        kind: "desk",
        xp: 70,
      },
      {
        id: "m9-labs",
        label: "Software labs in Colab — typed, broken, fixed",
        kind: "desk",
        detail: "Do-cards, not sightseeing",
        xp: 90,
      },
      {
        id: "m9-notes",
        label: "CNN / sequence / transformer explain-cards in bank",
        kind: "ritual",
        xp: 30,
      },
      {
        id: "m9-plan",
        label: "Sunday BuildPaths this month (4×)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m9", 4),
    ],
  },
  {
    id: "m10",
    number: 10,
    title: "DL Project + Go Live",
    subtitle: "6.S191 wrap + Project #2 + applications begin",
    milestone: "DL project shipped; resume live",
    track: "main",
    tasks: [
      {
        id: "m10-labs-done",
        label: "Finish remaining 6.S191 labs",
        kind: "desk",
        xp: 50,
      },
      {
        id: "m10-proj2",
        label: "Project #2: fine-tune vision or sequence model",
        kind: "project",
        detail: "Package-damage / box-vs-envelope, or demand forecast",
        xp: 120,
      },
      {
        id: "m10-resume",
        label: "Resume goes live",
        kind: "milestone",
        xp: 40,
      },
      {
        id: "m10-github",
        label: "GitHub cleaned; LinkedIn seeking data/ML roles",
        kind: "milestone",
        xp: 40,
      },
      {
        id: "m10-apply",
        label: "First applications sent",
        kind: "milestone",
        xp: 50,
      },
      {
        id: "m10-plan",
        label: "Sunday BuildPaths this month (4×)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m10", 4),
    ],
  },
  {
    id: "m11",
    number: 11,
    title: "SQL + Capstone",
    subtitle: "CS50 SQL accelerated + Project #3",
    milestone: "SQL fluency; data pipeline capstone",
    track: "main",
    tasks: [
      {
        id: "m11-sql",
        label: "CS50 SQL: joins, indexes, views, optimization",
        kind: "desk",
        xp: 70,
      },
      {
        id: "m11-capstone",
        label: "Capstone: SQL → model → Flask dashboard → write-up",
        kind: "project",
        xp: 130,
      },
      {
        id: "m11-ship",
        label: "Capstone repo shipped",
        kind: "milestone",
        xp: 60,
      },
      {
        id: "m11-plan",
        label: "Sunday BuildPaths this month (4×)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m11", 4),
    ],
  },
  {
    id: "m12",
    number: 12,
    title: "Job-Ready Buffer",
    subtitle: "Interview loop + applications at volume",
    milestone: "Job-ready",
    track: "main",
    tasks: [
      {
        id: "m12-bank",
        label: "Question bank → interview bank (SQL, Python, GD stories)",
        kind: "ritual",
        xp: 40,
      },
      {
        id: "m12-gd",
        label: "Explain gradient descent to a warehouse manager (out loud)",
        kind: "desk",
        xp: 30,
      },
      {
        id: "m12-apps",
        label: "Applications at full volume (analyst → DS → ML-adjacent)",
        kind: "milestone",
        xp: 60,
      },
      {
        id: "m12-logistics",
        label: "Target logistics companies where warehouse DNA is an edge",
        kind: "milestone",
        xp: 40,
      },
      {
        id: "m12-plan",
        label: "Sunday BuildPaths this month (4×)",
        kind: "ritual",
        xp: 40,
      },
      ...monthParallels("m12", 4),
    ],
  },
];

/** MIT 15.390x — capped 1–2h/week from Month 6, never grows into the desk */
export const VENTURE_TRACK: VentureBlock[] = [
  {
    id: "v6",
    month: 6,
    title: "Launch 15.390x",
    detail: "Enroll and take the first modules — 1–2h this week max",
    tasks: [
      {
        id: "v6-enroll",
        label: "Enroll in MIT 15.390x",
        kind: "venture",
        xp: 20,
      },
      {
        id: "v6-mod1",
        label: "15.390x: first module block (≤2h total this week)",
        kind: "venture",
        xp: 25,
      },
      {
        id: "v6-mod2",
        label: "15.390x: second capped session this month",
        kind: "venture",
        xp: 25,
      },
    ],
  },
  {
    id: "v7",
    month: 7,
    title: "Customer & problem",
    detail: "Stay inside the weekly cap",
    tasks: [
      {
        id: "v7-s1",
        label: "15.390x week block A (≤2h)",
        kind: "venture",
        xp: 25,
      },
      {
        id: "v7-s2",
        label: "15.390x week block B (≤2h)",
        kind: "venture",
        xp: 25,
      },
      {
        id: "v7-s3",
        label: "15.390x week block C (≤2h)",
        kind: "venture",
        xp: 25,
      },
    ],
  },
  {
    id: "v8",
    month: 8,
    title: "Opportunity thesis",
    detail: "Capped — never steals CS/calc/lang desk time",
    tasks: [
      {
        id: "v8-s1",
        label: "15.390x week block A (≤2h)",
        kind: "venture",
        xp: 25,
      },
      {
        id: "v8-s2",
        label: "15.390x week block B (≤2h)",
        kind: "venture",
        xp: 25,
      },
      {
        id: "v8-s3",
        label: "15.390x week block C (≤2h)",
        kind: "venture",
        xp: 25,
      },
    ],
  },
  {
    id: "v9",
    month: 9,
    title: "MVP thinking",
    detail: "Still 1–2h/week",
    tasks: [
      {
        id: "v9-s1",
        label: "15.390x week block A (≤2h)",
        kind: "venture",
        xp: 25,
      },
      {
        id: "v9-s2",
        label: "15.390x week block B (≤2h)",
        kind: "venture",
        xp: 25,
      },
    ],
  },
  {
    id: "v10",
    month: 10,
    title: "Story & traction",
    detail: "Capped side load while applications start",
    tasks: [
      {
        id: "v10-s1",
        label: "15.390x week block A (≤2h)",
        kind: "venture",
        xp: 25,
      },
      {
        id: "v10-s2",
        label: "15.390x week block B (≤2h)",
        kind: "venture",
        xp: 25,
      },
    ],
  },
  {
    id: "v11",
    month: 11,
    title: "Ship something small",
    detail: "Optional if CS capstone is heavy — auto-pause allowed",
    tasks: [
      {
        id: "v11-s1",
        label: "15.390x week block (≤2h) or pause if CS is behind",
        kind: "venture",
        xp: 25,
      },
    ],
  },
  {
    id: "v12",
    month: 12,
    title: "Close the loop",
    detail: "One final reflection — still capped",
    tasks: [
      {
        id: "v12-close",
        label: "15.390x: write 1-page what I learned / pause cleanly",
        kind: "venture",
        xp: 30,
      },
    ],
  },
];

export const SIDE_WEEKS: SideWeek[] = [
  {
    id: "s1",
    week: 1,
    title: "Meet the machine",
    watch: "Kanwisher, episode 2",
    story:
      "Cajal realized the continuous web was billions of separate cells reaching toward each other. Learning is rewiring — not filling a container.",
    bridge:
      "Blank-page ritual: last 5 minutes of the CS slice, notes closed.",
    tasks: [
      {
        id: "s1-watch",
        label: "Watch Kanwisher ep. 2",
        kind: "neuro",
        xp: 20,
      },
      {
        id: "s1-app",
        label: "Application session: install blank-page ritual",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s2",
    week: 2,
    title: "The gatekeeper",
    watch: "MIT 9.00SC Memory I (Gabrieli)",
    story:
      "Retrieval beats re-exposure. The tested group demolished the rereaders. Your librarian files what you make her fetch.",
    bridge:
      "Every CS concept becomes a question the same day. Rereading notes: banned.",
    tasks: [
      {
        id: "s2-watch",
        label: "Watch Memory I (split across sessions)",
        kind: "neuro",
        xp: 25,
      },
      {
        id: "s2-app",
        label: "Application: question bank is the only review",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s3",
    week: 3,
    title: "The night crew",
    watch: "Harvard Medical Healthy Sleep — Sleep, Learning, Memory",
    story:
      "Rats' place cells replay the maze at high speed in deep sleep. Stage inventory before close; the night crew restocks it.",
    bridge:
      "Bedtime recall + 1·3·7·21 + retrieval-only pre-sleep. Sunday rest + BuildPath planning.",
    tasks: [
      {
        id: "s3-watch",
        label: "Read Healthy Sleep consolidation material",
        kind: "neuro",
        xp: 20,
      },
      {
        id: "s3-app",
        label: "Install bedtime recall + spacing system",
        kind: "bridge",
        xp: 45,
      },
    ],
  },
  {
    id: "s4",
    week: 4,
    title: "The man who couldn't save",
    watch: "MIT 9.00SC Memory II — Amnesia and Memory Systems",
    story:
      "H.M. couldn't form conscious memories but still learned the star-tracing skill. Two systems: knowing-that vs knowing-how.",
    bridge:
      "Explain-cards vs do-cards. Type every line. Rebuild from blank files weekly.",
    tasks: [
      {
        id: "s4-watch",
        label: "Watch Memory II",
        kind: "neuro",
        xp: 25,
      },
      {
        id: "s4-app",
        label: "Split bank into explain-cards and do-cards",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s5",
    week: 5,
    title: "Sparks",
    watch: "Sapolsky — Introduction to Neuroscience I",
    story:
      "Action potential is all-or-nothing — re-triggered at every step, like warehouse workers deciding whether the message is worth shouting again.",
    bridge:
      "Struggle-first: 20 minutes genuine attempt before any hint; then restart from scratch.",
    tasks: [
      {
        id: "s5-watch",
        label: "Watch Sapolsky Neuroscience I",
        kind: "neuro",
        xp: 25,
      },
      {
        id: "s5-app",
        label: "Install struggle-first rule on psets",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s6",
    week: 6,
    title: "Fire together, wire together",
    watch: "Sapolsky — Neuroscience II (LTP)",
    story:
      "Spaced stimulation builds stronger LTP than massed. Cramming is a hardware violation.",
    bridge:
      "Audit 1·3·7·21: stretch easy cards, shrink misses. Edge of forgetting.",
    tasks: [
      {
        id: "s6-watch",
        label: "Watch Neuroscience II / LTP",
        kind: "neuro",
        xp: 25,
      },
      {
        id: "s6-app",
        label: "Tune spacing to the edge of forgetting",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s7",
    week: 7,
    title: "The map room",
    watch: "Kanwisher Lecture 8 — Navigation I",
    story:
      "London taxi drivers grow rear hippocampi. Spatial memory is the brain's oldest filing scheme.",
    bridge: "Warehouse palace for CS50 memory week — walk it on shift.",
    tasks: [
      {
        id: "s7-watch",
        label: "Watch Navigation I",
        kind: "neuro",
        xp: 25,
      },
      {
        id: "s7-app",
        label: "Build and walk the warehouse palace",
        kind: "bridge",
        xp: 40,
      },
    ],
  },
  {
    id: "s8",
    week: 8,
    title: "The grid",
    watch: "Kanwisher Lecture 9 — Navigation II",
    story:
      "Grid cells fire in a hexagonal lattice — the brain maps space and, increasingly, abstract ideas the same way.",
    bridge:
      "Before every pset: 10-min territory sketch (boxes and data flow).",
    tasks: [
      {
        id: "s8-watch",
        label: "Watch Navigation II",
        kind: "neuro",
        xp: 25,
      },
      {
        id: "s8-app",
        label: "Territory sketches before every pset",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s9",
    week: 9,
    title: "The spotlight",
    watch: "MIT 9.00SC Attention lecture",
    story:
      "Half the viewers miss the gorilla. Nothing outside the spotlight gets encoded.",
    bridge: "Phone in another room. One tab. Protect the full 2h desk split.",
    tasks: [
      {
        id: "s9-watch",
        label: "Watch Attention lecture",
        kind: "neuro",
        xp: 25,
      },
      {
        id: "s9-app",
        label: "Enforce desk hygiene protocol",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s10",
    week: 10,
    title: "The trainer",
    watch: "MIT 9.00SC Learning lecture (conditioning)",
    story:
      "Variable reward is the engine of slot machines — hire that circuitry for the desk block.",
    bridge: "Fixed cue + visible streak + real Saturday reward.",
    tasks: [
      {
        id: "s10-watch",
        label: "Watch Learning / conditioning lecture",
        kind: "neuro",
        xp: 25,
      },
      {
        id: "s10-app",
        label: "Install cue / streak / reward habit loop",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s11",
    week: 11,
    title: "The alarm system",
    watch: "Sapolsky — Limbic System",
    story:
      "Short stress sharpens encoding; chronic stress shrinks hippocampal dendrites.",
    bridge:
      "Hard thing first in the CS 45. Cortisol-wall: after brutal shifts, retrieval-only.",
    tasks: [
      {
        id: "s11-watch",
        label: "Watch Limbic System lecture",
        kind: "neuro",
        xp: 25,
      },
      {
        id: "s11-app",
        label: "Hard-thing-first + cortisol-wall rules",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s12",
    week: 12,
    title: "Shift work",
    watch: "Healthy Sleep — circadian, sleep debt, shift work",
    story:
      "The night crew can only clock in when the chemical clock allows it.",
    bridge:
      "Fixed wake, morning light, no late caffeine, bedtime-recall as wind-down.",
    tasks: [
      {
        id: "s12-watch",
        label: "Read shift-work / circadian material",
        kind: "neuro",
        xp: 20,
      },
      {
        id: "s12-app",
        label: "Install sleep protection protocol",
        kind: "bridge",
        xp: 40,
      },
    ],
  },
  {
    id: "s13",
    week: 13,
    title: "The confidence con",
    watch: "Re-watch Memory I (familiarity vs recollection) + deck audit",
    story:
      "Fluent lectures feel like learning. They aren't. Nothing counts until produced cold.",
    bridge: "Confidence calibration 1–5 before every card. Track mismatches.",
    tasks: [
      {
        id: "s13-watch",
        label: "Re-watch + audit deck statistics",
        kind: "neuro",
        xp: 25,
      },
      {
        id: "s13-app",
        label: "Add confidence ratings to review ritual",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s14",
    week: 14,
    title: "The experiment",
    watch: "You are the study — blocked vs interleaved Saturday quizzes",
    story:
      "Interleaving feels worse and scores better. Desirable difficulty in your own data.",
    bridge: "Shuffled Saturdays forever + one oldie rep every week.",
    tasks: [
      {
        id: "s14-run",
        label: "Run blocked vs interleaved experiment",
        kind: "neuro",
        xp: 30,
      },
      {
        id: "s14-app",
        label: "Lock shuffled Saturdays + oldie reps",
        kind: "bridge",
        xp: 35,
      },
    ],
  },
  {
    id: "s15",
    week: 15,
    title: "Manual, part 1",
    watch: "Write My Brain: A User's Manual (sections 1–5)",
    story:
      "Writing is the final retrieval practice. An expert's daily behavior is derived from mechanisms they can explain.",
    bridge:
      "Draft retrieval, consolidation, two systems, LTP, spatial sections.",
    tasks: [
      {
        id: "s15-write",
        label: "Write Manual sections: retrieval → spatial",
        kind: "neuro",
        xp: 50,
      },
    ],
  },
  {
    id: "s16",
    week: 16,
    title: "Manual, part 2 + seal",
    watch: "Finish Manual (attention → interleaving) and commit to repo",
    story: "Capstone of the Librarian. Maintenance mode forever after.",
    bridge: "Complete manual committed next to the roadmap.",
    tasks: [
      {
        id: "s16-write",
        label: "Finish Manual remaining sections",
        kind: "neuro",
        xp: 50,
      },
      {
        id: "s16-commit",
        label: "Commit My Brain: A User's Manual to the repo",
        kind: "milestone",
        xp: 60,
      },
    ],
  },
];

export const EXIT_CHECKLIST: Task[] = [
  {
    id: "exit-repos",
    label: "CS50x final + 3 substantial repos + ml-from-scratch",
    kind: "exit",
    xp: 40,
  },
  {
    id: "exit-sql",
    label: "Write intermediate SQL cold, on paper",
    kind: "exit",
    xp: 40,
  },
  {
    id: "exit-ml",
    label:
      "Explain + implement lin/log reg, tiny net, train/test, bias/variance",
    kind: "exit",
    xp: 50,
  },
  {
    id: "exit-weekend",
    label: "Messy CSV → defensible model + write-up in a weekend",
    kind: "exit",
    xp: 40,
  },
  {
    id: "exit-story",
    label: "Resume, LinkedIn, GitHub tell one coherent story",
    kind: "exit",
    xp: 30,
  },
  {
    id: "exit-apply",
    label: "Applying at volume with a straight face and receipts",
    kind: "exit",
    xp: 40,
  },
];

export const LEVELS: Level[] = [
  { name: "Applicant", minXp: 0 },
  { name: "Scratcher", minXp: 100 },
  { name: "Pointer Survivor", minXp: 400 },
  { name: "Python Fluent", minXp: 900 },
  { name: "Forge Builder", minXp: 1400 },
  { name: "ML Apprentice", minXp: 2000 },
  { name: "From-Scratch Engineer", minXp: 2800 },
  { name: "Deep Learner", minXp: 3600 },
  { name: "Pipeline Shipper", minXp: 4400 },
  { name: "Job-Ready", minXp: 5200 },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-blank",
    title: "Blank Page",
    description: "Installed the blank-page ritual",
    requires: ["m1-w1-bridge"],
    xp: 25,
  },
  {
    id: "ach-desk-split",
    title: "Desk Split",
    description: "First full week of CS + calc + language blocks",
    requires: [
      "m1-w1-mon-calc",
      "m1-w1-mon-lang",
      "m1-w1-fri-calc",
      "m1-w1-fri-lang",
    ],
    xp: 40,
  },
  {
    id: "ach-spacing",
    title: "Night Crew",
    description: "1·3·7·21 and bedtime recall live",
    requires: ["m1-w3-bridge"],
    xp: 40,
  },
  {
    id: "ach-boss1",
    title: "Caesar Cold",
    description: "Rewrote caesar from a blank file",
    requires: ["m1-w3-sat"],
    xp: 50,
  },
  {
    id: "ach-speller",
    title: "Hash Table Hero",
    description: "Finished speller",
    requires: ["m2-speller"],
    xp: 60,
  },
  {
    id: "ach-forge",
    title: "Forge Lit",
    description: "Shipped the spaced-repetition trainer",
    requires: ["m4-forge-ship"],
    xp: 80,
  },
  {
    id: "ach-nomagic",
    title: "No Magic",
    description: "Linear and logistic regression from scratch",
    requires: ["m6-linreg", "m6-logreg"],
    xp: 70,
  },
  {
    id: "ach-sl",
    title: "Statistical Learning",
    description: "Hastie/Tibshirani secondary track completed",
    requires: ["m8-sl-close"],
    xp: 50,
  },
  {
    id: "ach-venture",
    title: "Capped Founder",
    description: "Opened 15.390x without eating the desk",
    requires: ["v6-enroll", "v6-mod1"],
    xp: 40,
  },
  {
    id: "ach-proj1",
    title: "Warehouse DNA",
    description: "End-to-end ML project shipped",
    requires: ["m8-readme"],
    xp: 90,
  },
  {
    id: "ach-manual",
    title: "User's Manual",
    description: "My Brain: A User's Manual committed",
    requires: ["s16-commit"],
    xp: 70,
  },
  {
    id: "ach-exit",
    title: "Exit Checklist Clear",
    description: "Every job-ready box checked",
    requires: EXIT_CHECKLIST.map((t) => t.id),
    xp: 150,
  },
];

const CS_KINDS: TaskKind[] = [
  "desk",
  "project",
  "milestone",
  "ritual",
  "bridge",
  "secondary",
];

export function isCsKind(kind: TaskKind) {
  return CS_KINDS.includes(kind);
}

export function allTasks(): Task[] {
  const tasks: Task[] = [];
  for (const m of MONTHS) {
    if (m.weeks) {
      for (const w of m.weeks) tasks.push(...w.tasks);
    }
    if (m.tasks) tasks.push(...m.tasks);
  }
  for (const s of SIDE_WEEKS) tasks.push(...s.tasks);
  for (const v of VENTURE_TRACK) tasks.push(...v.tasks);
  tasks.push(...EXIT_CHECKLIST);
  return tasks;
}

export function taskMap(): Map<string, Task> {
  return new Map(allTasks().map((t) => [t.id, t]));
}

export function totalXpAvailable(): number {
  return allTasks().reduce((s, t) => s + t.xp, 0);
}

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

export function levelForXp(xp: number): {
  current: Level;
  next: Level | null;
  progress: number;
} {
  let current: Level = LEVELS[0];
  let next: Level | null = LEVELS[1] ?? null;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] ?? null;
    }
  }
  const floor = current.minXp;
  const ceiling = next?.minXp ?? floor + 1;
  const progress = next ? (xp - floor) / (ceiling - floor) : 1;
  return { current, next, progress: clamp01(progress) };
}

export function monthTasks(month: MonthBlock): Task[] {
  if (month.weeks) return month.weeks.flatMap((w) => w.tasks);
  return month.tasks ?? [];
}

export function ventureTasks(): Task[] {
  return VENTURE_TRACK.flatMap((v) => v.tasks);
}

import { CONTRACT, RHYTHM } from "@/data/roadmap";
import { Badge } from "@/components/ui/badge";

export function ContractView() {
  return (
    <div className="space-y-8">
      <header className="max-w-2xl">
        <Badge variant="outline">Read before anything else</Badge>
        <h1 className="mt-3 font-display text-3xl font-medium tracking-tight">
          The Contract
        </h1>
        <p className="mt-2 text-fg-muted leading-relaxed">
          Desk is 45 CS / 45 calc / 30 languages. Neuro and 15.390x live only in
          the margins. Permanently.
        </p>
      </header>

      <ol className="grid gap-3 sm:grid-cols-2">
        {CONTRACT.map((c, i) => (
          <li key={c.id} className="surface rounded-[var(--radius-xl)] p-5">
            <p className="font-mono-stats text-xs text-fg-subtle">
              Rule {i + 1}
            </p>
            <h2 className="mt-1 font-display text-lg font-medium">{c.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">
              {c.body}
            </p>
          </li>
        ))}
      </ol>

      <section>
        <h2 className="font-display text-xl font-medium">Weekly rhythm</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {RHYTHM.map((r) => (
            <div
              key={r.id}
              className="surface-subtle rounded-[var(--radius-lg)] p-4"
            >
              <p className="text-sm font-medium">{r.label}</p>
              <p className="mt-1 text-sm text-fg-muted">{r.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="surface rounded-[var(--radius-xl)] p-5 sm:p-6">
        <h2 className="font-display text-xl font-medium">
          If you fall behind
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-fg-muted">
          <li>
            Diagnose honestly: one bad week (life) or three bad weeks (plan
            mismatch)?
          </li>
          <li>
            One bad week → use the slack. Never skip psets to catch the calendar.
          </li>
          <li>
            Three+ bad weeks → shrink daily commitment before it hits zero.
            Protect the streak — even a short CS slice beats zero.
          </li>
          <li>
            Side tracks auto-pause when CS is behind (Librarian and 15.390x).
            They have no deadline.
          </li>
          <li>
            Never borrow desk time for neuro or venture videos. That trade is
            forbidden.
          </li>
        </ol>
      </section>
    </div>
  );
}

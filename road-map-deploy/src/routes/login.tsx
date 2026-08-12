import { createFileRoute, Link } from "@tanstack/react-router";
import { GROK_PROVIDERS, authEnabled, signIn } from "@/lib/auth/client";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="app-bg grid min-h-dvh place-items-center px-4 pt-[var(--grok-banner-h,0px)]">
      <div className="surface w-full max-w-sm rounded-[var(--radius-xl)] p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.14em] text-fg-subtle">
          Builder · Librarian
        </p>
        <h1 className="mt-2 font-display text-2xl font-medium">Sign in</h1>
        <p className="mt-2 text-sm text-fg-muted">
          Optional — checklist progress already saves on this device.
        </p>
        <div className="mt-6 space-y-2">
          {authEnabled ? (
            GROK_PROVIDERS.map((p) => (
              <Button
                key={p.providerId}
                type="button"
                variant="secondary"
                className="w-full"
                onClick={() => signIn(p.providerId, { callbackURL: "/" })}
              >
                Continue with {p.label}
              </Button>
            ))
          ) : (
            <p className="text-sm text-fg-muted">Sign-in is disabled.</p>
          )}
        </div>
        <Link
          to="/"
          className="mt-6 block text-center text-sm text-fg-muted hover:text-fg"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}

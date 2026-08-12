import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { ExitView } from "@/components/exit-view";

export const Route = createFileRoute("/exit")({
  component: ExitPage,
});

function ExitPage() {
  return (
    <AppShell active="/exit">
      <ExitView />
    </AppShell>
  );
}

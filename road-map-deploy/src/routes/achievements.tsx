import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { AchievementsView } from "@/components/achievements-view";

export const Route = createFileRoute("/achievements")({
  component: AchievementsPage,
});

function AchievementsPage() {
  return (
    <AppShell active="/achievements">
      <AchievementsView />
    </AppShell>
  );
}

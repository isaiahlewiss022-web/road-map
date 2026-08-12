import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { VentureTrack } from "@/components/venture-track";

export const Route = createFileRoute("/venture")({
  component: VenturePage,
});

function VenturePage() {
  return (
    <AppShell active="/venture">
      <VentureTrack />
    </AppShell>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { LibrarianTrack } from "@/components/librarian-track";

export const Route = createFileRoute("/librarian")({
  component: LibrarianPage,
});

function LibrarianPage() {
  return (
    <AppShell active="/librarian">
      <LibrarianTrack />
    </AppShell>
  );
}

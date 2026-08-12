import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { AppShell } from "@/components/app-shell";
import { BuilderTrack } from "@/components/builder-track";

const searchSchema = z.object({
  month: z.coerce.number().min(1).max(12).optional(),
});

export const Route = createFileRoute("/builder")({
  validateSearch: searchSchema,
  component: BuilderPage,
});

function BuilderPage() {
  const { month } = Route.useSearch();
  return (
    <AppShell active="/builder">
      <BuilderTrack initialMonth={month} />
    </AppShell>
  );
}

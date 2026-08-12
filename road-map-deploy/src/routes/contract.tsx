import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { ContractView } from "@/components/contract-view";

export const Route = createFileRoute("/contract")({
  component: ContractPage,
});

function ContractPage() {
  return (
    <AppShell active="/contract">
      <ContractView />
    </AppShell>
  );
}

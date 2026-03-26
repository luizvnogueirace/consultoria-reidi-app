import { cn, statusColor } from "@/lib/utils";
import { DOCUMENT_STATUS_LABELS, type DocumentStatus } from "@/types";

interface StatusBadgeProps {
  status: DocumentStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase",
        statusColor(status),
        className,
      )}
    >
      {DOCUMENT_STATUS_LABELS[status]}
    </span>
  );
}

export function OverallStatusBadge({
  statuses,
}: {
  statuses: DocumentStatus[];
}) {
  let label: string;
  let color: string;

  if (statuses.some((s) => s === "rejeitado")) {
    label = "Rejeitado";
    color = "bg-status-rejeitado text-white";
  } else if (
    statuses.every((s) => s === "aprovado" || s === "nao_aplicavel")
  ) {
    label = "Aprovado";
    color = "bg-status-aprovado text-white";
  } else if (statuses.some((s) => s === "enviado")) {
    label = "Em Análise";
    color = "bg-status-enviado text-white";
  } else {
    label = "Pendente";
    color = "bg-status-pendente text-white";
  }

  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase",
        color,
      )}
    >
      {label}
    </span>
  );
}

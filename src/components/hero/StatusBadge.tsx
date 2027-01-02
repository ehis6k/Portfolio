export interface StatusBadgeProps {
  status: string;
  className?: string;
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <p
      className={`text-sm text-muted ${className || ""}`}
      aria-live="polite"
      role="status"
      aria-label={`Status: ${status}`}
    >
      {status}
    </p>
  );
}

import { cn } from "@/lib/utils";

type ChipProps = {
  label: string;
  showPlus?: boolean;
  className?: string;
};

export function Chip({ label, showPlus = true, className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-bg-secondary px-3 py-1 text-body-sm text-text-primary",
        className,
      )}
    >
      {label}
      {showPlus && (
        <span className="text-caption text-text-secondary" aria-hidden="true">
          +
        </span>
      )}
    </span>
  );
}

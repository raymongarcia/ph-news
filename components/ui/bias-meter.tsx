import { cn } from "@/lib/utils";

type BiasMeterProps = {
  leftPercentage: number;
  centerPercentage: number;
  rightPercentage: number;
  className?: string;
  size?: "sm" | "md";
  variant?: "bar" | "labeled";
};

type Segment = {
  key: "left" | "center" | "right";
  value: number;
  color: string;
  textColor: string;
  label: string;
};

export function BiasMeter({
  leftPercentage,
  centerPercentage,
  rightPercentage,
  className,
  size = "md",
  variant = "bar",
}: BiasMeterProps) {
  const segments: Segment[] = [
    {
      key: "left",
      value: leftPercentage,
      color: "bg-bias-left",
      textColor: "text-white",
      label: `L ${leftPercentage}%`,
    },
    {
      key: "center",
      value: centerPercentage,
      color: "bg-bias-center",
      textColor: "text-text-primary",
      label: `Center ${centerPercentage}%`,
    },
    {
      key: "right",
      value: rightPercentage,
      color: "bg-bias-right",
      textColor: "text-white",
      label: `Right ${rightPercentage}%`,
    },
  ].filter((segment) => segment.value > 0);

  if (variant === "labeled") {
    return (
      <div
        className={cn(
          "flex w-full overflow-hidden rounded-sm",
          size === "sm" ? "h-7" : "h-8",
          className,
        )}
        role="img"
        aria-label={`Political framing: ${leftPercentage}% left, ${centerPercentage}% center, ${rightPercentage}% right`}
      >
        {segments.map((segment) => (
          <div
            key={segment.key}
            className={cn(
              "flex min-w-0 items-center justify-center px-1",
              segment.color,
              segment.textColor,
            )}
            style={{ width: `${segment.value}%` }}
          >
            <span
              className={cn(
                "truncate text-[10px] font-medium leading-none",
                segment.value < 18 && "hidden sm:inline",
              )}
            >
              {segment.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex w-full overflow-hidden rounded-full",
        size === "sm" ? "h-1.5" : "h-2",
        className,
      )}
      role="img"
      aria-label={`Political framing: ${leftPercentage}% left, ${centerPercentage}% center, ${rightPercentage}% right`}
    >
      {segments.map((segment, index) => (
        <div
          key={segment.key}
          className={cn(segment.color, index === 0 && "rounded-l-full")}
          style={{ width: `${segment.value}%` }}
        />
      ))}
    </div>
  );
}

import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "light" | "dark";
  orientation?: "vertical" | "horizontal";
  className?: string;
};

export function Logo({
  variant = "light",
  orientation = "vertical",
  className,
}: LogoProps) {
  const isDark = variant === "dark";

  if (orientation === "horizontal") {
    return (
      <div className={cn("flex items-baseline gap-1 leading-none", className)}>
        <span
          className={cn(
            "text-xl font-bold tracking-tight",
            isDark ? "text-white" : "text-text-primary",
          )}
        >
          biasly
        </span>
        <span
          className={cn(
            "text-body-sm font-normal",
            isDark ? "text-white/70" : "text-text-secondary",
          )}
        >
          News
        </span>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col leading-none", className)}>
      <span
        className={cn(
          "text-xl font-bold tracking-tight",
          isDark ? "text-white" : "text-text-primary",
        )}
      >
        biasly
      </span>
      <span
        className={cn(
          "text-caption font-normal",
          isDark ? "text-white/70" : "text-text-secondary",
        )}
      >
        News
      </span>
    </div>
  );
}

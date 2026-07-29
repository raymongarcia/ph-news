import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "text";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-text-primary text-white hover:bg-text-primary/90 disabled:opacity-50",
  secondary:
    "border border-border bg-bg-primary text-text-primary hover:bg-surface disabled:opacity-50",
  text: "bg-transparent text-text-primary hover:text-bias-right hover:underline disabled:opacity-50",
};

export function Button({
  variant = "primary",
  className,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center rounded-md px-4 py-2 text-body-md font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary/20",
        "disabled:pointer-events-none",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}

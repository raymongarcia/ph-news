import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/", active: true },
  { label: "For You", href: "#", badge: true },
  { label: "Local", href: "#" },
  { label: "Blindspot", href: "#" },
];

function MenuIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 5h16" />
      <path d="M4 12h16" />
      <path d="M4 19h16" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg-primary">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md text-text-primary transition-colors hover:bg-surface"
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
          <Link href="/">
            <Logo orientation="horizontal" />
          </Link>
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "relative text-body-md transition-colors hover:text-text-primary",
                item.active
                  ? "font-semibold text-text-primary"
                  : "text-text-secondary",
              )}
            >
              {item.label}
              {item.badge && (
                <span className="absolute -right-2.5 top-0 h-2 w-2 rounded-full bg-bias-left" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button variant="primary" className="hidden px-4 sm:inline-flex">
            Subscribe
          </Button>
          <Button variant="secondary" className="px-4">
            Login
          </Button>
        </div>
      </Container>
    </header>
  );
}

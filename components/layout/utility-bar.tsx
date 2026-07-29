import Link from "next/link";
import { Container } from "@/components/layout/container";

function GlobeIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

export function UtilityBar() {
  return (
    <div className="border-b border-border bg-bg-primary">
      <Container className="flex h-9 items-center justify-between text-caption text-text-secondary">
        <Link href="#" className="hover:text-text-primary">
          Browser Extension
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <span>Theme:</span>
          <button type="button" className="font-medium text-text-primary">
            Light
          </button>
          <span>·</span>
          <button type="button" className="hover:text-text-primary">
            Dark
          </button>
          <span>·</span>
          <button type="button" className="hover:text-text-primary">
            Auto
          </button>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <span className="hidden sm:inline">Monday, June 1, 2026</span>
          <Link href="#" className="hidden hover:text-text-primary sm:inline">
            Set Location
          </Link>
          <Link
            href="#"
            className="inline-flex items-center gap-1 hover:text-text-primary"
          >
            <GlobeIcon />
            <span className="hidden sm:inline">International Edition</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}

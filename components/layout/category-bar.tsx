"use client";

import { useRef } from "react";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";

type CategoryBarProps = {
  topics: string[];
  className?: string;
};

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <path d="m15 18-6-6 6-6" />
      ) : (
        <path d="m9 18 6-6-6-6" />
      )}
    </svg>
  );
}

export function CategoryBar({ topics, className }: CategoryBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: direction === "left" ? -240 : 240,
      behavior: "smooth",
    });
  };

  return (
    <div
      className={cn(
        "border-b border-border bg-bg-primary py-3",
        className,
      )}
    >
      <div className="mx-auto flex max-w-[1280px] items-center gap-2 px-6">
        <button
          type="button"
          onClick={() => scroll("left")}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
          aria-label="Scroll categories left"
        >
          <ChevronIcon direction="left" />
        </button>

        <div
          ref={scrollRef}
          className="flex flex-1 gap-2 overflow-x-auto scrollbar-none"
        >
          {topics.map((topic) => (
            <Chip key={topic} label={topic} className="shrink-0" />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll("right")}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
          aria-label="Scroll categories right"
        >
          <ChevronIcon direction="right" />
        </button>
      </div>
    </div>
  );
}

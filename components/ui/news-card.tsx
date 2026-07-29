import Image from "next/image";
import { BiasMeter } from "@/components/ui/bias-meter";
import { cn } from "@/lib/utils";

type NewsCardProps = {
  category: string;
  location?: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  leftPercentage: number;
  centerPercentage: number;
  rightPercentage: number;
  timeAgo: string;
  readTime: string;
  className?: string;
};

function ClockIcon() {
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
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function BookmarkIcon() {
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
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function NewsCard({
  category,
  location,
  title,
  description,
  imageUrl,
  imageAlt,
  leftPercentage,
  centerPercentage,
  rightPercentage,
  timeAgo,
  readTime,
  className,
}: NewsCardProps) {
  const meta = location ? `${category} · ${location}` : category;

  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-lg border border-border bg-bg-primary p-4 shadow-sm sm:flex-row sm:items-start",
        className,
      )}
    >
      <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-md sm:h-28 sm:w-40">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 160px"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="text-caption text-text-secondary">{meta}</p>
        <h3 className="text-h3 text-text-primary">{title}</h3>
        <p className="text-body-sm text-text-secondary">{description}</p>

        <BiasMeter
          size="sm"
          leftPercentage={leftPercentage}
          centerPercentage={centerPercentage}
          rightPercentage={rightPercentage}
          className="mt-1 max-w-xs"
        />

        <div className="mt-1 flex items-center gap-4 text-caption text-text-secondary">
          <span className="inline-flex items-center gap-1">
            <ClockIcon />
            {timeAgo}
          </span>
          <span className="inline-flex items-center gap-1">
            <BookmarkIcon />
            {readTime}
          </span>
        </div>
      </div>
    </article>
  );
}

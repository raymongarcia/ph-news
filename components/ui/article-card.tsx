import Image from "next/image";
import Link from "next/link";
import { BiasMeter } from "@/components/ui/bias-meter";
import { cn } from "@/lib/utils";
import type { HomeArticle } from "@/lib/mock/home-articles";

type ArticleCardProps = {
  article: HomeArticle;
  className?: string;
};

function InfoIcon() {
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
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

export function ArticleCard({ article, className }: ArticleCardProps) {
  const meta = `${article.category} · ${article.location}`;

  return (
    <article
      className={cn(
        "group flex flex-col gap-3 rounded-lg bg-bg-primary p-3 shadow-sm transition-shadow hover:shadow-md",
        className,
      )}
    >
      <Link href="#" className="relative block overflow-hidden rounded-md">
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={article.imageUrl}
            alt={article.imageAlt}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-text-primary shadow-sm">
          <InfoIcon />
        </span>
      </Link>

      <div className="flex flex-col gap-2 px-1">
        <p className="text-meta-label text-text-secondary">{meta}</p>

        <Link href="#">
          <h3 className="text-h4 line-clamp-3 font-semibold leading-snug text-text-primary transition-colors group-hover:text-text-primary/80">
            {article.title}
          </h3>
        </Link>

        <BiasMeter
          variant="labeled"
          size="sm"
          leftPercentage={article.leftPercentage}
          centerPercentage={article.centerPercentage}
          rightPercentage={article.rightPercentage}
        />

        <p className="text-caption text-text-secondary">
          {article.sourceCount} sources
        </p>
      </div>
    </article>
  );
}

import { Container } from "@/components/layout/container";
import { ArticleCard } from "@/components/ui/article-card";
import type { HomeArticle } from "@/lib/mock/home-articles";

type TopNewsSectionProps = {
  articles: HomeArticle[];
};

export function TopNewsSection({ articles }: TopNewsSectionProps) {
  return (
    <section>
      <Container>
        <h1 className="mb-8 text-h1 text-text-primary">Top News</h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
    </section>
  );
}

import { CategoryBar } from "@/components/layout/category-bar";
import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import { UtilityBar } from "@/components/layout/utility-bar";
import { TopNewsSection } from "@/components/home/top-news-section";
import {
  categoryTopics,
  homeArticles,
} from "@/lib/mock/home-articles";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-bg-page">
      <UtilityBar />
      <SiteHeader />
      <CategoryBar topics={categoryTopics} />

      <main className="flex-1 py-10">
        <TopNewsSection articles={homeArticles} />
      </main>

      <Footer />
    </div>
  );
}

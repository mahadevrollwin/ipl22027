import type { Metadata } from "next";
import { ArticleSearchBar } from "@/components/ArticleSearchBar";
import { NewsCard } from "@/components/NewsCard";
import { Pagination } from "@/components/Pagination";
import { EmptyNote, PageHero, Wrap } from "@/components/ui";
import { filterArticles, parseSearchQuery } from "@/lib/articleSearch";
import { getArticles, getPage } from "@/lib/cms";
import { paginateItems, parsePageParam } from "@/lib/pagination";
import { buildPageMetadata, PAGE_SEO } from "@/lib/seo";

export const revalidate = 60;

export function generateMetadata(): Metadata {
  return buildPageMetadata(PAGE_SEO.news);
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const [{ page: pageParam, q }, page, articles] = await Promise.all([
    searchParams,
    getPage("news"),
    getArticles(),
  ]);

  const query = parseSearchQuery(q);
  const filtered = filterArticles(articles, query);
  const { items, currentPage, totalPages } = paginateItems(filtered, parsePageParam(pageParam));

  return (
    <>
      <PageHero kicker={page.kicker} title={page.title} lede={page.lede} />
      <section className="py-16">
        <Wrap>
          <ArticleSearchBar initialQuery={query} resultCount={filtered.length} />
          {filtered.length ? (
            <>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map((n) => (
                  <NewsCard key={n.id} article={n} />
                ))}
              </div>
              <Pagination
                basePath="/news"
                currentPage={currentPage}
                totalPages={totalPages}
                query={query}
              />
            </>
          ) : (
            <EmptyNote title={query ? "No matching articles" : "No news yet"}>
              {query
                ? "Try another keyword, or clear the search to browse the full newsroom."
                : "Publish a news story in Sanity to show it here."}
            </EmptyNote>
          )}
        </Wrap>
      </section>
    </>
  );
}

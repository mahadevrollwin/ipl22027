import type { Metadata } from "next";
import { ArticleSearchBar } from "@/components/ArticleSearchBar";
import { NewsCard } from "@/components/NewsCard";
import { Pagination } from "@/components/Pagination";
import { EmptyNote, PageHero, Wrap } from "@/components/ui";
import { filterArticles, parseSearchQuery } from "@/lib/articleSearch";
import { getBlogs, getPage } from "@/lib/cms";
import { paginateItems, parsePageParam } from "@/lib/pagination";
import { buildPageMetadata, PAGE_SEO } from "@/lib/seo";

export const revalidate = 60;

export function generateMetadata(): Metadata {
  return buildPageMetadata(PAGE_SEO.blogs);
}

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const [{ page: pageParam, q }, page, blogs] = await Promise.all([
    searchParams,
    getPage("blogs"),
    getBlogs(),
  ]);

  const query = parseSearchQuery(q);
  const filtered = filterArticles(blogs, query);
  const { items, currentPage, totalPages } = paginateItems(filtered, parsePageParam(pageParam));

  return (
    <>
      <PageHero kicker={page.kicker} title={page.title} lede={page.lede} />
      <section className="py-16">
        <Wrap>
          <ArticleSearchBar
            initialQuery={query}
            resultCount={filtered.length}
            placeholder="Search blogs by title, topic, or keyword…"
          />
          {filtered.length ? (
            <>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
              <Pagination
                basePath="/blogs"
                currentPage={currentPage}
                totalPages={totalPages}
                query={query}
              />
            </>
          ) : (
            <EmptyNote title={query ? "No matching blogs" : "No blogs yet"}>
              {query
                ? "Try another keyword, or clear the search to browse all blogs."
                : "Publish a document in Sanity with type Blog to show it here. News stories stay on the newsroom."}
            </EmptyNote>
          )}
        </Wrap>
      </section>
    </>
  );
}

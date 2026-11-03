import type { Article, ArticleBlock } from "@/lib/data";

export function parseSearchQuery(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return (raw ?? "").trim();
}

function blockText(block: ArticleBlock): string {
  if (block.type === "ul") return block.items.join(" ");
  if (block.type === "table") {
    return [block.caption, ...block.headers, ...block.rows.flat()].filter(Boolean).join(" ");
  }
  return block.text;
}

function articleSearchText(article: Article): string {
  return [
    article.title,
    article.excerpt,
    article.tag,
    article.kind,
    article.date,
    ...(article.body ?? []),
    ...(article.blocks?.map(blockText) ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

/** Match articles when every whitespace-separated term appears in title, excerpt, tag, or body. */
export function filterArticles(articles: Article[], query: string): Article[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return articles;

  const terms = normalized.split(/\s+/).filter(Boolean);
  return articles.filter((article) => {
    const haystack = articleSearchText(article);
    return terms.every((term) => haystack.includes(term));
  });
}

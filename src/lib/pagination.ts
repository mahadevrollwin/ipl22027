export const LISTING_PAGE_SIZE = 12;

export function parsePageParam(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = Number.parseInt(raw || "1", 10);
  if (!Number.isFinite(page) || page < 1) return 1;
  return page;
}

export function paginateItems<T>(items: T[], page: number, pageSize = LISTING_PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    currentPage,
    totalPages,
    totalItems: items.length,
    pageSize,
  };
}

export function listingHref(basePath: string, page: number, query?: string): string {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  const trimmed = query?.trim();
  if (trimmed) params.set("q", trimmed);
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export type PageSlot = number | "gap-start" | "gap-end";

/** The current page plus both ends of the range, e.g. 1 2 3 … 8 9 or 1 … 5 … 8 9. */
export function compactPages(currentPage: number, totalPages: number): PageSlot[] {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, index) => index + 1);
  const last = totalPages;
  if (currentPage <= 3) return [1, 2, 3, "gap-end", last - 1, last];
  if (currentPage >= last - 2) return [1, 2, "gap-start", last - 2, last - 1, last];
  if (currentPage === last - 3) return [1, "gap-start", last - 3, last - 2, last - 1, last];
  return [1, "gap-start", currentPage, "gap-end", last - 1, last];
}

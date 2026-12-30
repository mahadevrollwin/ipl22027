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

/** At most five slots: first page, last page, and the pages around the current one. */
export function compactPages(currentPage: number, totalPages: number): PageSlot[] {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, index) => index + 1);
  if (currentPage <= 3) return [1, 2, 3, "gap-end", totalPages];
  if (currentPage >= totalPages - 2) {
    return [1, "gap-start", totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, "gap-start", currentPage, "gap-end", totalPages];
}

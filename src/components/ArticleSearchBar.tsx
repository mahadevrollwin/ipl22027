"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";

type ArticleSearchBarProps = {
  initialQuery?: string;
  resultCount?: number;
  placeholder?: string;
};

export function ArticleSearchBar({
  initialQuery = "",
  resultCount,
  placeholder = "Search articles by title, topic, or keyword…",
}: ArticleSearchBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [hasText, setHasText] = useState(Boolean(initialQuery));
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    if (document.activeElement === input) return;
    if (input.value !== initialQuery) input.value = initialQuery;
    setHasText(Boolean(initialQuery));
  }, [initialQuery]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  function navigate(nextQuery: string) {
    const params = new URLSearchParams();
    const trimmed = nextQuery.trim();
    if (trimmed) params.set("q", trimmed);
    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    });
  }

  function scheduleNavigate() {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const next = inputRef.current?.value ?? "";
      if (next.trim() === initialQuery.trim()) return;
      navigate(next);
    }, 300);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    navigate(inputRef.current?.value ?? "");
  }

  function handleClear() {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (inputRef.current) inputRef.current.value = "";
    setHasText(false);
    navigate("");
  }

  const showingResults = Boolean(initialQuery.trim());

  return (
    <div className="mb-8">
      <form
        role="search"
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
        aria-busy={isPending}
      >
        <label className="sr-only" htmlFor="article-search">
          Search articles
        </label>
        <div className="relative min-w-0 flex-1">
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-faint"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <input
            ref={inputRef}
            id="article-search"
            type="search"
            name="q"
            defaultValue={initialQuery}
            onChange={(event) => {
              setHasText(Boolean(event.target.value));
              scheduleNavigate();
            }}
            placeholder={placeholder}
            autoComplete="off"
            className="w-full rounded-2xl border border-line bg-white py-3 pr-11 pl-11 text-[15px] font-medium text-navy shadow-sm outline-none transition placeholder:text-faint focus:border-ipl/40 focus:ring-2 focus:ring-ipl/15"
          />
          {hasText ? (
            <button
              type="button"
              onClick={handleClear}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full px-2 py-1 text-xs font-bold tracking-wide text-muted uppercase transition hover:bg-bg-3 hover:text-navy"
              aria-label="Clear search"
            >
              Clear
            </button>
          ) : null}
        </div>
        <button
          type="submit"
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-2xl bg-ipl px-5 text-sm font-bold text-white transition hover:bg-navy"
        >
          Search
        </button>
      </form>
      {showingResults ? (
        <p className="mt-3 text-sm text-muted" aria-live="polite">
          {resultCount === 0
            ? `No articles match “${initialQuery.trim()}”.`
            : `${resultCount} article${resultCount === 1 ? "" : "s"} match “${initialQuery.trim()}”.`}
        </p>
      ) : null}
    </div>
  );
}

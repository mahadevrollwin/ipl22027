import Link from "next/link";
import { compactPages, listingHref } from "@/lib/pagination";

const stepClass =
  "inline-flex size-9 items-center justify-center gap-1.5 rounded-full border border-line text-sm font-semibold sm:w-auto sm:px-4";

function StepLink({ direction, href }: { direction: "previous" | "next"; href: string | null }) {
  const label = direction === "previous" ? "Previous" : "Next";
  const content = (
    <>
      {direction === "previous" && <span aria-hidden="true">←</span>}
      <span className="sr-only sm:not-sr-only">{label}</span>
      {direction === "next" && <span aria-hidden="true">→</span>}
    </>
  );

  if (!href) {
    return (
      <span aria-disabled="true" className={`${stepClass} bg-white/60 text-faint`}>
        {content}
      </span>
    );
  }

  return (
    <Link href={href} className={`${stepClass} bg-white text-navy transition hover:border-ipl/30`}>
      {content}
    </Link>
  );
}

export function Pagination({
  basePath,
  currentPage,
  totalPages,
  query,
}: {
  basePath: string;
  currentPage: number;
  totalPages: number;
  query?: string;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex items-center justify-center gap-0.5 sm:gap-2"
    >
      <StepLink
        direction="previous"
        href={currentPage > 1 ? listingHref(basePath, currentPage - 1, query) : null}
      />

      {compactPages(currentPage, totalPages).map((slot) => {
        if (typeof slot !== "number") {
          return (
            <span
              key={slot}
              aria-hidden="true"
              className="inline-flex h-9 w-4 items-center justify-center text-sm font-bold text-faint sm:w-6"
            >
              …
            </span>
          );
        }
        const active = slot === currentPage;
        return (
          <Link
            key={slot}
            href={listingHref(basePath, slot, query)}
            aria-label={`Page ${slot}`}
            aria-current={active ? "page" : undefined}
            className={`inline-flex size-9 items-center justify-center rounded-full border text-sm font-bold transition ${
              active
                ? "border-ipl bg-ipl text-white"
                : "border-line bg-white text-navy hover:border-ipl/30"
            }`}
          >
            {slot}
          </Link>
        );
      })}

      <StepLink
        direction="next"
        href={currentPage < totalPages ? listingHref(basePath, currentPage + 1, query) : null}
      />
    </nav>
  );
}

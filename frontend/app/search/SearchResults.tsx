"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CalendarIcon, MapPinIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchBar from "@/components/SearchBar";
import PlanCard from "@/components/home/PlanCard";
import { toPlanItem } from "@/components/home/toPlanItem";
import { useSearchProducts } from "@/hooks/useSearchProducts";

const TYPE_LABEL = { state: "State", city: "City", spot: "Tourist spot" } as const;

function formatMonth(when: string) {
  const [y, m] = when.split("-").map(Number);
  if (!y || !m) return when;
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatDay(d: string) {
  return new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function ResultsSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading trips">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl border bg-white">
          <div className="aspect-[4/3] bg-neutral-200" />
          <div className="space-y-3 p-4">
            <div className="h-5 w-3/4 rounded bg-neutral-200" />
            <div className="h-4 w-1/2 rounded bg-neutral-200" />
            <div className="h-5 w-1/3 rounded bg-neutral-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SearchResults() {
  const router = useRouter();
  const sp = useSearchParams();

  const locationId = sp.get("locationId") ?? undefined;
  const when = sp.get("when") ?? undefined;
  const from = sp.get("from") ?? undefined;
  const to = sp.get("to") ?? undefined;
  const page = Math.max(1, parseInt(sp.get("page") ?? "1", 10) || 1);

  const { products, meta, filters, loading, fetching, error, notFound, invalid, reload } = useSearchProducts({
    locationId,
    when,
    from,
    to,
    page,
  });

  const goToPage = (next: number) => {
    const params = new URLSearchParams(sp.toString());
    if (next > 1) params.set("page", String(next));
    else params.delete("page");
    router.push(`/search?${params.toString()}`);
  };

  const location = filters?.location ?? null;
  const hasFilters = Boolean(locationId || when || from || to);

  return (
    <main className="mx-auto w-[min(1240px,100%-32px)] pt-24 pb-10 sm:w-[min(1240px,100%-48px)]">
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#10302a] sm:text-4xl">
        {location ? `Trips in ${location.name}` : "Find your trip"}
      </h1>

      {/* Modify filters and search again. Remounts when the URL changes so it always mirrors it. */}
      <div className="mt-6">
        <SearchBar
          key={`${locationId ?? ""}|${when ?? ""}|${location?.id ?? "-"}`}
          className="w-full max-w-[960px] shadow-lg"
          initialLocation={location}
          initialWhen={when ?? ""}
        />
      </div>

      {/* Active filters */}
      <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
        {location && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10302a]/10 px-3 py-1.5 font-medium text-[#10302a]">
            <MapPinIcon className="size-4" aria-hidden="true" />
            {location.name}
            <span className="font-normal text-[#10302a]/70">
              · {TYPE_LABEL[location.type]}
              {location.parent ? `, ${location.parent}` : ""}
            </span>
          </span>
        )}
        {when && !from && !to && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10302a]/10 px-3 py-1.5 font-medium text-[#10302a]">
            <CalendarIcon className="size-4" aria-hidden="true" />
            {formatMonth(when)}
          </span>
        )}
        {filters?.from || filters?.to ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10302a]/10 px-3 py-1.5 font-medium text-[#10302a]">
            <CalendarIcon className="size-4" aria-hidden="true" />
            {filters.from ? formatDay(filters.from) : "Any"} – {filters.to ? formatDay(filters.to) : "Any"}
          </span>
        ) : null}
        {hasFilters && (
          <Link href="/search" className="ml-1 font-medium text-[#1f5a4a] underline-offset-4 hover:underline">
            Clear all
          </Link>
        )}
        {meta && !error && (
          <span className="ml-auto text-neutral-500" aria-live="polite">
            {meta.total} {meta.total === 1 ? "trip" : "trips"}
          </span>
        )}
      </div>

      <div className={`mt-6 transition-opacity ${fetching && !loading ? "opacity-60" : ""}`}>
        {loading ? (
          <ResultsSkeleton />
        ) : error ? (
          <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="font-semibold text-red-800">
              {notFound
                ? "We couldn't find that destination."
                : invalid
                  ? "Those search dates aren't valid."
                  : "Something went wrong while loading trips."}
            </p>
            <p className="mt-1 text-sm text-red-700">{error}</p>
            <div className="mt-4 flex justify-center gap-3">
              {notFound || invalid ? (
                <Button render={<Link href="/search" />} nativeButton={false} variant="outline">
                  Clear filters
                </Button>
              ) : (
                <Button variant="outline" onClick={reload}>
                  Try again
                </Button>
              )}
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed p-10 text-center">
            <p className="text-lg font-semibold text-[#10302a]">No trips match your search</p>
            <p className="mt-1 text-sm text-neutral-600">
              Try another month, pick a wider destination such as the state, or clear the filters.
            </p>
            {hasFilters && (
              <Button
                render={<Link href="/search" />}
                nativeButton={false}
                className="mt-5 bg-[#10302a] text-white hover:bg-[#1f5a4a]"
              >
                Show all trips
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <PlanCard key={p.id} item={toPlanItem(p)} unit="Days" tone="light" />
            ))}
          </div>
        )}
      </div>

      {meta && meta.totalPages > 1 && !error && (
        <nav className="mt-10 flex items-center justify-center gap-4" aria-label="Pagination">
          <Button variant="outline" disabled={meta.page <= 1 || fetching} onClick={() => goToPage(meta.page - 1)}>
            Previous
          </Button>
          <span className="text-sm text-neutral-600">
            Page {meta.page} of {meta.totalPages}
          </span>
          <Button variant="outline" disabled={meta.page >= meta.totalPages || fetching} onClick={() => goToPage(meta.page + 1)}>
            Next
          </Button>
        </nav>
      )}
    </main>
  );
}
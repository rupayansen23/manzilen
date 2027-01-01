// components/home/CardSection.tsx
"use client";

import PlanCard from "./PlanCard";
import type { PlanCardItem } from "./PlanCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useQuickGetaways } from "@/hooks/useProducts";
import type { ProductListItem } from "@/types/product";

type CardSectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  items?: PlanCardItem[];
  /**
   * "quick-getaways" = only products with isQuickGetaway = true
   * omit             = use the static `items` prop (e.g. homestays)
   */
  source?: "quick-getaways";
  variant?: "dark" | "light";
  unit?: string;
};

const PLACEHOLDER = "https://picsum.photos/seed/manzilein-plan/600/450";

/* ---- Maps a backend product to what PlanCard needs ---- */
function toPlanItem(p: ProductListItem): PlanCardItem {
  // Hero image first (this is what shows on the front of the card),
  // then the gallery photos, with duplicates removed
  const images = Array.from(
    new Set([p.heroImage, ...(p.images ?? [])].filter(
      (u): u is string => typeof u === "string" && u.length > 0
    ))
  );

  const hasOffer = p.offerPrice != null && p.offerPrice < p.packagePrice;

  return {
    id: String(p.id),
    productId: String(p.id),
    days: Number(p.durationDays ?? 0),
    price: hasOffer ? Number(p.offerPrice) : Number(p.packagePrice ?? 0),
    original: hasOffer ? Number(p.packagePrice) : undefined,
    title: p.title ?? "Untitled plan",
    subtitle: p.subtitle ?? null,
    images: images.length ? images : [PLACEHOLDER],
    cta: "View details",
    href: `/book/${p.id}`,
  };
}

export default function CardSection(props: CardSectionProps) {
  // Hooks can't be conditional, so the API-backed version is its own component
  return props.source ? <QuickGetawaysSection {...props} /> : <CardShell {...props} />;
}

function QuickGetawaysSection(props: CardSectionProps) {
  const { products, loading, error, reload } = useQuickGetaways();
  const dark = (props.variant ?? "dark") === "dark";
  console.log(products);
  // Nothing flagged as a quick getaway yet: hide the whole section
  if (!loading && !error && products.length === 0) return null;

  return (
    <CardShell {...props} items={products.map(toPlanItem)}>
      {loading && (
        <div className="flex gap-5 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-[320px] w-64 shrink-0 animate-pulse rounded-3xl sm:w-72",
                dark ? "bg-white/10" : "bg-neutral-200"
              )}
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className={dark ? "text-white" : "text-[#10302a]"}>
          <p className="opacity-70">{error}</p>
          <Button
            onClick={reload}
            className="mt-4 rounded-full bg-[#f5b82e] px-6 font-semibold text-[#10302a] hover:bg-[#ffc94d]"
          >
            Try again
          </Button>
        </div>
      )}
    </CardShell>
  );
}

function CardShell({
  id,
  title,
  subtitle,
  items = [],
  variant = "dark",
  unit = "Days",
  children,
}: CardSectionProps & { children?: React.ReactNode }) {
  const dark = variant === "dark";

  return (
    <section id={id} className={cn("pb-20", dark ? "bg-[#10302a] pt-32" : "bg-[#f5f7f4] pt-20")}>
      <div className="mx-auto w-[min(1240px,100%-32px)] sm:w-[min(1240px,100%-48px)]">
        <div className="mb-8">
          <h2
            className={cn(
              "font-display text-3xl font-extrabold tracking-tight sm:text-4xl",
              dark ? "text-white" : "text-[#10302a]"
            )}
          >
            {title}
          </h2>
          {subtitle && (
            <p className={cn("mt-2 max-w-xl", dark ? "text-white/70" : "text-neutral-600")}>{subtitle}</p>
          )}
        </div>

        {children ?? null}

        {items.length > 0 && (
          <div
            role="list"
            className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:px-0"
          >
            {items.map((item) => (
              <div role="listitem" key={item.id} className="w-64 shrink-0 snap-start sm:w-72">
                <PlanCard item={item} unit={unit} tone={variant} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
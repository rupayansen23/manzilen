import type { PlanCardItem } from "./PlanCard";
import type { ProductCardFields } from "@/types/product";

const PLACEHOLDER = "https://picsum.photos/seed/manzilein-plan/600/450";

// Maps a backend product to what PlanCard needs (same logic CardSection uses on the home page)
export function toPlanItem(p: ProductCardFields): PlanCardItem {
    const images = Array.from(
        new Set([p.heroImage, ...(p.images ?? [])].filter((u): u is string => typeof u === "string" && u.length > 0))
    );
    const hasOffer = p.offerPrice != null && Number(p.offerPrice) < Number(p.packagePrice);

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
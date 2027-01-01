"use client";
import PlanCard from "@/components/home/PlanCard";
import type { PlanCardItem } from "@/components/home/PlanCard";
import { useProducts } from "@/hooks/useProducts";
import type { ProductListItem } from "@/types/product";

const PLACEHOLDER = "https://picsum.photos/seed/manzilein-plan/600/450";

// Same mapping CardSection uses on the home page, so cards look and link identically
function toPlanItem(p: ProductListItem): PlanCardItem {
    const images = Array.from(
        new Set([p.heroImage, ...(p.images ?? [])].filter((u): u is string => typeof u === "string" && u.length > 0))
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

// Grey block with a light band sweeping across it
function Shimmer({ className = "" }: { className?: string }) {
    return (
        <div className={`relative overflow-hidden bg-neutral-200 ${className}`}>
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.4s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        </div>
    );
}

function CardSkeleton() {
    return (
        <li className="overflow-hidden rounded-3xl bg-white shadow-lg shadow-black/10" aria-hidden="true">
            <Shimmer className="h-48" />
            <div className="flex flex-col gap-3 p-4">
                <Shimmer className="h-4 w-4/5 rounded-md" />
                <Shimmer className="h-3 w-3/5 rounded-md" />
                <Shimmer className="mt-4 h-6 w-2/5 rounded-md" />
            </div>
        </li>
    );
}

export default function LocationsPage() {
    const { products, loading, error, reload } = useProducts();

    return (
        <main className="min-h-screen bg-[#f5f7f4] pb-20 pt-28">
            {/* Keyframes for the shimmer sweep */}
            <style>{`@keyframes shimmer { 100% { transform: translateX(100%); } }`}</style>

            <div className="mx-auto w-[min(1240px,100%-32px)] sm:w-[min(1240px,100%-48px)]">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#10302a] sm:text-4xl">All trips</h1>
                {loading ? (
                    <Shimmer className="mt-3 h-4 w-32 rounded-md" />
                ) : (
                    !error && <p className="mt-2 text-neutral-600">{products.length} trips available</p>
                )}

                {error && (
                    <div className="mt-10 text-neutral-600">
                        <p>{error}</p>
                        <button onClick={reload} className="mt-2 cursor-pointer font-semibold underline">
                            Try again
                        </button>
                    </div>
                )}

                {!loading && !error && products.length === 0 && <p className="mt-10 text-neutral-500">No trips yet.</p>}

                <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-busy={loading}>
                    {loading && Array.from({ length: 8 }, (_, i) => <CardSkeleton key={i} />)}

                    {products.map((p) => (
                        <li key={p.id}>
                            <PlanCard item={toPlanItem(p)} tone="light" />
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}
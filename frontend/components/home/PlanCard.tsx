"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowUpRightIcon, HeartIcon, PhoneCallIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, inr } from "@/lib/utils";
import { BOOKING_PHONE } from "@/lib/contact";
import type { PlanItem } from "@/data/data";
import { useAppSelector } from "@/app/lib/redux/hooks";
import { useWishlist } from "@/hooks/useWishlist";

// Works for the static data.ts items (homestays) AND for admin products.
export type PlanCardItem = Omit<PlanItem, "original" | "cta" | "href"> & {
  original?: number;
  cta?: string;
  href?: string;
  subtitle?: string | null;
  productId?: string;
};

type PlanCardProps = {
  item: PlanCardItem;
  unit?: string;
  tone?: "dark" | "light";
};

export default function PlanCard({ item, unit = "Days" }: PlanCardProps) {
  const [idx, setIdx] = useState(0);
  const [likedStaticItem, setLikedStaticItem] = useState(false);
  const router = useRouter();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const { productIds, toggleWishlist, isMutating } = useWishlist();
  const liked = item.productId ? productIds.has(item.productId) : likedStaticItem;
  const hasDiscount = !!item.original && item.original > item.price;
  const off = hasDiscount ? Math.round((1 - item.price / item.original!) * 100) : 0;

  return (
    <Card className="group relative h-full gap-0 overflow-hidden rounded-3xl border-0 bg-white py-0 text-[#14201c] shadow-lg shadow-black/10 transition-shadow motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-neutral-200">
        <Image
          src={item.images[idx]}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 70vw, 288px"
          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />

        <Badge className="absolute left-3 top-3 rounded-full border-0 bg-white/90 px-3 py-1 text-xs font-semibold text-[#10302a] hover:bg-white/90">
          {item.days} {unit}
        </Badge>

        <Button
          variant="ghost"
          size="icon"
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={liked}
          disabled={Boolean(item.productId && isMutating)}
          onClick={() => {
            if (item.productId) {
              if (!isAuthenticated) {
                router.push("/sign-in");
                return;
              }
              toggleWishlist(item.productId, liked);
              return;
            }
            setLikedStaticItem((value) => !value);
          }}
          className={cn(
            "absolute right-3 top-3 z-10 size-9 rounded-full bg-black/30 text-white backdrop-blur hover:bg-black/50 hover:text-white disabled:opacity-70",
            liked && "bg-white text-rose-500 hover:bg-white hover:text-rose-500"
          )}
        >
          <HeartIcon className={cn("size-4", liked && "fill-current")} />
        </Button>

        {item.images.length > 1 && (
          <div
            className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5"
            role="tablist"
            aria-label="Photos"
          >
            {item.images.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === idx}
                aria-label={`Photo ${i + 1}`}
                onClick={() => setIdx(i)}
                className={cn("h-1.5 rounded-full transition-all", i === idx ? "w-5 bg-white" : "w-1.5 bg-white/60")}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-1 px-4 pb-3.5 pt-3.5">
        <h3 className="line-clamp-2 text-[15px] font-bold leading-snug">
          <Link
            href={`/book/${item.id}`}
            className="after:absolute after:inset-0 after:content-[''] hover:underline"
          >
            {item.title}
          </Link>
        </h3>

        {item.subtitle && (
          <p className="line-clamp-1 text-xs text-neutral-500">{item.subtitle}</p>
        )}

        {/* Price + CTA on one row */}
        <div className="mt-auto flex items-end justify-between gap-2 border-t border-neutral-100 pt-3">
          <p className="flex flex-col leading-tight">
            {hasDiscount ? (
              <s className="text-xs text-neutral-400">{inr(item.original!)}</s>
            ) : (
              <span className="text-xs text-neutral-500">From</span>
            )}
            <span className="flex items-center gap-2">
              <strong className="text-lg font-extrabold text-[#10302a]">{inr(item.price)}</strong>
              {off > 0 && (
                <span className="rounded-md bg-[#e4572e]/10 px-1.5 py-0.5 text-[11px] font-bold text-[#e4572e]">
                  {off}% off
                </span>
              )}
            </span>
          </p>

          {item.href && item.cta && (
            <Link
              href={item.href}
              className="relative z-10 inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#1f5a4a] hover:underline"
            >
              {item.cta}
              <ArrowUpRightIcon className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <a
          href={`tel:${BOOKING_PHONE}`}
          aria-label={`Call to book ${item.title}`}
          className="relative z-10 mt-2 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border border-[#1f5a4a]/25 text-sm font-semibold text-[#1f5a4a] transition-colors hover:bg-[#1f5a4a]/5"
        >
          <PhoneCallIcon className="size-4" aria-hidden="true" />
          Call to book
        </a>
      </div>
    </Card>
  );
}
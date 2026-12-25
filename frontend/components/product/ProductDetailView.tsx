// components/product/ProductDetailView.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
    Bus,
    CalendarDays,
    CheckCircle2,
    Clock,
    PhoneCall,
    ReceiptText,
    UtensilsCrossed,
    Users,
    Wallet,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, inr } from "@/lib/utils";
import { BOOKING_PHONE } from "@/lib/contact";
import { useProduct } from "@/hooks/useProduct";
import type { InclusionCategory, ProductDetail } from "@/types/product";

const inclusionIcons: Record<InclusionCategory, typeof Bus> = {
    FOOD: UtensilsCrossed,
    TRANSPORT: Bus,
    TAX: ReceiptText,
    FEES: Wallet,
    OTHER: CheckCircle2,
};

const dateFmt = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
});
const fmt = (iso: string) => dateFmt.format(new Date(iso));

export default function ProductDetailView({ id }: { id: string }) {
    const { product, loading, notFound, error, reload } = useProduct(id);

    if (loading) return <DetailSkeleton />;

    if (notFound || (!product && !error)) {
        return (
            <Message
                title="Trip not found"
                text="This trip doesn't exist or was removed."
                action={<Link href="/" className="font-semibold text-[#1f5a4a] hover:underline">Back to home</Link>}
            />
        );
    }

    if (error || !product) {
        return (
            <Message
                title="Something went wrong"
                text={error ?? "Failed to load this trip."}
                action={<Button onClick={reload}>Try again</Button>}
            />
        );
    }

    return <Detail product={product} />;
}

function Detail({ product }: { product: ProductDetail }) {
    const images = product.images.length ? product.images : [product.heroImage];
    const [idx, setIdx] = useState(0);
    const [selected, setSelected] = useState<string | null>(
        product.departures.find((d) => d.availableSeats > 0)?.id ?? null
    );

    const selectedDeparture = product.departures.find((d) => d.id === selected);

    return (
        <main className="bg-[#f6f4ee] pb-16 pt-6 text-[#14201c]">
            <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
                <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
                    {/* LEFT */}
                    <div className="min-w-0 space-y-8">
                        {/* Gallery */}
                        <section>
                            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-neutral-200">
                                <Image
                                    src={images[idx]}
                                    alt={product.title}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 800px"
                                    className="object-cover"
                                />
                                <Badge className="absolute left-4 top-4 rounded-full border-0 bg-white/90 px-3 py-1 text-xs font-semibold text-[#10302a] hover:bg-white/90">
                                    {product.durationDays} Days
                                </Badge>
                            </div>

                            {images.length > 1 && (
                                <div className="mt-3 grid grid-cols-4 gap-3">
                                    {images.map((src, i) => (
                                        <button
                                            key={src}
                                            onClick={() => setIdx(i)}
                                            aria-label={`Photo ${i + 1}`}
                                            aria-pressed={i === idx}
                                            className={cn(
                                                "relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition",
                                                i === idx ? "border-[#f5b82e]" : "border-transparent opacity-70 hover:opacity-100"
                                            )}
                                        >
                                            <Image src={src} alt="" fill sizes="200px" className="object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </section>

                        {/* Title + description */}
                        <section>
                            <h1 className="text-3xl font-extrabold text-[#10302a] md:text-4xl">{product.title}</h1>
                            {product.subtitle && <p className="mt-1 text-neutral-500">{product.subtitle}</p>}
                            <p className="mt-4 whitespace-pre-line leading-relaxed text-neutral-700">
                                {product.description}
                            </p>
                        </section>

                        {/* Itinerary */}
                        {product.itineraryDays.length > 0 && (
                            <section>
                                <h2 className="mb-4 text-xl font-bold text-[#10302a]">Itinerary</h2>
                                <ol className="space-y-4">
                                    {product.itineraryDays.map((day) => (
                                        <li key={day.id} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
                                            <div className="flex size-11 shrink-0 flex-col items-center justify-center rounded-full bg-[#10302a] text-[#f5b82e]">
                                                <span className="text-[9px] font-semibold uppercase leading-none">Day</span>
                                                <span className="text-base font-extrabold leading-none">{day.dayNumber}</span>
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm leading-relaxed text-neutral-700">{day.description}</p>
                                                {day.image && (
                                                    <div className="relative mt-3 aspect-[16/7] overflow-hidden rounded-xl bg-neutral-200">
                                                        <Image
                                                            src={day.image}
                                                            alt={`Day ${day.dayNumber}`}
                                                            fill
                                                            sizes="(max-width: 1024px) 100vw, 700px"
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </section>
                        )}

                        {/* Inclusions */}
                        {product.inclusions.length > 0 && (
                            <section>
                                <h2 className="mb-4 text-xl font-bold text-[#10302a]">What&apos;s included</h2>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    {product.inclusions.map((inc) => {
                                        const Icon = inclusionIcons[inc.category] ?? CheckCircle2;
                                        return (
                                            <div key={inc.id} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm">
                                                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1f5a4a]/10 text-[#1f5a4a]">
                                                    <Icon className="size-5" aria-hidden="true" />
                                                </span>
                                                <div>
                                                    <h3 className="text-sm font-bold">{inc.title}</h3>
                                                    <p className="text-xs text-neutral-500">{inc.description}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* RIGHT: booking card */}
                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <div className="rounded-3xl bg-white p-5 shadow-lg shadow-black/5">
                            <p className="text-xs text-neutral-500">Starting from</p>
                            <p className="text-3xl font-extrabold text-[#10302a]">{inr(product.packagePrice)}</p>
                            <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                                <Clock className="size-4" aria-hidden="true" /> {product.durationDays} days
                            </p>

                            <h3 className="mb-2 mt-5 flex items-center gap-1.5 text-sm font-bold">
                                <CalendarDays className="size-4" aria-hidden="true" /> Choose a departure
                            </h3>

                            {product.departures.length === 0 ? (
                                <p className="text-sm text-neutral-500">No departures scheduled yet.</p>
                            ) : (
                                <ul className="space-y-2">
                                    {product.departures.map((d) => {
                                        const soldOut = d.availableSeats <= 0;
                                        const active = d.id === selected;
                                        return (
                                            <li key={d.id}>
                                                <button
                                                    disabled={soldOut}
                                                    onClick={() => setSelected(d.id)}
                                                    aria-pressed={active}
                                                    className={cn(
                                                        "w-full rounded-xl border-2 px-3 py-2 text-left transition",
                                                        active ? "border-[#f5b82e] bg-[#f5b82e]/10" : "border-neutral-200 hover:border-neutral-300",
                                                        soldOut && "cursor-not-allowed opacity-50"
                                                    )}
                                                >
                                                    <span className="block text-sm font-semibold">
                                                        {fmt(d.startDate)} – {fmt(d.endDate)}
                                                    </span>
                                                    <span className="mt-0.5 flex items-center gap-1 text-xs text-neutral-500">
                                                        <Users className="size-3.5" aria-hidden="true" />
                                                        {soldOut ? "Sold out" : `${d.availableSeats} of ${d.totalSeats} seats left`}
                                                    </span>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}

                            <Button
                                disabled={!selectedDeparture}
                                onClick={() => {
                                    // TODO: go to checkout, e.g. router.push(`/checkout?departure=${selectedDeparture?.id}`)
                                    console.log("Reserve", product.id, selectedDeparture?.id);
                                }}
                                className="mt-5 h-11 w-full rounded-full bg-[#f5b82e] font-bold text-[#10302a] hover:bg-[#ffc94d]"
                            >
                                Reserve your seat
                            </Button>
                            <Button
                                render={<a href={`tel:${BOOKING_PHONE}`} aria-label={`Call to book ${product.title}`} />}
                                nativeButton={false}
                                variant="outline"
                                className="mt-2 h-11 w-full rounded-full border-[#1f5a4a]/30 font-bold text-[#1f5a4a] hover:bg-[#1f5a4a]/5"
                            >
                                <PhoneCall className="size-4" aria-hidden="true" />
                                Call to book
                            </Button>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}

function Message({
    title,
    text,
    action,
}: {
    title: string;
    text: string;
    action: React.ReactNode;
}) {
    return (
        <main className="flex min-h-[50vh] flex-col items-center justify-center gap-3 bg-[#f6f4ee] px-4 text-center">
            <h1 className="text-2xl font-bold text-[#10302a]">{title}</h1>
            <p className="text-neutral-500">{text}</p>
            {action}
        </main>
    );
}

function DetailSkeleton() {
    return (
        <main className="bg-[#f6f4ee] pb-16 pt-6">
            <div className="mx-auto grid w-full max-w-6xl animate-pulse gap-8 px-4 md:px-8 lg:grid-cols-[1fr_340px]">
                <div className="space-y-4">
                    <div className="aspect-[16/9] rounded-3xl bg-neutral-200" />
                    <div className="h-8 w-2/3 rounded bg-neutral-200" />
                    <div className="h-4 w-full rounded bg-neutral-200" />
                    <div className="h-4 w-5/6 rounded bg-neutral-200" />
                </div>
                <div className="h-72 rounded-3xl bg-neutral-200" />
            </div>
        </main>
    );
}
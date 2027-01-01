"use client";

import Link from "next/link";
import { HeartIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import PlanCard from "@/components/home/PlanCard";
import { toPlanItem } from "@/components/home/toPlanItem";
import { useAppSelector } from "@/app/lib/redux/hooks";
import { useWishlist } from "@/hooks/useWishlist";

export default function WishlistPage() {
    const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
    const { products, isLoading, error, refetch } = useWishlist();

    return (
        <main className="mx-auto min-h-screen w-[min(1240px,100%-32px)] pt-28 pb-20 sm:w-[min(1240px,100%-48px)]">
            <div className="flex items-center gap-3">
                <HeartIcon className="size-8 text-rose-500" aria-hidden="true" />
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#10302a] sm:text-4xl">
                    My wishlist
                </h1>
            </div>

            {!isAuthenticated ? (
                <div className="mt-8 rounded-2xl border border-dashed p-8 text-center">
                    <p className="font-semibold text-[#10302a]">Sign in to view your wishlist.</p>
                    <Button
                        render={<Link href="/sign-in" />}
                        nativeButton={false}
                        className="mt-4 rounded-full bg-[#10302a] text-white hover:bg-[#1f5a4a]"
                    >
                        Sign in
                    </Button>
                </div>
            ) : isLoading ? (
                <p className="mt-8 text-neutral-600" role="status">Loading your wishlist...</p>
            ) : error ? (
                <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800" role="alert">
                    <p>We couldn&apos;t load your wishlist.</p>
                    <button onClick={() => void refetch()} className="mt-2 font-semibold underline">
                        Try again
                    </button>
                </div>
            ) : products.length === 0 ? (
                <div className="mt-8 rounded-2xl border border-dashed p-8 text-center">
                    <p className="font-semibold text-[#10302a]">Your wishlist is empty.</p>
                    <p className="mt-1 text-sm text-neutral-600">Tap the heart on a trip to save it here.</p>
                    <Button
                        render={<Link href="/locations" />}
                        nativeButton={false}
                        className="mt-4 rounded-full bg-[#10302a] text-white hover:bg-[#1f5a4a]"
                    >
                        Explore trips
                    </Button>
                </div>
            ) : (
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products.map((product) => (
                        <PlanCard key={product.id} item={toPlanItem(product)} tone="light" />
                    ))}
                </div>
            )}
        </main>
    );
}

"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAppSelector } from "@/app/lib/redux/hooks";
import apiClient from "@/app/lib/api/axios";
import type { ProductCardFields } from "@/types/product";

const WISHLIST_QUERY_KEY = ["wishlist"] as const;

interface WishlistResponse {
    success: boolean;
    count: number;
    data: ProductCardFields[];
}

async function fetchWishlist(): Promise<ProductCardFields[]> {
    const { data } = await apiClient.get<WishlistResponse>("/wishlist");
    return data.data;
}

export function useWishlist() {
    const queryClient = useQueryClient();
    const userId = useAppSelector((state) => state.auth.user?.id);
    const queryKey = [...WISHLIST_QUERY_KEY, userId];

    const wishlist = useQuery({
        queryKey,
        queryFn: fetchWishlist,
        enabled: Boolean(userId),
    });

    const mutation = useMutation({
        mutationFn: async ({ productId, saved }: { productId: string; saved: boolean }) => {
            if (saved) {
                await apiClient.delete(`/wishlist/${encodeURIComponent(productId)}`);
            } else {
                await apiClient.put(`/wishlist/${encodeURIComponent(productId)}`);
            }
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY });
        },
        onError: () => {
            toast.error("Could not update your wishlist. Please try again.");
        },
    });

    const productIds = new Set((wishlist.data ?? []).map((product) => product.id));

    return {
        products: wishlist.data ?? [],
        productIds,
        isLoading: wishlist.isLoading,
        error: wishlist.error,
        refetch: wishlist.refetch,
        isMutating: mutation.isPending,
        toggleWishlist: (productId: string, saved: boolean) => mutation.mutate({ productId, saved }),
    };
}

"use client";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import apiClient from "@/app/lib/api/axios";
import { getErrorMessage } from "@/app/lib/api/location";
import type { ProductSearchItem } from "@/types/product";
import type { SearchLocation } from "@/hooks/useLocationSearch";

export interface SearchProductsParams {
    locationId?: string;
    when?: string; // YYYY-MM, from the existing month input
    from?: string; // YYYY-MM-DD (optional, for links / future range picker)
    to?: string;
    page?: number;
}

interface SearchProductsResponse {
    success: boolean;
    data: ProductSearchItem[];
    meta: { page: number; limit: number; total: number; totalPages: number };
    filters: { location: SearchLocation | null; from: string | null; to: string | null };
}

// Starts with "products" so PRODUCTS_QUERY_KEY invalidations (after admin
// edits/deletes) also refresh search results.
export const searchProductsKey = (p: SearchProductsParams) => ["products", "search", p] as const;

export const fetchSearchProducts = async (p: SearchProductsParams): Promise<SearchProductsResponse> => {
    const { data } = await apiClient.get<SearchProductsResponse>("/product/search", {
        params: {
            locationId: p.locationId || undefined,
            when: p.when || undefined,
            from: p.from || undefined,
            to: p.to || undefined,
            page: p.page && p.page > 1 ? p.page : undefined,
        },
    });
    return data;
};

export function useSearchProducts(params: SearchProductsParams) {
    const q = useQuery({
        queryKey: searchProductsKey(params),
        queryFn: () => fetchSearchProducts(params),
        placeholderData: keepPreviousData, // keep the old page on screen while the next loads
        // 400 (bad dates) and 404 (unknown destination) won't fix themselves
        retry: (count, err) =>
            !(isAxiosError(err) && [400, 404].includes(err.response?.status ?? 0)) && count < 2,
    });

    const status = isAxiosError(q.error) ? q.error.response?.status : undefined;

    return {
        products: q.data?.data ?? [],
        meta: q.data?.meta,
        filters: q.data?.filters,
        loading: q.isPending,
        fetching: q.isFetching,
        error: q.error ? getErrorMessage(q.error) : undefined,
        notFound: status === 404,
        invalid: status === 400,
        reload: () => void q.refetch(),
    };
}

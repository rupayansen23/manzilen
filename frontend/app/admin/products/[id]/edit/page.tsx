"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductEditForm } from "@/components/admin/CreateProductPage";
import { useProduct } from "@/hooks/useProduct";

function EditProductContent() {
  const { id } = useParams<{ id: string }>();
  const { product, loading, notFound, error, reload } = useProduct(id);

  if (loading) {
    return (
      <div className="grid place-items-center py-20">
        <Loader2 className="size-6 animate-spin text-primary" />
      </div>
    );
  }

  if (error || notFound || !product) {
    return (
      <div className="rounded-xl border p-8 text-center">
        <p className="mb-4 text-destructive">
          {notFound ? "Product not found." : error ?? "Unable to load product."}
        </p>
        <div className="flex justify-center gap-2">
          {!notFound && (
            <Button variant="outline" onClick={reload}>
              Try again
            </Button>
          )}
          <Button render={<Link href="/admin/products" />} nativeButton={false}>
            Back to products
          </Button>
        </div>
      </div>
    );
  }

  return <ProductEditForm key={product.id} product={product} />;
}

export default function EditProductPage() {
  return (
    <Suspense
      fallback={
        <div className="grid place-items-center py-20">
          <Loader2 className="size-6 animate-spin text-primary" />
        </div>
      }
    >
      <EditProductContent />
    </Suspense>
  );
}

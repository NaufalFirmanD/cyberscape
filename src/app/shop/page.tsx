// src/app/shop/page.tsx

import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductList from "@/components/ProductList";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import {
  CATEGORY_LABELS,
  isPriceValue,
  isSortValue,
  PriceValue,
  SortValue,
} from "@/lib/catalog";

function ProductGridSkeleton() {
  return (
    <div className="lg:grid lg:grid-cols-4 lg:gap-10">
      <div className="hidden lg:block">
        <div className="h-96 animate-pulse rounded-2xl border border-border bg-surface" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:col-span-3 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse overflow-hidden rounded-xl border border-border bg-surface sm:rounded-2xl"
          >
            <div className="aspect-[4/5] bg-surface-elevated" />
            <div className="space-y-3 p-3 sm:p-4">
              <div className="h-3 w-1/3 rounded bg-surface-elevated" />
              <div className="h-4 w-3/4 rounded bg-surface-elevated" />
              <div className="h-4 w-1/2 rounded bg-surface-elevated" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  const query = typeof params.q === "string" ? params.q.trim() : "";

  const rawCategory = params.category;
  const rawCategories =
    typeof rawCategory === "string"
      ? rawCategory.split(",")
      : Array.isArray(rawCategory)
        ? rawCategory
        : [];

  const categories = Array.from(
    new Set(rawCategories.map((value) => value.trim()).filter(Boolean))
  );

  if (categories.some((value) => !CATEGORY_LABELS[value])) {
    notFound();
  }

  const rawPrice = typeof params.price === "string" ? params.price : "all";
  const price: PriceValue = isPriceValue(rawPrice) ? rawPrice : "all";

  const rawSort =
    typeof params.sort === "string" ? params.sort : "featured";
  const sort: SortValue = isSortValue(rawSort) ? rawSort : "featured";

  const categoryLabels = categories.map((value) => CATEGORY_LABELS[value]);
  const categoryLabel =
    categoryLabels.length === 0 ? "All Products" : categoryLabels.join(" · ");

  return (
    <section className="min-h-screen bg-background pb-16 pt-28 md:pb-24 md:pt-32">
      <Container>
        <PageHeader
          eyebrow="Catalog"
          title={query ? `Results for “${query}”` : categoryLabel}
          description={
            query
              ? `Menampilkan produk yang cocok dengan “${query}”.`
              : categories.length === 0
                ? "Explore the digital frontier of handcrafted accessories."
                : `Explore our ${categoryLabels.join(", ").toLowerCase()} collection.`
          }
          className="mb-8 md:mb-12"
        />
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductList
            initialCategories={categories}
            initialPrice={price}
            initialSort={sort}
            initialQuery={query}
          />
        </Suspense>
      </Container>
    </section>
  );
}

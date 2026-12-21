import { getActivePromotion } from "@/lib/products";

export async function PromoBanner() {
  const promotion = await getActivePromotion();
  if (!promotion) return null;

  return (
    <aside aria-label="Current promotion" className="bg-neutral-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-1 px-4 py-3 text-center text-sm sm:flex-row sm:gap-3 sm:px-6">
        <p>
          <span className="font-semibold">{promotion.title}</span>
          <span className="text-neutral-400"> · </span>
          <span className="text-neutral-300">{promotion.description}</span>
        </p>
        <p className="shrink-0">
          Code{" "}
          <span className="rounded border border-white/30 px-1.5 py-0.5 font-mono text-xs tracking-wider">
            {promotion.code}
          </span>
        </p>
      </div>
    </aside>
  );
}

export function PromoBannerSkeleton() {
  return (
    <div aria-hidden="true" className="bg-neutral-950">
      <div className="mx-auto flex h-11 max-w-6xl items-center justify-center px-4">
        <div className="h-3 w-72 max-w-full animate-pulse rounded bg-white/15" />
      </div>
    </div>
  );
}

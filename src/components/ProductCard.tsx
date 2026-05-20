import type { Product } from "../data/products";
import { ProductIllustration } from "./ProductIllustration";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="break-inside-avoid rounded-tokenLg bg-card p-[18px] shadow-card">
      <div className={`relative ${product.tall ? "h-[235px]" : "h-[215px]"}`}>
        <ProductIllustration kind={product.kind} />
        <span className="absolute right-0 top-0 rounded-tokenMd bg-tag px-2 py-0.5 text-[14px] font-bold text-brand">
          {product.badge}
        </span>
      </div>

      <h2 className="mt-1 text-[22px] font-extrabold leading-[1.35] text-primary">
        {product.title}
      </h2>
      {product.subtitle && (
        <p className="text-[20px] leading-[1.45] text-primary">{product.subtitle}</p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {product.tags.map((tag) => (
          <span key={tag} className="rounded-tokenSm bg-surface px-2 py-1 text-[14px] text-secondary">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-end justify-between gap-2">
        <div className="text-price">
          <span className="align-[4px] text-[20px] font-bold">¥</span>
          <span className="text-[26px] font-extrabold">{product.price}</span>
        </div>
        <span className="pb-1 text-[15px] text-tertiary">{product.payText}</span>
      </div>
    </article>
  );
}

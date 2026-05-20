import { products } from "../data/products";
import { ProductCard } from "./ProductCard";

export function ProductGrid() {
  return (
    <div className="columns-2 gap-3 [column-fill:_balance]">
      {products.map((product) => (
        <div key={product.id} className="mb-3">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

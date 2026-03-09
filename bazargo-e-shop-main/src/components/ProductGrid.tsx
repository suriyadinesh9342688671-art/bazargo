import { products } from "@/data/products";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  category?: string;
  search?: string;
}

const ProductGrid = ({ category, search }: ProductGridProps) => {
  let filtered = products;

  if (category) {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  return (
    <section className="py-6">
      <div className="container mx-auto px-4">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
          {category
            ? `${category.charAt(0).toUpperCase() + category.slice(1)}`
            : search
            ? `Results for "${search}"`
            : "All Products"}
        </h2>
        {filtered.length === 0 ? (
          <p className="text-muted-foreground text-center py-12">No products found.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;

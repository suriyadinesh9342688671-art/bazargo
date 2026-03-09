import { products } from "@/data/products";
import ProductCard from "./ProductCard";
import { Zap } from "lucide-react";

const DealSection = () => {
  const deals = products.filter((p) => p.discount >= 29).slice(0, 6);

  return (
    <section className="py-6">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="h-6 w-6 text-accent fill-accent" />
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">Deals of the Day</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {deals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DealSection;

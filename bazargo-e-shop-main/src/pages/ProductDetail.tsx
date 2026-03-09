import { useParams, Link } from "react-router-dom";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Star, ShoppingCart, ArrowLeft, Truck, Shield, RotateCcw } from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === id);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 flex items-center justify-center flex-col gap-4">
          <p className="text-muted-foreground text-lg">Product not found</p>
          <Link to="/" className="text-primary font-medium hover:underline">Go back home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-4">
            <ArrowLeft className="h-4 w-4" /> Back to products
          </Link>

          <div className="bg-card rounded-lg shadow-card p-4 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Image */}
              <div className="flex items-center justify-center bg-muted rounded-lg p-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-96 object-contain rounded"
                />
              </div>

              {/* Details */}
              <div className="flex flex-col">
                <h1 className="text-xl sm:text-2xl font-bold text-foreground leading-tight">{product.name}</h1>

                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center gap-0.5 bg-deal text-deal-foreground text-sm font-bold px-2 py-0.5 rounded">
                    {product.rating} <Star className="h-3 w-3 fill-current" />
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {product.reviews.toLocaleString()} ratings
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-foreground">{formatPrice(product.price)}</span>
                  <span className="text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="text-base font-semibold text-deal">{product.discount}% off</span>
                </div>

                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{product.description}</p>

                {/* Specs */}
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-foreground mb-2">Specifications</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="text-sm">
                        <span className="text-muted-foreground">{key}: </span>
                        <span className="font-medium text-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => addToCart(product)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 gradient-primary text-primary-foreground font-semibold rounded-md hover:opacity-90 transition-opacity"
                  >
                    <ShoppingCart className="h-5 w-5" /> Add to Cart
                  </button>
                  <button
                    onClick={() => addToCart(product)}
                    className="flex-1 py-3 gradient-accent text-accent-foreground font-semibold rounded-md hover:opacity-90 transition-opacity"
                  >
                    Buy Now
                  </button>
                </div>

                {/* Trust badges */}
                <div className="mt-6 flex items-center gap-6 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1"><Truck className="h-4 w-4" /> Free Delivery</div>
                  <div className="flex items-center gap-1"><RotateCcw className="h-4 w-4" /> 7-Day Return</div>
                  <div className="flex items-center gap-1"><Shield className="h-4 w-4" /> Warranty</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;

import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const totalDiscount = items.reduce(
    (sum, item) => sum + (item.product.originalPrice - item.product.price) * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 flex items-center justify-center flex-col gap-4 py-20">
          <ShoppingBag className="h-16 w-16 text-muted-foreground/40" />
          <p className="text-lg text-muted-foreground">Your cart is empty</p>
          <Link
            to="/"
            className="px-6 py-2.5 gradient-primary text-primary-foreground font-semibold rounded-md text-sm"
          >
            Shop Now
          </Link>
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
          <h1 className="text-2xl font-bold text-foreground mb-4">Shopping Cart ({items.length})</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Items */}
            <div className="lg:col-span-2 space-y-3">
              {items.map((item) => (
                <div key={item.product.id} className="bg-card rounded-lg shadow-card p-4 flex gap-4">
                  <Link to={`/product/${item.product.id}`}>
                    <img src={item.product.image} alt={item.product.name} className="w-24 h-24 object-cover rounded" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.product.id}`}>
                      <h3 className="text-sm font-medium text-foreground hover:text-primary transition-colors line-clamp-2">
                        {item.product.name}
                      </h3>
                    </Link>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-bold text-foreground">{formatPrice(item.product.price)}</span>
                      <span className="text-xs text-muted-foreground line-through">{formatPrice(item.product.originalPrice)}</span>
                      <span className="text-xs font-semibold text-deal">{item.product.discount}% off</span>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex items-center border border-border rounded-md">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1.5 hover:bg-muted transition-colors rounded-l-md"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1.5 hover:bg-muted transition-colors rounded-r-md"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-card rounded-lg shadow-card p-6 h-fit sticky top-20">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Price Details</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-foreground">Price ({items.length} items)</span>
                  <span className="text-foreground">
                    {formatPrice(items.reduce((s, i) => s + i.product.originalPrice * i.quantity, 0))}
                  </span>
                </div>
                <div className="flex justify-between text-deal">
                  <span>Discount</span>
                  <span>-{formatPrice(totalDiscount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground">Delivery Charges</span>
                  <span className="text-deal font-medium">FREE</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between text-base font-bold text-foreground">
                  <span>Total Amount</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
              </div>
              <p className="text-xs text-deal font-medium mt-2">
                You will save {formatPrice(totalDiscount)} on this order
              </p>
              <a
                href={`https://wa.me/919342688671?text=${encodeURIComponent(
                  `Hi! I'd like to order from Bazargo:\n${items.map(i => `• ${i.product.name} x${i.quantity} — ₹${i.product.price * i.quantity}`).join('\n')}\n\nTotal: ₹${totalPrice}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-4 w-full py-3 gradient-accent text-accent-foreground font-semibold rounded-md text-center hover:opacity-90 transition-opacity"
              >
                Place Order
              </a>
              <p className="text-[10px] text-muted-foreground text-center mt-2">
                Order via WhatsApp — UPI pay to 9342688671
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;

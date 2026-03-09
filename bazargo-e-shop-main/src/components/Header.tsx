import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, LogOut } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

const Header = () => {
  const { totalItems } = useCart();
  const { isLoggedIn, user, logout, setShowAuthModal } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="gradient-primary sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 h-16">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl font-display font-bold text-primary-foreground tracking-tight">
              Bazargo
            </span>
            <span className="hidden sm:block text-[10px] text-primary-foreground/70 italic -mt-2">
              Explore <span className="text-accent">Plus</span>
            </span>
          </Link>

          <form onSubmit={handleSearch} className="flex-1 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for products, brands and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-md bg-card text-card-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </form>

          <div className="flex items-center gap-2 sm:gap-4">
            {isLoggedIn ? (
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-primary-foreground text-sm font-medium truncate max-w-[100px]">
                  Hi, {user?.name?.split(" ")[0]}
                </span>
                <button
                  onClick={logout}
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="hidden sm:flex items-center gap-1.5 text-primary-foreground/90 hover:text-primary-foreground text-sm font-medium transition-colors"
              >
                <User className="h-5 w-5" />
                <span className="hidden md:inline">Login</span>
              </button>
            )}

            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 text-primary-foreground/90 hover:text-primary-foreground text-sm font-medium transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden md:inline">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 md:-right-4 bg-accent text-accent-foreground text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center animate-fade-up">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => !isLoggedIn && setShowAuthModal(true)}
              className="sm:hidden text-primary-foreground"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

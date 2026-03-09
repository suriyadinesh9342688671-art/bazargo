import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  {
    title: "Mega Electronics Sale",
    subtitle: "Up to 70% Off on Mobiles & Laptops",
    bg: "from-primary to-blue-800",
    emoji: "📱💻",
  },
  {
    title: "Fashion Fiesta",
    subtitle: "Flat 50% Off on Top Brands",
    bg: "from-pink-600 to-rose-700",
    emoji: "👗👔",
  },
  {
    title: "Home & Kitchen Bonanza",
    subtitle: "Starting ₹499 — Upgrade Your Home",
    bg: "from-emerald-600 to-teal-700",
    emoji: "🏠🍳",
  },
];

const HeroBanner = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + banners.length) % banners.length);
  const next = () => setCurrent((c) => (c + 1) % banners.length);

  return (
    <section className="relative overflow-hidden">
      <div
        className={`bg-gradient-to-r ${banners[current].bg} transition-all duration-700 ease-out`}
      >
        <div className="container mx-auto px-4 py-10 sm:py-16 flex items-center justify-between">
          <div className="max-w-lg text-primary-foreground">
            <p className="text-4xl sm:text-5xl mb-3">{banners[current].emoji}</p>
            <h1 className="text-2xl sm:text-4xl font-bold mb-2 font-display animate-fade-up">
              {banners[current].title}
            </h1>
            <p className="text-base sm:text-lg text-primary-foreground/80 animate-fade-up">
              {banners[current].subtitle}
            </p>
            <button
              onClick={() => navigate("/")}
              className="mt-4 px-6 py-2.5 bg-card text-primary font-semibold rounded-md hover:shadow-card-hover transition-shadow text-sm"
            >
              Shop Now
            </button>
          </div>
        </div>
      </div>

      {/* Nav arrows */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur rounded-full p-2 shadow-card hover:bg-card transition"
      >
        <ChevronLeft className="h-5 w-5 text-foreground" />
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur rounded-full p-2 shadow-card hover:bg-card transition"
      >
        <ChevronRight className="h-5 w-5 text-foreground" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? "w-6 bg-card" : "w-2 bg-card/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;

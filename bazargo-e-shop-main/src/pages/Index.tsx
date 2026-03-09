import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import CategoryNav from "@/components/CategoryNav";
import HeroBanner from "@/components/HeroBanner";
import DealSection from "@/components/DealSection";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

const Index = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") || undefined;
  const search = searchParams.get("search") || undefined;

  const showHero = !category && !search;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <CategoryNav />
      {showHero && <HeroBanner />}
      {showHero && <DealSection />}
      <ProductGrid category={category} search={search} />
      <Footer />
    </div>
  );
};

export default Index;

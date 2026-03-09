import { categories } from "@/data/products";
import { useNavigate } from "react-router-dom";

const CategoryNav = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-card border-b border-border overflow-x-auto">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-0 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/?category=${cat.id}`)}
              className="flex flex-col items-center gap-1 px-5 py-3 text-foreground/80 hover:text-primary hover:bg-primary/5 transition-all text-xs font-medium whitespace-nowrap group"
            >
              <span className="text-xl group-hover:scale-110 transition-transform">
                {cat.icon}
              </span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default CategoryNav;

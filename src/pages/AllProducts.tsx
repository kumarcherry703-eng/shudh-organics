import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import { products } from "@/data/products";
import { SlidersHorizontal, X } from "lucide-react";

const allCategories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
const sortOptions = [
  { value: "default", label: "Default" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "name", label: "Name: A-Z" },
];

const AllProducts = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "All";
  const [category, setCategory] = useState(initialCat);
  const [sort, setSort] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = category === "All" ? [...products] : products.filter((p) => p.category === category);
    switch (sort) {
      case "price-low": result.sort((a, b) => a.price - b.price); break;
      case "price-high": result.sort((a, b) => b.price - a.price); break;
      case "name": result.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return result;
  }, [category, sort]);

  const handleCategory = (cat: string) => {
    setCategory(cat);
    if (cat === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container px-3 md:px-4 py-8 md:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-4xl font-heading font-bold text-foreground">All Products</h1>
            <p className="text-muted-foreground text-sm mt-1">{filtered.length} products</p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-lg text-sm font-medium"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>

        <div className="flex gap-8">
          {/* Sidebar filters - desktop */}
          <aside className="hidden md:block w-56 shrink-0">
            <div className="sticky top-24">
              <h3 className="font-heading font-semibold text-lg mb-4">Categories</h3>
              <div className="flex flex-col gap-2">
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategory(cat)}
                    className={`text-left text-sm px-3 py-2 rounded-lg transition ${
                      category === cat ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <h3 className="font-heading font-semibold text-lg mb-4 mt-8">Sort By</h3>
              <div className="flex flex-col gap-2">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSort(opt.value)}
                    className={`text-left text-sm px-3 py-2 rounded-lg transition ${
                      sort === opt.value ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Mobile filters overlay */}
          {showFilters && (
            <div className="fixed inset-0 z-50 bg-background/95 p-6 md:hidden overflow-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-heading font-bold">Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <h4 className="font-semibold mb-3">Categories</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { handleCategory(cat); setShowFilters(false); }}
                    className={`text-sm px-4 py-2 rounded-full border transition ${
                      category === cat ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <h4 className="font-semibold mb-3">Sort By</h4>
              <div className="flex flex-col gap-2">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => { setSort(opt.value); setShowFilters(false); }}
                    className={`text-left text-sm px-4 py-3 rounded-lg border transition ${
                      sort === opt.value ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Products grid */}
          <div className="flex-1">
            {/* Mobile category pills */}
            <div className="flex gap-2 overflow-x-auto pb-4 md:hidden mb-4 -mx-1 px-1">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategory(cat)}
                  className={`whitespace-nowrap text-sm px-4 py-2 rounded-full border transition ${
                    category === cat ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
};

export default AllProducts;

import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getAllPeptides, getAllCategories, type Category } from "@/data/peptides";

type FilterCategory = "All" | Category;

const categories: FilterCategory[] = ["All", ...getAllCategories()];

export default function PeptideLibrary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("All");
  
  const allPeptides = useMemo(() => getAllPeptides(), []);

  const filteredPeptides = useMemo(() => {
    return allPeptides.filter((peptide) => {
      const matchesSearch = peptide.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || peptide.categories.includes(selectedCategory as Category);
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, allPeptides]);

  return (
    <div className="page-container">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Peptide Library</h1>
          <p className="text-muted-foreground">Research-based information on peptides and their potential applications</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search peptides..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-2.5 py-1 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p className="text-sm text-muted-foreground mb-4">
          Showing {filteredPeptides.length} peptide{filteredPeptides.length !== 1 ? "s" : ""}
        </p>

        {/* Grid View */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredPeptides.map((peptide) => (
            <Link
              key={peptide.slug}
              to={`/peptides/${peptide.slug}`}
              className="bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow group"
            >
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {peptide.name}
              </h3>
              <div className="flex flex-wrap gap-1 mb-3">
                {peptide.categories.map((cat) => (
                  <span
                    key={cat}
                    className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{peptide.overview}</p>
              <span className="text-sm text-primary font-medium inline-flex items-center gap-1">
                Learn More <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredPeptides.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No peptides found matching your search.</p>
          </div>
        )}
      </main>

      {/* Floating Compare Button */}
      <Link
        to="/compare"
        className="fixed bottom-6 right-6 bg-primary text-primary-foreground px-4 py-3 rounded-full shadow-lg hover:bg-primary/90 transition-colors font-medium flex items-center gap-2 z-40"
      >
        Compare Peptides
      </Link>

      <Footer />
    </div>
  );
}

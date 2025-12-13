import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, LayoutGrid, List, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type Category = "All" | "Weight Loss" | "Sleep" | "Cognitive" | "Energy" | "Anti-Aging" | "Immune" | "Recovery";

interface Peptide {
  name: string;
  slug: string;
  categories: Category[];
  description: string;
}

const categories: Category[] = ["All", "Weight Loss", "Sleep", "Cognitive", "Energy", "Anti-Aging", "Immune", "Recovery"];

const peptides: Peptide[] = [
  { name: "AOD-9604", slug: "aod-9604", categories: ["Weight Loss"], description: "Description coming soon." },
  { name: "BPC-157", slug: "bpc-157", categories: ["Recovery"], description: "Description coming soon." },
  { name: "CJC-1295 (No DAC)", slug: "cjc-1295", categories: ["Anti-Aging", "Recovery"], description: "Description coming soon." },
  { name: "Epithalon", slug: "epithalon", categories: ["Anti-Aging"], description: "Description coming soon." },
  { name: "GHK-Cu", slug: "ghk-cu", categories: ["Anti-Aging", "Recovery"], description: "Description coming soon." },
  { name: "GHRP-2", slug: "ghrp-2", categories: ["Recovery", "Anti-Aging"], description: "Description coming soon." },
  { name: "GHRP-6", slug: "ghrp-6", categories: ["Recovery", "Anti-Aging"], description: "Description coming soon." },
  { name: "Hexarelin", slug: "hexarelin", categories: ["Recovery", "Anti-Aging"], description: "Description coming soon." },
  { name: "IGF-1 LR3", slug: "igf-1-lr3", categories: ["Recovery", "Anti-Aging"], description: "Description coming soon." },
  { name: "Ipamorelin", slug: "ipamorelin", categories: ["Anti-Aging", "Sleep"], description: "Description coming soon." },
  { name: "KPV", slug: "kpv", categories: ["Immune", "Recovery"], description: "Description coming soon." },
  { name: "L-Glutathione", slug: "l-glutathione", categories: ["Immune", "Anti-Aging"], description: "Description coming soon." },
  { name: "Melanotan II", slug: "melanotan-ii", categories: ["Energy"], description: "Description coming soon." },
  { name: "MOTS-C", slug: "mots-c", categories: ["Energy", "Weight Loss"], description: "Description coming soon." },
  { name: "NAD+", slug: "nad", categories: ["Energy", "Anti-Aging", "Cognitive"], description: "Description coming soon." },
  { name: "PT-141", slug: "pt-141", categories: ["Energy"], description: "Description coming soon." },
  { name: "Retatrutide", slug: "retatrutide", categories: ["Weight Loss"], description: "Description coming soon." },
  { name: "Selank", slug: "selank", categories: ["Cognitive", "Immune"], description: "Description coming soon." },
  { name: "Semaglutide", slug: "semaglutide", categories: ["Weight Loss"], description: "Description coming soon." },
  { name: "Semax", slug: "semax", categories: ["Cognitive", "Energy"], description: "Description coming soon." },
  { name: "Sermorelin", slug: "sermorelin", categories: ["Anti-Aging", "Sleep"], description: "Description coming soon." },
  { name: "SS-31", slug: "ss-31", categories: ["Energy", "Anti-Aging"], description: "Description coming soon." },
  { name: "TB-500", slug: "tb-500", categories: ["Recovery"], description: "Description coming soon." },
  { name: "Tesamorelin", slug: "tesamorelin", categories: ["Weight Loss", "Anti-Aging"], description: "Description coming soon." },
  { name: "Tesofensine", slug: "tesofensine", categories: ["Weight Loss", "Cognitive"], description: "Description coming soon." },
  { name: "Thymosin Alpha-1", slug: "thymosin-alpha-1", categories: ["Immune"], description: "Description coming soon." },
  { name: "Tirzepatide", slug: "tirzepatide", categories: ["Weight Loss"], description: "Description coming soon." },
];

export default function PeptideLibrary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredPeptides = useMemo(() => {
    return peptides.filter((peptide) => {
      const matchesSearch = peptide.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || peptide.categories.includes(selectedCategory);
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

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

        {/* Category Filter & View Toggle */}
        <div className="flex items-start justify-between gap-2 mb-6">
          <div className="flex flex-wrap gap-1.5 flex-1">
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

          <div className="flex items-center gap-1 bg-muted rounded-lg p-1 shrink-0">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 sm:p-2 rounded-md transition-colors ${
                viewMode === "grid" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label="Grid view"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 sm:p-2 rounded-md transition-colors ${
                viewMode === "list" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label="List view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-sm text-muted-foreground mb-4">
          Showing {filteredPeptides.length} peptide{filteredPeptides.length !== 1 ? "s" : ""}
        </p>

        {/* Grid View */}
        {viewMode === "grid" && (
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
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{peptide.description}</p>
                <span className="text-sm text-primary font-medium inline-flex items-center gap-1">
                  Learn More <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        )}

        {/* List View */}
        {viewMode === "list" && (
          <div className="flex flex-col gap-2">
            {filteredPeptides.map((peptide) => (
              <Link
                key={peptide.slug}
                to={`/peptides/${peptide.slug}`}
                className="bg-card border border-border rounded-lg px-4 py-3 hover:shadow-md transition-shadow flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors whitespace-nowrap">
                    {peptide.name}
                  </h3>
                  <div className="hidden sm:flex flex-wrap gap-1">
                    {peptide.categories.map((cat) => (
                      <span
                        key={cat}
                        className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground truncate hidden md:block">{peptide.description}</p>
                </div>
                <span className="text-sm text-primary font-medium inline-flex items-center gap-1 shrink-0">
                  Learn More <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        )}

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

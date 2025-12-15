import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { getPeptideBySlug } from "@/data/peptides";

export default function PeptideDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [mechanismOpen, setMechanismOpen] = useState(true);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  const peptide = slug ? getPeptideBySlug(slug) : null;

  if (!peptide) {
    return (
      <div className="page-container">
        <Header />
        <main className="main-content">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-foreground mb-4">Peptide Not Found</h1>
            <Link to="/peptides" className="text-primary hover:underline">
              ← Back to Peptide Library
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page-container">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        {/* Back Link */}
        <Link
          to="/peptides"
          className="inline-flex items-center gap-1 text-primary hover:underline mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Peptide Library
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-1">{peptide.name}</h1>
          {peptide.aliases && (
            <p className="text-muted-foreground mb-3">Also known as: {peptide.aliases}</p>
          )}
          <div className="flex flex-wrap gap-2">
            {peptide.categories.map((cat) => (
              <Link
                key={cat}
                to={`/peptides?category=${encodeURIComponent(cat)}`}
                className="text-sm bg-accent text-accent-foreground px-3 py-1 rounded-full hover:bg-accent/80 transition-colors"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* Section 1: Overview */}
        <section className="card-section mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-3">Overview</h2>
          <p className="text-muted-foreground">{peptide.overview}</p>
        </section>

        {/* Section 2: Research Summary */}
        <section className="card-section mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-3">What Research Has Explored</h2>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            {peptide.researchPoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </section>

        {/* Section 3: Common Research Protocols */}
        <section className="card-section mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">Common Research Protocols</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Amount</p>
              <p className="font-medium text-foreground">{peptide.protocols.amount}</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Frequency</p>
              <p className="font-medium text-foreground">{peptide.protocols.frequency}</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Duration</p>
              <p className="font-medium text-foreground">{peptide.protocols.duration}</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Typical Vial Sizes</p>
              <p className="font-medium text-foreground">{peptide.protocols.vialSizes}</p>
            </div>
          </div>
          <Link to="/">
            <Button className="w-full sm:w-auto">
              Calculate Your Amount <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </section>

        {/* Section 4: How It Works (Collapsible) */}
        <Collapsible open={mechanismOpen} onOpenChange={setMechanismOpen} className="card-section mb-6">
          <CollapsibleTrigger className="flex items-center justify-between w-full">
            <h2 className="text-xl font-semibold text-foreground">How It Works</h2>
            {mechanismOpen ? (
              <ChevronUp className="h-5 w-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-5 w-5 text-muted-foreground" />
            )}
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-4">
            <div className="text-muted-foreground whitespace-pre-line">{peptide.mechanism}</div>
          </CollapsibleContent>
        </Collapsible>

        {/* Section 5: Research Sources (Collapsible) */}
        {peptide.researchSources && peptide.researchSources.length > 0 && (
          <Collapsible open={sourcesOpen} onOpenChange={setSourcesOpen} className="card-section mb-6">
            <CollapsibleTrigger className="flex items-center justify-between w-full">
              <h2 className="text-xl font-semibold text-foreground">Research Sources</h2>
              {sourcesOpen ? (
                <ChevronUp className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              )}
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-4">
              <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
                {peptide.researchSources.map((source, index) => (
                  <li key={index} className="text-sm leading-relaxed">
                    {source.pubmedId ? (
                      <a
                        href={source.pubmedId.startsWith("PMC") 
                          ? `https://www.ncbi.nlm.nih.gov/pmc/articles/${source.pubmedId}/`
                          : `https://pubmed.ncbi.nlm.nih.gov/${source.pubmedId}/`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary hover:underline"
                      >
                        {source.citation}
                      </a>
                    ) : (
                      <span>{source.citation}</span>
                    )}
                  </li>
                ))}
              </ol>
            </CollapsibleContent>
          </Collapsible>
        )}

        {/* Compare Button */}
        <div className="mb-8">
          <Link to="/compare">
            <Button variant="outline" className="w-full sm:w-auto">
              Compare with Another Peptide <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Divider */}
        <hr className="border-border mb-6" />

        {/* Disclaimer */}
        <p className="text-sm text-muted-foreground text-center">
          For research and educational purposes only. This information does not constitute medical advice.
        </p>
      </main>

      <Footer />
    </div>
  );
}

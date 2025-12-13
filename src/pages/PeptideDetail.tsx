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

type Category = "Weight Loss" | "Sleep" | "Cognitive" | "Energy" | "Anti-Aging" | "Immune" | "Recovery";

interface PeptideData {
  name: string;
  slug: string;
  aliases?: string;
  categories: Category[];
  overview: string;
  researchPoints: string[];
  protocols: {
    amount: string;
    frequency: string;
    duration: string;
    vialSizes: string;
  };
  mechanism: string;
}

const peptideData: Record<string, PeptideData> = {
  "aod-9604": {
    name: "AOD-9604",
    slug: "aod-9604",
    aliases: "Anti-Obesity Drug 9604",
    categories: ["Weight Loss"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "bpc-157": {
    name: "BPC-157",
    slug: "bpc-157",
    aliases: "Body Protection Compound-157",
    categories: ["Recovery"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "cjc-1295": {
    name: "CJC-1295 (No DAC)",
    slug: "cjc-1295",
    aliases: "Modified GRF 1-29",
    categories: ["Anti-Aging", "Recovery"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "epithalon": {
    name: "Epithalon",
    slug: "epithalon",
    aliases: "Epitalon, Epithalone",
    categories: ["Anti-Aging"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "ghk-cu": {
    name: "GHK-Cu",
    slug: "ghk-cu",
    aliases: "Copper Peptide",
    categories: ["Anti-Aging", "Recovery"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "ghrp-2": {
    name: "GHRP-2",
    slug: "ghrp-2",
    aliases: "Growth Hormone Releasing Peptide-2",
    categories: ["Recovery", "Anti-Aging"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "ghrp-6": {
    name: "GHRP-6",
    slug: "ghrp-6",
    aliases: "Growth Hormone Releasing Peptide-6",
    categories: ["Recovery", "Anti-Aging"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "hexarelin": {
    name: "Hexarelin",
    slug: "hexarelin",
    aliases: "Examorelin",
    categories: ["Recovery", "Anti-Aging"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "igf-1-lr3": {
    name: "IGF-1 LR3",
    slug: "igf-1-lr3",
    aliases: "Long R3 IGF-1",
    categories: ["Recovery", "Anti-Aging"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "ipamorelin": {
    name: "Ipamorelin",
    slug: "ipamorelin",
    categories: ["Anti-Aging", "Sleep"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "kpv": {
    name: "KPV",
    slug: "kpv",
    aliases: "Lysine-Proline-Valine",
    categories: ["Immune", "Recovery"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "l-glutathione": {
    name: "L-Glutathione",
    slug: "l-glutathione",
    aliases: "GSH, Reduced Glutathione",
    categories: ["Immune", "Anti-Aging"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "melanotan-ii": {
    name: "Melanotan II",
    slug: "melanotan-ii",
    aliases: "MT-2",
    categories: ["Energy"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "mots-c": {
    name: "MOTS-C",
    slug: "mots-c",
    aliases: "Mitochondrial ORF of the 12S rRNA Type-C",
    categories: ["Energy", "Weight Loss"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "nad": {
    name: "NAD+",
    slug: "nad",
    aliases: "Nicotinamide Adenine Dinucleotide",
    categories: ["Energy", "Anti-Aging", "Cognitive"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "pt-141": {
    name: "PT-141",
    slug: "pt-141",
    aliases: "Bremelanotide",
    categories: ["Energy"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "retatrutide": {
    name: "Retatrutide",
    slug: "retatrutide",
    aliases: "LY3437943",
    categories: ["Weight Loss"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "selank": {
    name: "Selank",
    slug: "selank",
    aliases: "TP-7",
    categories: ["Cognitive", "Immune"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "semaglutide": {
    name: "Semaglutide",
    slug: "semaglutide",
    aliases: "Ozempic, Wegovy",
    categories: ["Weight Loss"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "semax": {
    name: "Semax",
    slug: "semax",
    categories: ["Cognitive", "Energy"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "sermorelin": {
    name: "Sermorelin",
    slug: "sermorelin",
    aliases: "GRF 1-29",
    categories: ["Anti-Aging", "Sleep"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "ss-31": {
    name: "SS-31",
    slug: "ss-31",
    aliases: "Elamipretide, Bendavia",
    categories: ["Energy", "Anti-Aging"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "tb-500": {
    name: "TB-500",
    slug: "tb-500",
    aliases: "Thymosin Beta-4",
    categories: ["Recovery"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "tesamorelin": {
    name: "Tesamorelin",
    slug: "tesamorelin",
    aliases: "Egrifta",
    categories: ["Weight Loss", "Anti-Aging"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "tesofensine": {
    name: "Tesofensine",
    slug: "tesofensine",
    categories: ["Weight Loss", "Cognitive"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "thymosin-alpha-1": {
    name: "Thymosin Alpha-1",
    slug: "thymosin-alpha-1",
    aliases: "Ta1, Zadaxin",
    categories: ["Immune"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
  "tirzepatide": {
    name: "Tirzepatide",
    slug: "tirzepatide",
    aliases: "Mounjaro, Zepbound",
    categories: ["Weight Loss"],
    overview: "Brief beginner-friendly description coming soon.",
    researchPoints: ["Research point 1", "Research point 2", "Research point 3"],
    protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" },
    mechanism: "Detailed scientific explanation coming soon. This section will cover mechanism of action, relevant pathways, and research background."
  },
};

export default function PeptideDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [mechanismOpen, setMechanismOpen] = useState(true);

  const peptide = slug ? peptideData[slug] : null;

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
            <p className="text-muted-foreground">{peptide.mechanism}</p>
          </CollapsibleContent>
        </Collapsible>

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

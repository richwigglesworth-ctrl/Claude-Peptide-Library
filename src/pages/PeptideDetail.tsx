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

interface ResearchSource {
  citation: string;
  pubmedId?: string;
}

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
  researchSources?: ResearchSource[];
}

const peptideData: Record<string, PeptideData> = {
  "aod-9604": {
    name: "AOD-9604",
    slug: "aod-9604",
    aliases: "Anti-Obesity Drug 9604, Tyr-hGH Frag 176-191, hGH Fragment 177-191",
    categories: ["Weight Loss"],
    overview: "AOD-9604 is a synthetic 16-amino acid peptide fragment derived from the C-terminal region of human growth hormone (amino acids 176-191). Developed by Metabolic Pharmaceuticals in Australia, research has focused on its selective action on adipose tissue metabolism without the growth-promoting effects associated with intact growth hormone.",
    researchPoints: [
      "Potential for increased fat breakdown without affecting blood sugar levels",
      "May help reduce new fat cell formation",
      "Does not appear to affect IGF-1 or insulin sensitivity",
      "Studied for possible cartilage and joint repair properties"
    ],
    protocols: { amount: "250-500 mcg/day", frequency: "Once daily", duration: "8-12 weeks", vialSizes: "2mg, 5mg" },
    mechanism: "AOD-9604 was designed to isolate the lipolytic (fat-burning) properties of growth hormone while avoiding broader metabolic effects. The peptide contains a tyrosine substitution at the N-terminus for enhanced stability.\n\nResearch demonstrates AOD-9604 activates hormone-sensitive lipase in adipocytes, promoting the breakdown of stored triglycerides into free fatty acids available for energy utilization. Studies showed inhibition of acetyl-CoA carboxylase, an enzyme critical for de novo fat synthesis, thereby reducing new fat cell formation.\n\nUnlike intact growth hormone, AOD-9604 does not significantly elevate IGF-1 levels or impair insulin sensitivity. Research suggests the peptide's lipolytic effects may involve β3-adrenergic receptor pathways in adipose tissue.",
    researchSources: [
      { citation: "Ng FM, et al. \"Metabolic studies of a synthetic lipolytic domain (AOD9604) of human growth hormone.\" Hormone Research. 2000;53(6):274-278.", pubmedId: "11146367" },
      { citation: "Heffernan M, et al. \"The effects of human GH and its lipolytic fragment (AOD9604) on lipid metabolism.\" Endocrinology. 2001;142(12):5182-5189.", pubmedId: "11713213" },
      { citation: "Stier H, et al. \"Safety and tolerability of the hexadecapeptide AOD9604 in humans.\" Journal of Endocrinology and Metabolism. 2013;3(1-2):7-15." },
      { citation: "Misra M. \"Obesity pharmacotherapy: Current perspectives and future directions.\" Current Cardiology Reviews. 2013;9(1):33-54.", pubmedId: "PMC3584306" }
    ]
  },
  "bpc-157": {
    name: "BPC-157",
    slug: "bpc-157",
    aliases: "Body Protection Compound-157, Bepecin, PL 14736, Gastric Pentadecapeptide",
    categories: ["Recovery", "Immune"],
    overview: "BPC-157 is a synthetic 15-amino acid peptide derived from a protein naturally occurring in gastric juice. First described in 1992, research has focused on its cytoprotective, angiogenic, and tissue-repair properties across multiple organ systems.",
    researchPoints: [
      "Potential for accelerated healing of tendons, ligaments, muscles, and bones",
      "May promote new blood vessel formation in damaged tissue",
      "Studied for gut lining protection and repair",
      "Potential protective effects on liver, heart, and brain tissue"
    ],
    protocols: { amount: "200-500 mcg/day", frequency: "Once or twice daily", duration: "4-12 weeks", vialSizes: "5mg, 10mg" },
    mechanism: "BPC-157 is a pentadecapeptide with the sequence Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val. It demonstrates no sequence homology to other known bioactive peptides and exhibits stability in gastric juice environments.\n\nBPC-157 activates Vascular Endothelial Growth Factor Receptor 2, initiating angiogenesis—the formation of new blood vessels essential for delivering oxygen and nutrients to damaged tissues. Research indicates BPC-157 influences the NO system through the Akt-eNOS axis, affecting vasodilation, inflammation regulation, and cellular repair processes.\n\nStudies demonstrated dose- and time-dependent increases in GH receptor expression at both mRNA and protein levels, with subsequent JAK2 pathway activation. BPC-157 also activates extracellular signal-regulated kinases and focal adhesion kinase-paxillin complexes, promoting cellular proliferation, migration, and tissue attachment.",
    researchSources: [
      { citation: "Chang CH, et al. \"Pentadecapeptide BPC 157 enhances the growth hormone receptor expression in tendon fibroblasts.\" Molecules. 2014;19(11):19066-19077.", pubmedId: "PMC6271067" },
      { citation: "Sikiric P, et al. \"Brain-gut axis and pentadecapeptide BPC 157: Theoretical and practical implications.\" Current Neuropharmacology. 2016;14(8):857-865.", pubmedId: "27306034" },
      { citation: "Gwyer D, et al. \"Gastric pentadecapeptide BPC 157 and its role in accelerating musculoskeletal soft tissue healing.\" Cell and Tissue Research. 2019;377(2):153-159.", pubmedId: "31375944" },
      { citation: "Sikiric P, et al. \"The biomedical significance of the BPC 157 peptide.\" Journal of Pharmacological Sciences. 2018;138(3):177-182." }
    ]
  },
  "cjc-1295": {
    name: "CJC-1295 (No DAC)",
    slug: "cjc-1295",
    aliases: "Modified GRF (1-29), Mod GRF 1-29, Tetrasubstituted GRF (1-29)",
    categories: ["Anti-Aging", "Recovery", "Energy"],
    overview: "CJC-1295 (No DAC) is a synthetic 29-amino acid peptide analog of Growth Hormone-Releasing Hormone (GHRH). It features four amino acid substitutions that confer resistance to enzymatic degradation, extending its biological activity compared to native GHRH.",
    researchPoints: [
      "Potential to increase natural growth hormone release",
      "May elevate IGF-1 levels for extended periods",
      "Mimics natural pulsatile hormone release patterns",
      "Often studied alongside Ipamorelin for enhanced effects"
    ],
    protocols: { amount: "100-300 mcg per dose", frequency: "1-3 times daily", duration: "8-12 weeks", vialSizes: "2mg, 5mg, 10mg" },
    mechanism: "CJC-1295 without DAC (Modified GRF 1-29) mimics endogenous GHRH but with enhanced stability. The \"No DAC\" form has a shorter half-life (~30 minutes) compared to the DAC version (6-8 days), resulting in pulsatile rather than sustained GH elevation.\n\nCJC-1295 binds to GHRH receptors on somatotroph cells in the anterior pituitary gland, initiating intracellular signaling. Receptor activation stimulates adenylyl cyclase, increasing cyclic AMP production and triggering protein kinase A phosphorylation cascades. PKA activation enhances growth hormone gene transcription and protein synthesis within pituitary somatotrophs.\n\nThe short half-life of the No DAC form produces GH release in pulses, potentially avoiding receptor desensitization associated with continuous stimulation. Released GH stimulates hepatic production of IGF-1, a key mediator of GH's anabolic effects.",
    researchSources: [
      { citation: "Teichman SL, et al. \"Prolonged stimulation of growth hormone and insulin-like growth factor I secretion by CJC-1295.\" Journal of Clinical Endocrinology & Metabolism. 2006;91(3):799-805.", pubmedId: "16352683" },
      { citation: "Alba M, et al. \"Once-daily administration of CJC-1295 normalizes growth in the GHRH knockout mouse.\" American Journal of Physiology. 2006;291(6):E1290-1294.", pubmedId: "16822960" },
      { citation: "Ionescu M, Frohman LA. \"Pulsatile secretion of growth hormone persists during continuous stimulation by CJC-1295.\" Journal of Clinical Endocrinology & Metabolism. 2006;91(12):4792-4797.", pubmedId: "17018654" },
      { citation: "Jetté L, et al. \"Human growth hormone-releasing factor albumin bioconjugates activate the GRF receptor.\" Endocrinology. 2005;146(7):3052-3058.", pubmedId: "15817659" }
    ]
  },
  "epithalon": {
    name: "Epithalon",
    slug: "epithalon",
    aliases: "Epitalon, Epithalone, AEDG Peptide",
    categories: ["Anti-Aging", "Sleep", "Immune"],
    overview: "Epithalon is a synthetic tetrapeptide with the sequence Ala-Glu-Asp-Gly (AEDG). Developed at the St. Petersburg Institute of Bioregulation and Gerontology, it was synthesized based on a compound found in the pineal gland. Research has focused primarily on its effects on telomerase activity and cellular aging markers.",
    researchPoints: [
      "Potential to activate telomerase, the enzyme that protects chromosome ends",
      "May help cells divide beyond their normal limit",
      "Studied for possible melatonin and sleep cycle restoration",
      "Potential antioxidant and anti-aging properties"
    ],
    protocols: { amount: "5-10 mg/day", frequency: "Once daily", duration: "10-20 day cycles, repeated 2-3x/year", vialSizes: "10mg, 50mg" },
    mechanism: "Epithalon is a tetrapeptide (molecular formula C₁₄H₂₂N₄O₉) that has been studied for over 25 years. Its proposed mechanisms involve telomerase regulation and pineal gland function.\n\nResearch demonstrated Epithalon induces telomerase activity, the enzyme responsible for maintaining and elongating telomeres—the protective caps at chromosome ends that shorten with each cell division. Studies showed Epithalon extended the proliferative potential of cells from passage 34 to passage 44, surpassing the typical Hayflick limit for cellular division.\n\nStudies indicate Epithalon interacts with specific DNA sequences (ATTTG, ATTTC) present in the telomerase gene promoter region, potentially influencing gene expression directly. Research also demonstrates restoration of melatonin secretion, affecting circadian rhythm regulation and antioxidant defense mechanisms.\n\nNote: Most Epithalon research originates from Russian institutions. Independent replication outside Russia remains limited.",
    researchSources: [
      { citation: "Khavinson VK, et al. \"Epithalon peptide induces telomerase activity and telomere elongation in human somatic cells.\" Bulletin of Experimental Biology and Medicine. 2003;135(6):590-592.", pubmedId: "12937682" },
      { citation: "Khavinson VK, et al. \"Peptide promotes overcoming of the division limit in human somatic cell.\" Bulletin of Experimental Biology and Medicine. 2004;137(5):503-506." },
      { citation: "Khavinson VK, et al. \"Effect of epitalon on the lifespan increase in Drosophila melanogaster.\" Mechanisms of Ageing and Development. 2000;120(1-3):141-149.", pubmedId: "11087912" },
      { citation: "Anisimov VN, et al. \"Effect of epitalon on biomarkers of aging, life span and spontaneous tumor incidence.\" Biogerontology. 2003;4(4):193-202.", pubmedId: "14501183" }
    ]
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
  const [sourcesOpen, setSourcesOpen] = useState(false);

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

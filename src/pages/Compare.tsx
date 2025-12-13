import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, ChevronsUpDown } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

type Category = "Weight Loss" | "Sleep" | "Cognitive" | "Energy" | "Anti-Aging" | "Immune" | "Recovery";

interface PeptideData {
  name: string;
  slug: string;
  categories: Category[];
  overview: string;
  researchPoints: string[];
  protocols: {
    amount: string;
    frequency: string;
    duration: string;
    vialSizes: string;
  };
}

const peptideData: PeptideData[] = [
  { name: "AOD-9604", slug: "aod-9604", categories: ["Weight Loss"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "BPC-157", slug: "bpc-157", categories: ["Recovery"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "CJC-1295 (No DAC)", slug: "cjc-1295", categories: ["Anti-Aging", "Recovery"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Epithalon", slug: "epithalon", categories: ["Anti-Aging"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "GHK-Cu", slug: "ghk-cu", categories: ["Anti-Aging", "Recovery"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "GHRP-2", slug: "ghrp-2", categories: ["Recovery", "Anti-Aging"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "GHRP-6", slug: "ghrp-6", categories: ["Recovery", "Anti-Aging"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Hexarelin", slug: "hexarelin", categories: ["Recovery", "Anti-Aging"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "IGF-1 LR3", slug: "igf-1-lr3", categories: ["Recovery", "Anti-Aging"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Ipamorelin", slug: "ipamorelin", categories: ["Anti-Aging", "Sleep"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "KPV", slug: "kpv", categories: ["Immune", "Recovery"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "L-Glutathione", slug: "l-glutathione", categories: ["Immune", "Anti-Aging"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Melanotan II", slug: "melanotan-ii", categories: ["Energy"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "MOTS-C", slug: "mots-c", categories: ["Energy", "Weight Loss"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "NAD+", slug: "nad", categories: ["Energy", "Anti-Aging", "Cognitive"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "PT-141", slug: "pt-141", categories: ["Energy"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Retatrutide", slug: "retatrutide", categories: ["Weight Loss"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Selank", slug: "selank", categories: ["Cognitive", "Immune"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Semaglutide", slug: "semaglutide", categories: ["Weight Loss"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Semax", slug: "semax", categories: ["Cognitive", "Energy"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Sermorelin", slug: "sermorelin", categories: ["Anti-Aging", "Sleep"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "SS-31", slug: "ss-31", categories: ["Energy", "Anti-Aging"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "TB-500", slug: "tb-500", categories: ["Recovery"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Tesamorelin", slug: "tesamorelin", categories: ["Weight Loss", "Anti-Aging"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Tesofensine", slug: "tesofensine", categories: ["Weight Loss", "Cognitive"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Thymosin Alpha-1", slug: "thymosin-alpha-1", categories: ["Immune"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
  { name: "Tirzepatide", slug: "tirzepatide", categories: ["Weight Loss"], overview: "Brief beginner-friendly description coming soon.", researchPoints: ["Research point 1", "Research point 2", "Research point 3"], protocols: { amount: "Placeholder", frequency: "Placeholder", duration: "Placeholder", vialSizes: "Placeholder" } },
];

const sortedPeptides = [...peptideData].sort((a, b) => a.name.localeCompare(b.name));

interface PeptideComboboxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  excludeSlug?: string;
}

function PeptideCombobox({ value, onChange, placeholder, excludeSlug }: PeptideComboboxProps) {
  const [open, setOpen] = useState(false);

  const selectedPeptide = peptideData.find((p) => p.slug === value);
  const availablePeptides = excludeSlug 
    ? sortedPeptides.filter((p) => p.slug !== excludeSlug)
    : sortedPeptides;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between h-12 text-left font-normal"
        >
          {selectedPeptide ? selectedPeptide.name : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search peptides..." />
          <CommandList>
            <CommandEmpty>No peptide found.</CommandEmpty>
            <CommandGroup>
              {availablePeptides.map((peptide) => (
                <CommandItem
                  key={peptide.slug}
                  value={peptide.name}
                  onSelect={() => {
                    onChange(peptide.slug);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === peptide.slug ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {peptide.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function ComparisonRow({ label, value1, value2 }: { label: string; value1: React.ReactNode; value2: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 border-b border-border">
      <div className="p-4 bg-muted/30 font-medium text-foreground">{label}</div>
      <div className="p-4 border-l border-border">{value1}</div>
      <div className="p-4 border-l border-border">{value2}</div>
    </div>
  );
}

function MobileComparisonCard({ peptide, index }: { peptide: PeptideData; index: number }) {
  return (
    <div className="card-section">
      <h3 className="text-lg font-semibold text-foreground mb-4">{peptide.name}</h3>
      
      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Categories</p>
          <div className="flex flex-wrap gap-1">
            {peptide.categories.map((cat) => (
              <span key={cat} className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-1">Overview</p>
          <p className="text-foreground">{peptide.overview}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-1">Research Summary</p>
          <ul className="list-disc list-inside text-foreground">
            {peptide.researchPoints.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-muted/50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">Amount</p>
            <p className="font-medium text-foreground">{peptide.protocols.amount}</p>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">Frequency</p>
            <p className="font-medium text-foreground">{peptide.protocols.frequency}</p>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">Duration</p>
            <p className="font-medium text-foreground">{peptide.protocols.duration}</p>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">Vial Sizes</p>
            <p className="font-medium text-foreground">{peptide.protocols.vialSizes}</p>
          </div>
        </div>

        <Link to={`/peptides/${peptide.slug}`}>
          <Button variant="outline" className="w-full">
            View {peptide.name} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function Compare() {
  const [searchParams] = useSearchParams();
  const [peptide1Slug, setPeptide1Slug] = useState(searchParams.get("p1") || "");
  const [peptide2Slug, setPeptide2Slug] = useState(searchParams.get("p2") || "");

  const peptide1 = useMemo(() => peptideData.find((p) => p.slug === peptide1Slug), [peptide1Slug]);
  const peptide2 = useMemo(() => peptideData.find((p) => p.slug === peptide2Slug), [peptide2Slug]);

  const bothSelected = peptide1 && peptide2;

  return (
    <div className="page-container">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Compare Peptides</h1>
          <p className="text-muted-foreground">View two peptides side by side</p>
        </div>

        {/* Selection Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <PeptideCombobox
            value={peptide1Slug}
            onChange={setPeptide1Slug}
            placeholder="Select first peptide"
            excludeSlug={peptide2Slug}
          />
          <PeptideCombobox
            value={peptide2Slug}
            onChange={setPeptide2Slug}
            placeholder="Select second peptide"
            excludeSlug={peptide1Slug}
          />
        </div>

        {/* Empty State */}
        {!bothSelected && (
          <div className="card-section text-center py-12">
            <p className="text-muted-foreground">
              Select two peptides above to compare their research profiles.
            </p>
          </div>
        )}

        {/* Desktop Comparison Table */}
        {bothSelected && (
          <>
            <div className="hidden md:block card-section overflow-hidden mb-6">
              {/* Header Row */}
              <div className="grid grid-cols-3 border-b border-border bg-muted/50">
                <div className="p-4"></div>
                <div className="p-4 border-l border-border font-semibold text-foreground text-lg">
                  {peptide1.name}
                </div>
                <div className="p-4 border-l border-border font-semibold text-foreground text-lg">
                  {peptide2.name}
                </div>
              </div>

              <ComparisonRow
                label="Categories"
                value1={
                  <div className="flex flex-wrap gap-1">
                    {peptide1.categories.map((cat) => (
                      <span key={cat} className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                        {cat}
                      </span>
                    ))}
                  </div>
                }
                value2={
                  <div className="flex flex-wrap gap-1">
                    {peptide2.categories.map((cat) => (
                      <span key={cat} className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                        {cat}
                      </span>
                    ))}
                  </div>
                }
              />

              <ComparisonRow
                label="Overview"
                value1={<p className="text-muted-foreground">{peptide1.overview}</p>}
                value2={<p className="text-muted-foreground">{peptide2.overview}</p>}
              />

              <ComparisonRow
                label="Research Summary"
                value1={
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {peptide1.researchPoints.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                }
                value2={
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {peptide2.researchPoints.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                }
              />

              <ComparisonRow
                label="Amount"
                value1={<span className="text-foreground">{peptide1.protocols.amount}</span>}
                value2={<span className="text-foreground">{peptide2.protocols.amount}</span>}
              />

              <ComparisonRow
                label="Frequency"
                value1={<span className="text-foreground">{peptide1.protocols.frequency}</span>}
                value2={<span className="text-foreground">{peptide2.protocols.frequency}</span>}
              />

              <ComparisonRow
                label="Duration"
                value1={<span className="text-foreground">{peptide1.protocols.duration}</span>}
                value2={<span className="text-foreground">{peptide2.protocols.duration}</span>}
              />

              <div className="grid grid-cols-3">
                <div className="p-4 bg-muted/30 font-medium text-foreground">Vial Sizes</div>
                <div className="p-4 border-l border-border text-foreground">{peptide1.protocols.vialSizes}</div>
                <div className="p-4 border-l border-border text-foreground">{peptide2.protocols.vialSizes}</div>
              </div>
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden md:flex gap-4 mb-8">
              <Link to={`/peptides/${peptide1.slug}`} className="flex-1">
                <Button variant="outline" className="w-full">
                  View {peptide1.name} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to={`/peptides/${peptide2.slug}`} className="flex-1">
                <Button variant="outline" className="w-full">
                  View {peptide2.name} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden space-y-4 mb-8">
              <MobileComparisonCard peptide={peptide1} index={1} />
              <MobileComparisonCard peptide={peptide2} index={2} />
            </div>
          </>
        )}

        {/* Disclaimer */}
        <p className="text-sm text-muted-foreground text-center">
          For research and educational purposes only.
        </p>
      </main>

      <Footer />
    </div>
  );
}

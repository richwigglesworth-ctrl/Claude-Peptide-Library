import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, AlertTriangle, HelpCircle, Droplet } from "lucide-react";
import { SyringeSelector } from "@/components/calculator/SyringeSelector";
import { OptionButtons } from "@/components/calculator/OptionButtons";
import { SyringeVisual } from "@/components/calculator/SyringeVisual";
import { WaterInfoModal } from "@/components/calculator/WaterInfoModal";
import { SyringeInfoModal } from "@/components/calculator/SyringeInfoModal";
import { HelpTooltip } from "@/components/HelpTooltip";

const Index = () => {
  // Syringe selection
  const [selectedSyringe, setSelectedSyringe] = useState<number>(0.5);
  
  // Peptide amount
  const [peptideAmount, setPeptideAmount] = useState<number>(10);
  const [customPeptide, setCustomPeptide] = useState<string>("");
  const [isPeptideCustom, setIsPeptideCustom] = useState(false);
  
  // Water amount
  const [waterAmount, setWaterAmount] = useState<number>(1);
  const [customWater, setCustomWater] = useState<string>("");
  const [isWaterCustom, setIsWaterCustom] = useState(false);
  
  // Desired dose
  const [desiredDose, setDesiredDose] = useState<number>(500);
  const [customDose, setCustomDose] = useState<string>("");
  const [isDoseCustom, setIsDoseCustom] = useState(false);
  
  // Modal state
  const [isWaterModalOpen, setIsWaterModalOpen] = useState(false);
  const [isSyringeModalOpen, setIsSyringeModalOpen] = useState(false);

  // Get effective values
  const effectivePeptide = isPeptideCustom ? parseFloat(customPeptide) || 0 : peptideAmount;
  const effectiveWater = isWaterCustom ? parseFloat(customWater) || 0 : waterAmount;
  const effectiveDose = isDoseCustom ? parseFloat(customDose) || 0 : desiredDose;

  // Calculate results
  const concentration = effectiveWater > 0 ? effectivePeptide / effectiveWater : 0;
  const doseInMg = effectiveDose / 1000;
  const drawMl = concentration > 0 ? doseInMg / concentration : 0;
  const units = drawMl * 100;
  
  // Check if dose exceeds syringe capacity
  const maxUnits = selectedSyringe * 100;
  const exceedsSyringe = units > maxUnits;

  const handlePeptideSelect = (value: number | "custom") => {
    if (value === "custom") {
      setIsPeptideCustom(true);
    } else {
      setIsPeptideCustom(false);
      setPeptideAmount(value);
    }
  };

  const handleWaterSelect = (value: number | "custom") => {
    if (value === "custom") {
      setIsWaterCustom(true);
    } else {
      setIsWaterCustom(false);
      setWaterAmount(value);
    }
  };

  const handleDoseSelect = (value: number | "custom") => {
    if (value === "custom") {
      setIsDoseCustom(true);
    } else {
      setIsDoseCustom(false);
      setDesiredDose(value);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Beginner Banner */}
        <div className="bg-accent rounded-xl p-4">
          <p className="text-foreground">
            First time with peptides?{" "}
            <Link 
              to="/reconstitute" 
              className="text-primary font-medium inline-flex items-center gap-1 hover:underline"
            >
              Start with our step-by-step guide
              <ArrowRight size={16} />
            </Link>
          </p>
        </div>

        {/* Desktop Two-Column Layout / Mobile Single Column */}
        <div className="grid grid-cols-1 lg:grid-cols-[35%_1fr] gap-6 lg:gap-8">
          {/* Left Column - Syringe Selection */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-lg font-semibold text-foreground">
                1. Select Your Syringe
              </h2>
              <button
                onClick={() => setIsSyringeModalOpen(true)}
                className="text-xs text-primary hover:underline"
              >
                Not sure?
              </button>
            </div>
            <SyringeSelector 
              selected={selectedSyringe} 
              onSelect={setSelectedSyringe} 
            />
          </section>

          {/* Right Column - Dose Configuration */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-4">
              2. Configure Dose Details
            </h2>
            
            <div className="space-y-6">
              {/* Peptide Vial Quantity */}
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 flex items-center justify-center flex-shrink-0">
                  <img src="/images/peptide-vial.png" alt="Peptide vial" className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center">
                    <h3 className="font-medium text-foreground text-sm">Peptide Vial Quantity</h3>
                    <HelpTooltip content="The total amount of peptide in your vial. Check the label - typically printed in mg." />
                  </div>
                  <OptionButtons
                    options={[
                      { label: "5 mg", value: 5 },
                      { label: "10 mg", value: 10 },
                      { label: "15 mg", value: 15 },
                      { label: "20 mg", value: 20 },
                      { label: "Custom", value: "custom" },
                    ]}
                    selected={isPeptideCustom ? "custom" : peptideAmount}
                    onSelect={handlePeptideSelect}
                  />
                  {isPeptideCustom && (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={customPeptide}
                        onChange={(e) => setCustomPeptide(e.target.value)}
                        className="w-20 px-3 py-1.5 border border-border rounded-lg text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                        placeholder="0"
                        min="0"
                        step="0.1"
                      />
                      <span className="text-muted-foreground text-sm">mg</span>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground">mg = milligrams</p>
                </div>
              </div>

              {/* Bacteriostatic Water Added */}
              <div className="flex items-start gap-4">
                <div className="w-14 h-16 flex items-center justify-center flex-shrink-0">
                  <img src="/images/bac-water-bottle.png" alt="Bacteriostatic water" className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-medium text-foreground text-sm">Bacteriostatic Water Added</h3>
                    <HelpTooltip content="Sterile water with 0.9% benzyl alcohol that prevents bacteria growth. Do not use regular water." />
                    <button
                      onClick={() => setIsWaterModalOpen(true)}
                      className="text-xs text-primary hover:underline"
                    >
                      Not sure?
                    </button>
                  </div>
                  <OptionButtons
                    options={[
                      { label: "1 ml", value: 1 },
                      { label: "2 ml", value: 2 },
                      { label: "3 ml", value: 3 },
                      { label: "5 ml", value: 5 },
                      { label: "Custom", value: "custom" },
                    ]}
                    selected={isWaterCustom ? "custom" : waterAmount}
                    onSelect={handleWaterSelect}
                  />
                  {isWaterCustom && (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={customWater}
                        onChange={(e) => setCustomWater(e.target.value)}
                        className="w-20 px-3 py-1.5 border border-border rounded-lg text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                        placeholder="0"
                        min="0"
                        step="0.1"
                      />
                      <span className="text-muted-foreground text-sm">ml</span>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground">ml = milliliters</p>
                </div>
              </div>

              {/* Desired Dose */}
              <div className="flex items-start gap-4">
                <div className="w-14 h-16 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                  <Droplet className="w-7 h-7 text-primary/50" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="font-medium text-foreground text-sm">Desired Dose</h3>
                  <OptionButtons
                    options={[
                      { label: "250 mcg", value: 250 },
                      { label: "500 mcg", value: 500 },
                      { label: "1000 mcg", value: 1000 },
                      { label: "Custom", value: "custom" },
                    ]}
                    selected={isDoseCustom ? "custom" : desiredDose}
                    onSelect={handleDoseSelect}
                  />
                  {isDoseCustom && (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={customDose}
                        onChange={(e) => setCustomDose(e.target.value)}
                        className="w-20 px-3 py-1.5 border border-border rounded-lg text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                        placeholder="0"
                        min="0"
                        step="1"
                      />
                      <span className="text-muted-foreground text-sm">mcg</span>
                    </div>
                  )}
                  <div className="text-xs text-primary flex gap-3 items-center">
                    <p>500 mcg = 0.5 mg</p>
                    <p>1000 mcg = 1 mg</p>
                    <HelpTooltip content="mcg = micrograms. There are 1000 mcg in 1 mg." />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Warning State */}
        {exceedsSyringe && effectiveDose > 0 && effectiveWater > 0 && effectivePeptide > 0 && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex items-start gap-3">
            <AlertTriangle className="text-destructive flex-shrink-0 mt-0.5" size={20} />
            <p className="text-destructive text-sm">
              Your dose requires more than your syringe can hold. Select a larger syringe or add more bacteriostatic water.
            </p>
          </div>
        )}

        {/* Results Section */}
        <section className="card-section">
          <div className="hidden md:flex justify-end mb-4">
            <Link 
              to="/reconstitute"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary bg-accent border border-primary/20 rounded-full hover:bg-primary/10 transition-colors"
            >
              <HelpCircle size={14} />
              Need a Tutorial?
            </Link>
          </div>
          
          <div className="mb-8 text-center">
            {effectiveDose > 0 && effectiveWater > 0 && effectivePeptide > 0 ? (
              <>
                <p className="text-xl md:text-2xl text-foreground mb-2">
                  To have a dose of <span className="font-semibold">{effectiveDose} mcg</span>
                </p>
                <p className="text-4xl md:text-5xl font-bold text-primary inline-flex items-center justify-center gap-1">
                  Pull to {units.toFixed(1)} Units
                  <HelpTooltip content="Units are the marks on an insulin syringe. 100 units = 1 ml." />
                </p>
              </>
            ) : (
              <p className="text-muted-foreground">
                Configure your dose details above to see results.
              </p>
            )}
          </div>
          
          {effectiveDose > 0 && effectiveWater > 0 && effectivePeptide > 0 && (
            <>
              <SyringeVisual 
                syringeSize={selectedSyringe} 
                units={Math.min(units, maxUnits)} 
              />

              <p className="text-xs text-muted-foreground text-center mt-4">
                Visual representation. Ensure you read your specific syringe markings carefully.
              </p>
            </>
          )}
          
          {/* Mobile Tutorial Button */}
          <Link 
            to="/reconstitute"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-primary bg-accent border border-primary/20 rounded-xl hover:bg-primary/10 transition-colors md:hidden"
          >
            <HelpCircle size={16} />
            Need a Tutorial?
          </Link>
        </section>
      </div>

      <WaterInfoModal 
        isOpen={isWaterModalOpen} 
        onClose={() => setIsWaterModalOpen(false)} 
      />
      <SyringeInfoModal 
        isOpen={isSyringeModalOpen} 
        onClose={() => setIsSyringeModalOpen(false)} 
      />
    </Layout>
  );
};

export default Index;

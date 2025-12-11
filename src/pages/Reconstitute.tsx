import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Droplets, Lightbulb, AlertCircle } from "lucide-react";
import { useState } from "react";
import { HelpTooltip } from "@/components/HelpTooltip";

const Step5Content = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="space-y-3">
      <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
        <li>Pull back the syringe plunger to fill it with air (same amount as water you'll add)</li>
        <li>Push the needle into the bacteriostatic water vial</li>
        <li>Push the air into the vial</li>
        <li>Turn the vial upside down</li>
        <li>Pull back the plunger slowly until you have the correct amount</li>
        <li>Remove the needle</li>
      </ol>
      
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-primary" />
            <span className="font-medium text-foreground text-sm">Syringe not filling?</span>
          </div>
          <ChevronDown 
            className={`w-4 h-4 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          />
        </button>
        
        {isOpen && (
          <div className="mt-3 pt-3 border-t border-primary/20 text-sm text-muted-foreground space-y-2">
            <p>If the liquid won't come out, you need more air in the vial.</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Remove the needle from the vial</li>
              <li>Pull back the plunger to fill the syringe with air</li>
              <li>Insert the needle back into the vial</li>
              <li>Push the air in</li>
              <li>Try drawing again</li>
            </ol>
            <p className="text-muted-foreground/80">
              Vials are vacuum-sealed. Air creates pressure that pushes the liquid out.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
const steps = [
  {
    number: 1,
    title: "What You'll Need",
    content: (
      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
        <li>Your peptide vial (contains powder)</li>
        <li>
          Bacteriostatic water (BAC water)
          <HelpTooltip content="Sterile water with 0.9% benzyl alcohol that prevents bacteria growth." />
        </li>
        <li>Alcohol wipes</li>
        <li>A syringe for mixing</li>
      </ul>
    ),
  },
  {
    number: 2,
    title: "Wash Your Hands",
    content: (
      <p className="text-muted-foreground">
        Wash your hands with soap and water. Dry them completely. This keeps bacteria away from your peptides.
      </p>
    ),
  },
  {
    number: 3,
    title: "Remove the Caps",
    content: (
      <div className="space-y-3">
        <p className="text-muted-foreground">
          Both your peptide vial and your bacteriostatic water vial have plastic caps on top. Pop these off. Underneath you'll see a rubber stopper
          <HelpTooltip content="The rubber top that stays on the vial. The needle goes through this - do not remove it." />
          {" "}- this is where the needle goes through.
        </p>
        <p className="font-medium text-foreground bg-accent px-3 py-2 rounded-lg">
          Do not remove the rubber stopper. Only remove the plastic cap.
        </p>
      </div>
    ),
  },
  {
    number: 4,
    title: "Clean the Rubber Stoppers",
    content: (
      <div className="space-y-3">
        <p className="text-muted-foreground">
          Take an alcohol wipe and clean the top of <strong className="text-foreground">both</strong> rubber stoppers:
        </p>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
          <li>Wipe the top of your peptide vial</li>
          <li>Wipe the top of your bacteriostatic water vial</li>
        </ul>
        <p className="text-muted-foreground">
          Let them air dry for a few seconds. This kills any germs.
        </p>
      </div>
    ),
  },
  {
    number: 5,
    title: "Draw the Bacteriostatic Water",
    content: <Step5Content />,
  },
  {
    number: 6,
    title: "Add Water to Your Peptide Vial",
    content: (
      <div className="space-y-3">
        <p className="font-medium text-primary">Go slow. This is the most important step.</p>
        <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
          <li>Push the needle into your peptide vial</li>
          <li><strong className="text-foreground">Aim at the inside wall of the vial - not directly at the powder</strong></li>
          <li>Push the plunger very slowly</li>
          <li>Let the water trickle down the side</li>
        </ol>
        <p className="font-medium text-foreground bg-destructive/10 text-destructive px-3 py-2 rounded-lg">
          Do not squirt water directly onto the powder. Peptides are fragile.
        </p>
      </div>
    ),
  },
  {
    number: 7,
    title: "Let It Dissolve",
    content: (
      <div className="space-y-3">
        <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
          <li>Remove the needle</li>
          <li><strong className="text-foreground">Do not shake</strong></li>
          <li>Gently swirl in small circles if needed</li>
          <li>Set it down and wait 5-10 minutes</li>
          <li>The powder should dissolve into a clear liquid</li>
        </ol>
        <p className="text-muted-foreground bg-accent px-3 py-2 rounded-lg">
          <strong className="text-foreground">Still see powder?</strong> Wait longer. Gently swirl again. Most dissolve within 10-30 minutes.
        </p>
      </div>
    ),
  },
  {
    number: 8,
    title: "Store Your Peptide",
    content: (
      <div className="space-y-3">
        <p className="text-muted-foreground">
          Once mixed with water, your peptide <strong className="text-foreground">must be refrigerated.</strong>
        </p>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
          <li>Store in the refrigerator (not freezer)</li>
          <li>Keep away from light</li>
          <li>Lasts 3-4 weeks in the fridge</li>
          <li>Unmixed powder can be stored much longer</li>
        </ul>
      </div>
    ),
  },
  {
    number: 9,
    title: "You're Ready",
    content: (
      <div className="space-y-3">
        <p className="text-muted-foreground">
          Your peptide is now reconstituted and ready to use.
        </p>
        <p className="text-muted-foreground">When it's time to take your dose:</p>
        <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
          <li>Clean the rubber stopper with an alcohol wipe</li>
          <li>Use the calculator to find how many units to draw</li>
          <li>
            Draw your dose
            <span className="block text-sm text-muted-foreground/80 mt-0.5 ml-5">
              (If liquid won't draw out, add more air to the vial - same as Step 5)
            </span>
          </li>
          <li>Inject as directed</li>
        </ol>
      </div>
    ),
  },
];

const WhySection = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const explanationText = "Your peptide comes as a powder. It needs to be mixed with bacteriostatic water before you can use it. This process is called reconstitution. Once mixed, your peptide becomes a liquid you can draw into a syringe.";
  
  return (
    <div className="bg-accent border border-primary/20 rounded-xl p-5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Lightbulb className="w-4 h-4 text-primary" />
          </div>
          <h2 className="font-semibold text-foreground">Why do I need to do this?</h2>
        </div>
        <ChevronDown 
          className={`w-5 h-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      {isOpen && (
        <p className="text-muted-foreground mt-4 pl-11">
          {explanationText}
        </p>
      )}
    </div>
  );
};

const WaterAmountCallout = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="bg-accent border border-primary/20 rounded-xl p-5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Droplets className="w-4 h-4 text-primary" />
          </div>
          <h2 className="font-semibold text-foreground">How Much Water Should I Add?</h2>
        </div>
        <ChevronDown 
          className={`w-5 h-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      
      {isOpen && (
        <div className="space-y-4 mt-4">
          <div className="space-y-3 pl-11">
            <p className="text-muted-foreground">A simple rule: match your vial size.</p>
            
            <ul className="space-y-1 text-muted-foreground">
              <li><strong className="text-foreground">5 mg vial</strong> → add 0.5 ml water</li>
              <li><strong className="text-foreground">10 mg vial</strong> → add 1 ml water</li>
              <li><strong className="text-foreground">20 mg vial</strong> → add 2 ml water</li>
            </ul>
            
            <p className="text-muted-foreground">
              You don't have to do it this way, but it makes the math easier.
            </p>
            
            <div className="space-y-1 text-muted-foreground">
              <p><strong className="text-foreground">Less water</strong> = stronger = smaller injection</p>
              <p><strong className="text-foreground">More water</strong> = weaker = larger injection</p>
            </div>
          </div>
          
          <div className="pl-11">
            <Link 
              to="/" 
              className="text-primary text-sm font-medium inline-flex items-center gap-1 hover:underline"
            >
              Use the Calculator to double-check
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

const Reconstitute = () => {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            How to Reconstitute Peptides
          </h1>
          <p className="text-muted-foreground">
            A step-by-step guide for beginners
          </p>
        </header>

        {/* Why Section */}
        <WhySection />

        {/* Steps 1-4 */}
        <div className="space-y-4">
          {steps.slice(0, 4).map((step) => (
            <div key={step.number} className="card-section">
              {/* Mobile: number + title inline, content full width below */}
              <div className="md:hidden space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                </div>
                <div>{step.content}</div>
              </div>
              
              {/* Desktop: original side-by-side layout */}
              <div className="hidden md:flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {step.number}
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  {step.content}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Water Amount Callout */}
        <WaterAmountCallout />

        {/* Steps 5-9 */}
        <div className="space-y-4">
          {steps.slice(4).map((step) => (
            <div key={step.number} className="card-section">
              {/* Mobile: number + title inline, content full width below */}
              <div className="md:hidden space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                </div>
                <div>{step.content}</div>
              </div>
              
              {/* Desktop: original side-by-side layout */}
              <div className="hidden md:flex items-start gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {step.number}
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  {step.content}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Links */}
        <div className="space-y-3 pt-4">
          <Link 
            to="/" 
            className="block w-full p-4 bg-primary text-primary-foreground text-center font-medium rounded-xl hover:bg-primary/90 transition-colors"
          >
            Calculate Dosage
          </Link>
          <Link 
            to="/supplies" 
            className="block w-full p-4 bg-card border border-border text-foreground text-center font-medium rounded-xl hover:bg-muted transition-colors"
          >
            View Supplies
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default Reconstitute;

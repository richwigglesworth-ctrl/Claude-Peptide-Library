import { Layout } from "@/components/Layout";
import { ArrowRight } from "lucide-react";

const supplies = [
  {
    name: "Insulin Syringes",
    description: "Used for mixing and drawing solution. Commonly used: 1 ml (100 unit) syringes with 29-31 gauge needles.",
    link: "#",
    image: "/images/insulin-syringes.png",
  },
  {
    name: "Bacteriostatic Water",
    description: "Sterile water with 0.9% benzyl alcohol that prevents bacteria growth. Do not use regular water or saline.",
    link: "#",
    image: "/images/bacteriostatic-water.png",
  },
  {
    name: "Alcohol Wipes",
    description: "Used to sterilize vial tops before each use. Standard 70% isopropyl alcohol prep pads work well.",
    link: "#",
    image: "/images/alcohol-wipes.png",
  },
];

const Supplies = () => {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Just Supplies
          </h1>
          <p className="text-muted-foreground">
            Everything required to reconstitute and prepare your peptides for research
          </p>
          <p className="text-sm text-muted-foreground/70 mt-2">
            For research purposes only
          </p>
        </header>

        {/* Supply Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {supplies.map((supply) => (
            <div key={supply.name} className="card-section flex flex-col">
              {/* Product Image */}
              <div className="w-full h-40 bg-muted rounded-lg mb-4 overflow-hidden">
                <img 
                  src={supply.image} 
                  alt={supply.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Content */}
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {supply.name}
              </h3>
              <p className="text-muted-foreground text-sm flex-1 mb-4">
                {supply.description}
              </p>
              
              {/* Link */}
              <a 
                href={supply.link}
                className="text-primary text-sm font-medium inline-flex items-center gap-1 hover:underline"
              >
                Shop Now
                <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Supplies;

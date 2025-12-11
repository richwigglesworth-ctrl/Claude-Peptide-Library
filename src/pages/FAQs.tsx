import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Search, ChevronDown } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSection {
  title: string;
  faqs: FAQ[];
}

const faqData: FAQSection[] = [
  {
    title: "Getting Started",
    faqs: [
      {
        question: "What does \"reconstitute\" mean?",
        answer: "Reconstituting means mixing peptide powder with bacteriostatic water to create a solution. Peptides typically come as freeze-dried powder and need to be mixed before use."
      },
      {
        question: "What supplies do I need?",
        answer: "You'll need: your peptide vial, bacteriostatic water (BAC water), alcohol wipes, insulin syringes, and a sharps container for disposal. Check our Supplies page for links."
      },
      {
        question: "Can I use regular water instead of bacteriostatic water?",
        answer: "No. Bacteriostatic water contains 0.9% benzyl alcohol which prevents bacteria from growing. Regular water or saline will allow bacteria to grow and contaminate the solution within days."
      }
    ]
  },
  {
    title: "Mixing & Water",
    faqs: [
      {
        question: "How much water should I add to my peptide?",
        answer: "A common approach is to match your vial size:\n• 5 mg vial → add 0.5 ml water\n• 10 mg vial → add 1 ml water\n• 20 mg vial → add 2 ml water\n\nYou can add more or less - this just makes the math easier."
      },
      {
        question: "Does it matter how much water I add?",
        answer: "The amount of water changes your concentration, not your peptide amount. More water = weaker concentration = you'll need to draw more liquid. Less water = stronger concentration = smaller volume. The total peptide amount stays the same."
      },
      {
        question: "Can I add more water later if I added too little?",
        answer: "Yes, you can add more bacteriostatic water to an already-reconstituted vial. Recalculate your concentration using the new total water amount."
      },
      {
        question: "Why do I need to put air into the vial first?",
        answer: "Adding air creates positive pressure inside the vial, which makes it easier to draw the liquid out. Without air, you'll work against a vacuum."
      },
      {
        question: "Why should I aim the water at the vial wall?",
        answer: "Peptides are fragile molecules. Directing water onto the powder can damage them. Letting the water trickle down the side is gentler and helps preserve the peptide's integrity."
      }
    ]
  },
  {
    title: "Measuring & Syringes",
    faqs: [
      {
        question: "What do \"units\" mean on a syringe?",
        answer: "Units are the measurement marks on an insulin syringe. A standard 1 ml insulin syringe has 100 units. So 10 units = 0.1 ml, 50 units = 0.5 ml, etc."
      },
      {
        question: "What size syringe is commonly used?",
        answer: "0.5 ml (50 unit) or 1 ml (100 unit) insulin syringes with 29-31 gauge needles are commonly used for peptide research."
      },
      {
        question: "Can I use the same syringe to mix and draw?",
        answer: "It's possible, but using separate syringes is common practice. The needle dulls each time it punctures a rubber stopper."
      },
      {
        question: "What if my amount is more than my syringe can hold?",
        answer: "Either use a larger syringe, or add more bacteriostatic water to dilute your peptide further. This lowers the concentration so your amount fits in the syringe."
      },
      {
        question: "How do I read the syringe correctly?",
        answer: "Hold your syringe at eye level with the needle pointing up. The flat bottom edge of the plunger should align with your target number on the scale."
      }
    ]
  },
  {
    title: "Storage",
    faqs: [
      {
        question: "How do I store reconstituted peptide?",
        answer: "Once reconstituted, store peptides in the refrigerator (not freezer). Keep away from light. Most peptides remain stable for 3-4 weeks refrigerated after mixing."
      },
      {
        question: "How long does reconstituted peptide last?",
        answer: "Most reconstituted peptides remain stable for 3-4 weeks in the refrigerator. Some are more stable than others. When in doubt, mix smaller amounts more frequently."
      },
      {
        question: "Can I store unmixed peptide powder?",
        answer: "Yes. Unmixed peptide powder can be stored in the refrigerator for months, or in the freezer for longer. Do not freeze peptides after they've been mixed with water."
      },
      {
        question: "Can I travel with peptides?",
        answer: "Keep them cold during transport. Use an insulated bag with ice packs. Reconstituted peptides should not remain at room temperature for extended periods."
      }
    ]
  },
  {
    title: "Troubleshooting",
    faqs: [
      {
        question: "Why isn't my syringe filling up?",
        answer: "Vials are vacuum-sealed, which creates resistance. You need to add air to create pressure. Remove the needle, pull back the plunger to fill it with air, reinsert the needle, push the air into the vial, then try drawing again. The air creates pressure that pushes the liquid out."
      },
      {
        question: "What if my peptide won't dissolve?",
        answer: "Be patient. Some peptides take 10-30 minutes to fully dissolve. Gently swirl (don't shake) every few minutes. If it still won't dissolve after 30 minutes, there may be an issue with the peptide."
      },
      {
        question: "What if I see particles or floaters in my vial?",
        answer: "Small bubbles are normal and will settle. But if you see particles, cloudiness, or anything floating that won't dissolve, do not use the solution. This could indicate contamination or a degraded peptide."
      },
      {
        question: "What if my peptide looks cloudy after mixing?",
        answer: "The solution should be clear. Cloudiness can indicate contamination, improper storage, or a degraded peptide. Do not use cloudy solution."
      },
      {
        question: "I accidentally shook my vial. Is it ruined?",
        answer: "Likely not, but avoid shaking in the future. Gentle swirling is fine. Vigorous shaking can damage some peptides through excessive agitation."
      },
      {
        question: "What if I see bubbles when drawing solution?",
        answer: "Small bubbles can be removed by holding the syringe needle-up, tapping the side to move bubbles to the top, then gently pushing the plunger until a small drop appears at the needle tip."
      },
      {
        question: "I forgot to refrigerate my peptide overnight. Is it still good?",
        answer: "It depends on how long and the temperature. A few hours at room temperature is usually fine. Extended time in a warm environment may have degraded the peptide. When in doubt, don't use it."
      }
    ]
  }
];

const FAQs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openItem, setOpenItem] = useState<string | null>(null);

  const filteredSections = faqData.map(section => ({
    ...section,
    faqs: section.faqs.filter(
      faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.faqs.length > 0);

  const handleToggle = (id: string) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground">
            Quick answers to common questions
          </p>
          <p className="text-sm text-muted-foreground/70 mt-2">
            For research and educational purposes only
          </p>
        </header>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* FAQ Sections */}
        <div className="space-y-6">
          {filteredSections.length > 0 ? (
            filteredSections.map((section) => (
              <div key={section.title} className="space-y-3">
                <h2 className="text-lg font-semibold text-foreground">
                  {section.title}
                </h2>
                <div className="space-y-2">
                  {section.faqs.map((faq, index) => {
                    const itemId = `${section.title}-${index}`;
                    const isOpen = openItem === itemId;
                    
                    return (
                      <div
                        key={itemId}
                        className="border border-border rounded-xl overflow-hidden bg-card"
                      >
                        <button
                          onClick={() => handleToggle(itemId)}
                          className="w-full flex items-center justify-between p-4 text-left"
                        >
                          <span className="font-medium text-foreground pr-4">
                            {faq.question}
                          </span>
                          <ChevronDown
                            size={20}
                            className={`text-muted-foreground flex-shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4">
                            <p className="text-muted-foreground whitespace-pre-line">
                              {faq.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No questions found matching "{searchQuery}"
            </p>
          )}
        </div>

        {/* Still have questions? */}
        <div className="text-center py-6 border-t border-border">
          <p className="text-foreground mb-2">Still have questions?</p>
          <a
            href="#"
            className="text-primary font-medium hover:underline"
          >
            Contact us
          </a>
        </div>
      </div>
    </Layout>
  );
};

export default FAQs;

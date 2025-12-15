export type Category = "Weight Loss" | "Sleep" | "Cognitive" | "Energy" | "Anti-Aging" | "Immune" | "Recovery" | "Sexual Health" | "Growth Hormone";

export interface ResearchSource {
  citation: string;
  pubmedId?: string;
}

export interface PeptideData {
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

export const peptideData: Record<string, PeptideData> = {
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
    aliases: "Copper Peptide, Copper Tripeptide-1, Glycyl-L-Histidyl-L-Lysine Copper",
    categories: ["Anti-Aging", "Recovery"],
    overview: "GHK-Cu is a naturally occurring copper-binding tripeptide found in human blood, saliva, and urine. First isolated from human plasma in 1973, levels decline significantly with age—from about 200 ng/ml at age 20 to 80 ng/ml by age 60. Research has focused on its role in wound healing, tissue repair, and skin regeneration.",
    researchPoints: [
      "Potential to stimulate collagen, elastin, and glycosaminoglycan production",
      "May accelerate wound healing and tissue repair",
      "Studied for anti-wrinkle and skin firming properties",
      "Potential anti-inflammatory and antioxidant effects"
    ],
    protocols: { amount: "1-2 mg/day (injection) or topical application", frequency: "Once daily", duration: "4-12 weeks", vialSizes: "50mg, 200mg" },
    mechanism: "GHK-Cu is a tripeptide with the sequence Glycine-Histidine-Lysine bound to a copper ion. The peptide was discovered when researchers noticed that liver tissue from older individuals functioned more like younger tissue when exposed to blood from younger donors.\n\nGHK-Cu works through multiple mechanisms. It attracts immune cells and fibroblasts to injury sites, directly stimulating cells to produce collagen, elastin, and proteoglycans—key structural components of skin and connective tissue. The copper ion serves as a cofactor for enzymes involved in tissue remodeling.\n\nResearch shows GHK-Cu also modulates the activity of metalloproteinases and their inhibitors, helping remove damaged tissue while promoting new tissue formation. Gene studies indicate it can influence the expression of over 4,000 human genes, many related to tissue repair and antioxidant defense.",
    researchSources: [
      { citation: "Regenerative and Protective Actions of the GHK-Cu Peptide", pubmedId: "29986520" },
      { citation: "GHK Peptide as a Natural Modulator of Multiple Cellular Pathways", pubmedId: "26236730" },
      { citation: "The Human Tri-Peptide GHK and Tissue Remodeling", pubmedId: "18644225" },
      { citation: "Skin Regenerative and Anti-Cancer Actions of Copper Peptides" }
    ]
  },
  "ghrp-2": {
    name: "GHRP-2",
    slug: "ghrp-2",
    aliases: "Growth Hormone Releasing Peptide-2, Pralmorelin, KP-102",
    categories: ["Anti-Aging", "Recovery", "Energy"],
    overview: "GHRP-2 is a synthetic hexapeptide that stimulates growth hormone release by binding to the ghrelin receptor (GHS-R1a). Developed in the 1990s, it is considered one of the most potent growth hormone secretagogues in its class and has been extensively studied for its effects on GH secretion and appetite.",
    researchPoints: [
      "Potential to significantly increase natural growth hormone release",
      "May stimulate appetite and food intake",
      "Studied for possible muscle-protective effects",
      "Works synergistically with GHRH for enhanced GH release"
    ],
    protocols: { amount: "100-300 mcg per dose", frequency: "2-3 times daily", duration: "8-12 weeks", vialSizes: "5mg, 10mg" },
    mechanism: "GHRP-2 (sequence: D-Ala-D-β-Nal-Ala-Trp-D-Phe-Lys-NH₂) is a synthetic ghrelin mimetic that binds to the Growth Hormone Secretagogue Receptor 1a (GHS-R1a) in the pituitary gland and hypothalamus.\n\nUnlike GHRH which works through the cAMP pathway, GHRP-2 activates the phospholipid/protein kinase C pathway and mobilizes intracellular calcium. This different mechanism allows GHRP-2 to work synergistically with GHRH—when combined, they produce GH release greater than either alone.\n\nGHRP-2 also binds to receptors in areas of the brain that control appetite, which explains its ability to stimulate hunger. Research indicates it may also have direct effects on muscle tissue through GHS-R1a receptors, independent of growth hormone elevation.",
    researchSources: [
      { citation: "Growth Hormone-Releasing Peptide (GHRP)", pubmedId: "9893708" },
      { citation: "Growth Hormone-Releasing Peptides: Clinical and Basic Aspects", pubmedId: "8950613" },
      { citation: "GHRP-2 Increases Food Intake in Healthy Men", pubmedId: "15699539" },
      { citation: "Cytoprotective Effects of Synthetic GHRPs", pubmedId: "28469491" }
    ]
  },
  "ghrp-6": {
    name: "GHRP-6",
    slug: "ghrp-6",
    aliases: "Growth Hormone Releasing Peptide-6, Growth Hormone Releasing Hexapeptide, SKF-110679",
    categories: ["Anti-Aging", "Recovery", "Energy"],
    overview: "GHRP-6 is a synthetic hexapeptide and one of the first growth hormone releasing peptides developed. It stimulates GH release through the ghrelin receptor and has been studied for both its endocrine effects and its potential protective properties on various tissues including the heart.",
    researchPoints: [
      "Potential to increase growth hormone secretion",
      "May stimulate appetite more strongly than other GHRPs",
      "Studied for possible heart and tissue protective effects",
      "Works synergistically with GHRH to amplify GH release"
    ],
    protocols: { amount: "100-300 mcg per dose", frequency: "2-3 times daily", duration: "8-12 weeks", vialSizes: "5mg, 10mg" },
    mechanism: "GHRP-6 (sequence: His-D-Trp-Ala-Trp-D-Phe-Lys-NH₂) stimulates growth hormone release through mechanisms distinct from GHRH. It binds to two different receptors: the GHS-R1a (ghrelin receptor) and CD36 (a scavenger receptor).\n\nThrough GHS-R1a activation, GHRP-6 triggers phosphatidylinositol turnover and protein kinase C activation, leading to GH release from pituitary somatotrophs. The peptide requires endogenous GHRH for maximum effect—studies show blocking GHRH significantly reduces GHRP-6's ability to release GH.\n\nGHRP-6 has a notable effect on appetite stimulation, stronger than GHRP-2, due to its activation of hypothalamic feeding centers. Research has also explored its binding to CD36 receptors, which activates prosurvival pathways (PI-3K/AKT) and may contribute to tissue protective effects.",
    researchSources: [
      { citation: "Growth Hormone-Releasing Peptides", pubmedId: "9186261" },
      { citation: "GHRP-6 Stimulates Phosphatidylinositol Turnover", pubmedId: "7772238" },
      { citation: "GHRP-6 Requires Endogenous GHRH for Maximal GH Stimulation", pubmedId: "9543138" },
      { citation: "GHRP-6 Prevents Doxorubicin-Induced Myocardial Damage", pubmedId: "38873418" }
    ]
  },
  "hexarelin": {
    name: "Hexarelin",
    slug: "hexarelin",
    aliases: "Examorelin, HEX",
    categories: ["Anti-Aging", "Recovery", "Energy"],
    overview: "Hexarelin is a synthetic hexapeptide growth hormone secretagogue known for being one of the most potent GH releasers in its class. Beyond its endocrine effects, hexarelin has been extensively studied for its direct effects on heart tissue, acting through both the ghrelin receptor and a specific cardiac receptor (CD36).",
    researchPoints: [
      "Potential for strong growth hormone release",
      "Studied extensively for heart-protective properties",
      "May help protect heart tissue from damage",
      "Potential effects independent of growth hormone"
    ],
    protocols: { amount: "100-200 mcg per dose", frequency: "2-3 times daily", duration: "8-12 weeks (note: may cause desensitization with prolonged use)", vialSizes: "2mg, 5mg" },
    mechanism: "Hexarelin is a synthetic hexapeptide that binds to both the GHS-R1a (ghrelin receptor) and CD36, a scavenger receptor found in heart tissue. This dual receptor binding gives hexarelin unique properties compared to other GHRPs.\n\nAt the pituitary level, hexarelin stimulates GH release through the same mechanisms as other GHRPs—activating protein kinase C and calcium signaling. However, hexarelin's binding to cardiac CD36 receptors triggers independent protective pathways.\n\nResearch demonstrates hexarelin activates prosurvival signaling (PI-3K/AKT), reduces oxidative stress, and inhibits cell death pathways in heart tissue. These effects occur even in the absence of growth hormone, suggesting direct cardiac action. Studies show hexarelin is about 10 times more potent than ghrelin in terms of receptor activation.\n\nNote: Hexarelin may cause receptor desensitization with continuous use, potentially reducing effectiveness over time.",
    researchSources: [
      { citation: "The Cardiovascular Action of Hexarelin", pubmedId: "25278975" },
      { citation: "Growth Hormone-Independent Cardioprotective Effects of Hexarelin", pubmedId: "10465272" },
      { citation: "Identification of a New Growth Hormone-Releasing Peptide Receptor in the Heart", pubmedId: "10532947" },
      { citation: "Hexarelin Protects Cardiomyocytes From Ischemia/Reperfusion Injury", pubmedId: "28321024" }
    ]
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
    name: "MOTS-c",
    slug: "mots-c",
    aliases: "Mitochondrial Open Reading Frame of the 12S rRNA Type-c, Mitochondrial-Derived Peptide MOTS-c",
    categories: ["Anti-Aging", "Energy", "Weight Loss"],
    overview: "MOTS-c is a 16-amino acid peptide encoded by the mitochondrial genome within the 12S rRNA gene. Discovered in 2015, it represents a paradigm shift in understanding mitochondrial function—revealing that mitochondria can produce hormone-like signals that regulate metabolism throughout the body. MOTS-c levels decline with age and increase naturally during exercise.",
    researchPoints: [
      "Potential to improve insulin sensitivity and metabolic function",
      "Studied as an exercise mimetic—may replicate some exercise benefits",
      "May enhance physical capacity and exercise performance",
      "Potential to support healthy aging and metabolic homeostasis"
    ],
    protocols: { amount: "5-10 mg per dose", frequency: "3-5 times weekly", duration: "4-12 weeks", vialSizes: "5mg, 10mg" },
    mechanism: "MOTS-c is translated exclusively in the cytoplasm from mitochondrial RNA that has been exported from the mitochondria. Under resting conditions, MOTS-c localizes to mitochondria, but during metabolic stress it translocates to the nucleus where it can regulate gene expression.\n\nResearch shows MOTS-c targets skeletal muscle metabolism and can regulate over 175 nuclear genes related to metabolism and proteostasis. It influences the folate cycle and de novo purine biosynthesis pathway, affecting AMPK activation. Studies in mice demonstrate that MOTS-c treatment improves physical capacity at all ages—young, middle-aged, and old—and can enhance metabolic fitness even when treatment begins late in life.\n\nIn humans, exercise increases endogenous MOTS-c expression approximately 12-fold in skeletal muscle, suggesting it may be part of the beneficial signaling cascade that occurs during physical activity. MOTS-c levels have been found to decline with age and are lower in individuals with obesity and type 2 diabetes.",
    researchSources: [
      { citation: "MOTS-c is an Exercise-Induced Mitochondrial-Encoded Regulator of Age-Dependent Physical Decline", pubmedId: "33473109" },
      { citation: "The Mitochondrial-Derived Peptide MOTS-c Promotes Metabolic Homeostasis", pubmedId: "25738459" },
      { citation: "MOTS-c: A Novel Mitochondrial-Derived Peptide Regulating Muscle and Fat Metabolism", pubmedId: "27216708" },
      { citation: "Mitochondrial-Derived Peptides and Exercise", pubmedId: "34520826" }
    ]
  },
  "nad": {
    name: "NAD+",
    slug: "nad",
    aliases: "Nicotinamide Adenine Dinucleotide, NAD",
    categories: ["Anti-Aging", "Energy"],
    overview: "NAD+ is a coenzyme found in all living cells that is essential for hundreds of metabolic processes. It plays critical roles in energy production, DNA repair, and cellular signaling. NAD+ levels decline significantly with age—by as much as 50% between young adulthood and middle age—which has made NAD+ supplementation a major focus of longevity research.",
    researchPoints: [
      "Potential to support cellular energy production and metabolism",
      "May support healthy aging and longevity pathways",
      "Studied for DNA repair and sirtuin enzyme activation",
      "Potential to improve mitochondrial function"
    ],
    protocols: { amount: "50-250 mg per dose (as NAD+ or precursors NMN/NR)", frequency: "Once daily", duration: "8-12 weeks or ongoing", vialSizes: "50mg, 100mg, 500mg (injectable); various oral forms" },
    mechanism: "NAD+ serves as a coenzyme in redox reactions essential for cellular energy production through glycolysis and the electron transport chain. Beyond energy metabolism, NAD+ is consumed by several important enzyme families including sirtuins (SIRT1-7), PARPs (poly ADP-ribose polymerases), and CD38.\n\nSirtuins are NAD+-dependent enzymes that regulate metabolism, inflammation, DNA repair, and stress resistance—processes central to healthy aging. When NAD+ levels decline, sirtuin activity decreases, potentially contributing to age-related dysfunction. PARPs use NAD+ for DNA repair, which is crucial for maintaining genomic stability.\n\nResearch demonstrates that NAD+ levels decline with age in multiple tissues. Supplementation with NAD+ precursors like nicotinamide mononucleotide (NMN) or nicotinamide riboside (NR) has been shown to elevate NAD+ levels in humans. Clinical trials have shown these supplements are well-tolerated and can successfully raise blood NAD+ concentrations, though research on functional outcomes in humans is still developing.",
    researchSources: [
      { citation: "NAD+ Metabolism and Its Roles in Cellular Processes During Ageing", pubmedId: "33353981" },
      { citation: "Chronic Nicotinamide Mononucleotide Supplementation Elevates Blood NAD+ Levels", pubmedId: "35927255" },
      { citation: "NAD+ Biosynthesis, Aging, and Disease", pubmedId: "29211057" },
      { citation: "Dietary Supplementation With NAD+-Boosting Compounds in Humans", pubmedId: "37068054" }
    ]
  },
  "pe-22-28": {
    name: "PE-22-28",
    slug: "pe-22-28",
    aliases: "Spadin Analog, Mini-Spadin",
    categories: ["Cognitive", "Anti-Aging"],
    overview: "PE-22-28 is a synthetic 7-amino acid peptide derived from Spadin, a naturally occurring peptide in the body. It was developed as a more potent and stable version of Spadin for research into mood and cognitive function. PE-22-28 works by blocking TREK-1 potassium channels, a novel target that has been linked to mood regulation.",
    researchPoints: [
      "Potential mood-supporting and antidepressant-like effects",
      "May promote neurogenesis (new neuron formation)",
      "Studied for faster onset of action compared to traditional approaches",
      "Potential cognitive enhancement properties"
    ],
    protocols: { amount: "50-200 mcg per dose", frequency: "Once daily", duration: "2-4 weeks", vialSizes: "5mg, 10mg" },
    mechanism: "PE-22-28 is a shortened analog of Spadin, which was discovered as a naturally occurring peptide released during the processing of the sortilin receptor. The original Spadin (PE 12-28) was found to block TREK-1 potassium channels, and PE-22-28 was developed to improve upon its properties.\n\nTREK-1 is a two-pore domain potassium channel highly expressed in brain regions involved in mood regulation, including the prefrontal cortex, hippocampus, and dorsal raphe nucleus. Research has shown that mice lacking TREK-1 display a depression-resistant phenotype, similar to the effects of antidepressant treatment.\n\nPE-22-28 displays approximately 300-500 times higher affinity for TREK-1 compared to the original Spadin (IC50 of 0.12 nM vs 40-60 nM). In research models, PE-22-28 demonstrated antidepressant-like effects within 4 days of treatment—much faster than traditional compounds that typically require weeks to show effects. Studies also show it promotes hippocampal neurogenesis and increases serotonin neuron activity without the side effects associated with blocking other TREK-1 functions.",
    researchSources: [
      { citation: "Shortened Spadin Analogs Display Better TREK-1 Inhibition and Antidepressant Activity", pubmedId: "28955242" },
      { citation: "Spadin, a Sortilin-Derived Peptide Targeting TREK-1 Channels", pubmedId: "20405001" },
      { citation: "Spadin as a New Antidepressant: Absence of TREK-1-Related Side Effects", pubmedId: "21807005" },
      { citation: "Fighting Against Depression with TREK-1 Blockers: A Focus on Spadin", pubmedId: "30291907" }
    ]
  },
  "pt-141": {
    name: "PT-141",
    slug: "pt-141",
    aliases: "Bremelanotide, Vyleesi",
    categories: ["Sexual Health"],
    overview: "PT-141 (Bremelanotide) is a synthetic peptide derived from Melanotan II that acts on melanocortin receptors in the brain. Unlike other treatments that work on the vascular system, PT-141 works through the central nervous system to influence sexual desire and arousal. It received FDA approval in 2019 for hypoactive sexual desire disorder in premenopausal women.",
    researchPoints: [
      "Potential to increase sexual desire and arousal",
      "Works through central nervous system pathways",
      "Studied in both men and women for sexual function",
      "May benefit those who don't respond to other approaches"
    ],
    protocols: { amount: "1-2 mg per dose", frequency: "As needed, at least 45 minutes before activity", duration: "As needed (not recommended more than once in 24 hours or more than 8 doses per month)", vialSizes: "10mg" },
    mechanism: "PT-141 is the carboxylated metabolite of Melanotan II and acts as an agonist at melanocortin receptors, particularly MC3R and MC4R, which are expressed primarily in the central nervous system. The MC4R receptor in the medial preoptic area of the hypothalamus appears to be the primary target relevant to sexual function.\n\nUnlike PDE5 inhibitors that work on blood flow, PT-141 works through brain pathways. When administered, it activates melanocortin signaling in the hypothalamus, which influences dopaminergic and oxytocinergic pathways involved in sexual arousal and desire.\n\nClinical trials demonstrated that PT-141 increased desire, arousal, and satisfaction in women with hypoactive sexual desire disorder. In men, studies have shown it can induce erections even in those who did not respond to sildenafil. Common side effects include nausea, flushing, and headache, which are typically transient.",
    researchSources: [
      { citation: "Bremelanotide for Female Sexual Dysfunctions in Premenopausal Women", pubmedId: "31141934" },
      { citation: "Melanocortin Receptor Agonists and Antagonists: Discovery, Development and Therapeutic Applications", pubmedId: "16719540" },
      { citation: "Bremelanotide: New Drug for Hypoactive Sexual Desire Disorder", pubmedId: "31313573" },
      { citation: "PT-141: A Melanocortin Agonist for the Treatment of Sexual Dysfunction", pubmedId: "17162580" }
    ]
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
    aliases: "TP-7, Selanc",
    categories: ["Cognitive", "Anti-Aging"],
    overview: "Selank is a synthetic heptapeptide (Thr-Lys-Pro-Arg-Pro-Gly-Pro) developed by the Institute of Molecular Genetics in Russia. It is derived from tuftsin, a naturally occurring immunomodulatory peptide found in the body. Selank has been approved in Russia for the treatment of anxiety and as a nootropic, offering anxiolytic effects comparable to benzodiazepines but without sedation or addiction potential.",
    researchPoints: [
      "Potential anxiolytic (anti-anxiety) effects without sedation",
      "May enhance cognitive function and memory",
      "Studied for nootropic and neuroprotective properties",
      "Potential immunomodulatory effects"
    ],
    protocols: { amount: "250-500 mcg per dose", frequency: "1-3 times daily", duration: "2-4 weeks", vialSizes: "5mg, 10mg" },
    mechanism: "Selank exerts its effects through multiple mechanisms involving the GABAergic, serotonergic, and dopaminergic neurotransmitter systems. Research suggests that one of its primary anti-anxiety mechanisms involves allosteric modulation of GABA-A receptors, similar to benzodiazepines but without causing dependence or sedation.\n\nStudies show that Selank influences the expression of over 45 genes involved in neurotransmission within the first hour after administration. It has been shown to rapidly elevate brain-derived neurotrophic factor (BDNF) expression in the hippocampus, which supports neuroplasticity and cognitive function.\n\nClinical trials in patients with generalized anxiety disorder showed anxiolytic effects comparable to the benzodiazepine medazepam, but Selank also demonstrated antiasthenic and psychostimulant properties not seen with traditional anxiolytics. Research also indicates Selank modulates enkephalin levels and may protect against ethanol-induced memory impairment by regulating BDNF in the hippocampus and prefrontal cortex.",
    researchSources: [
      { citation: "Peptide-Based Anxiolytics: Molecular Aspects of Selank Biological Activity", pubmedId: "30255741" },
      { citation: "Selank Administration Affects Expression of GABAergic Neurotransmission Genes", pubmedId: "26793293" },
      { citation: "Efficacy of Selank in Therapy of Generalized Anxiety Disorders", pubmedId: "18454096" },
      { citation: "Selank Protects Against Ethanol-Induced Memory Impairment", pubmedId: "31625062" }
    ]
  },
  "semaglutide": {
    name: "Semaglutide",
    slug: "semaglutide",
    aliases: "Ozempic, Wegovy, Rybelsus",
    categories: ["Weight Loss"],
    overview: "Semaglutide is a glucagon-like peptide-1 (GLP-1) receptor agonist that has revolutionized the treatment of type 2 diabetes and obesity. Originally developed for diabetes management, it gained widespread attention for its significant weight loss effects. Semaglutide is FDA-approved and available as both injectable (Ozempic, Wegovy) and oral (Rybelsus) formulations.",
    researchPoints: [
      "Significant weight reduction—up to 15% of body weight in studies",
      "Improved blood sugar control and insulin sensitivity",
      "May reduce cardiovascular risk factors",
      "Appetite suppression and increased satiety"
    ],
    protocols: { amount: "0.25-2.4 mg per dose (escalating)", frequency: "Once weekly (injectable) or once daily (oral)", duration: "Ongoing treatment", vialSizes: "Multi-dose pens (0.25mg, 0.5mg, 1mg, 2.4mg)" },
    mechanism: "Semaglutide mimics the action of the naturally occurring incretin hormone GLP-1, which is released from the intestines after eating. It binds to GLP-1 receptors throughout the body, producing multiple effects that benefit metabolism and weight management.\n\nIn the pancreas, semaglutide stimulates glucose-dependent insulin secretion while suppressing glucagon release, which helps control blood sugar. In the brain, it acts on the hypothalamus to reduce appetite and increase feelings of fullness. It also slows gastric emptying, which prolongs satiety after meals.\n\nThe STEP clinical trials demonstrated that semaglutide 2.4 mg weekly produced average weight loss of approximately 15% over 68 weeks in people with obesity. The SELECT trial showed that semaglutide also reduces cardiovascular events in people with obesity and established cardiovascular disease, even without diabetes. Common side effects include nausea, which typically diminishes over time with dose escalation.",
    researchSources: [
      { citation: "Semaglutide, a GLP-1 Receptor Agonist with Cardiovascular Benefits", pubmedId: "34973226" },
      { citation: "Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes", pubmedId: "37952131" },
      { citation: "Weight Loss and Maintenance with GLP-1 Receptor Agonists", pubmedId: "33977495" },
      { citation: "Oral Semaglutide: The First Ingestible GLP-1 Receptor Agonist", pubmedId: "34576096" }
    ]
  },
  "semax": {
    name: "Semax",
    slug: "semax",
    aliases: "ACTH(4-7)-PGP, Semax Peptide",
    categories: ["Cognitive", "Anti-Aging"],
    overview: "Semax is a synthetic heptapeptide (Met-Glu-His-Phe-Pro-Gly-Pro) derived from the 4-10 fragment of adrenocorticotropic hormone (ACTH). Developed in Russia, it is approved there for treatment of stroke, cognitive disorders, and immune support. Semax is on the Russian List of Vital & Essential Drugs and has been extensively studied for its nootropic and neuroprotective properties.",
    researchPoints: [
      "Potential cognitive enhancement and memory improvement",
      "May support neuroprotection and brain recovery",
      "Studied for increasing BDNF levels in the brain",
      "Potential to modulate dopamine and serotonin systems"
    ],
    protocols: { amount: "200-600 mcg per dose", frequency: "1-3 times daily", duration: "10-14 days, with breaks", vialSizes: "3mg, 5mg" },
    mechanism: "Semax rapidly increases levels of brain-derived neurotrophic factor (BDNF) and its receptor TrkB in the hippocampus—the brain region critical for memory and learning. A single application can produce a 1.4-fold increase in BDNF protein levels and a 3-fold increase in BDNF mRNA expression.\n\nResearch demonstrates that Semax activates both serotonergic and dopaminergic brain systems. It increases serotonin metabolite (5-HIAA) levels in the striatum and can enhance the effects of dopamine-releasing compounds on locomotor activity. Unlike ACTH itself, Semax lacks hormonal activity and does not affect cortisol levels.\n\nStudies show Semax-treated animals demonstrate a distinct increase in conditioned avoidance reactions, indicating improved learning. The peptide also shows neuroprotective properties in models of cerebral ischemia and has been studied for its potential to affect amyloid-beta aggregation, which is relevant to Alzheimer's disease research.",
    researchSources: [
      { citation: "Semax Regulates BDNF and TrkB Expression in Rat Hippocampus", pubmedId: "16996037" },
      { citation: "Semax Activates Dopaminergic and Serotoninergic Systems in Rodents", pubmedId: "16132106" },
      { citation: "Semax Binds Specifically and Increases BDNF in Rat Basal Forebrain", pubmedId: "16635254" },
      { citation: "Semax Affects Copper-Induced Amyloid Aggregation", pubmedId: "35044740" }
    ]
  },
  "sermorelin": {
    name: "Sermorelin",
    slug: "sermorelin",
    aliases: "GHRH(1-29), Geref, GRF 1-29",
    categories: ["Growth Hormone", "Anti-Aging"],
    overview: "Sermorelin is a synthetic 29-amino acid peptide that represents the biologically active portion of growth hormone-releasing hormone (GHRH). It was FDA-approved in 1997 for diagnosing and treating growth hormone deficiency in children. Unlike synthetic HGH, Sermorelin works by stimulating the pituitary gland to produce and release the body's own growth hormone naturally.",
    researchPoints: [
      "Stimulates natural growth hormone production",
      "May support improved body composition",
      "Potential anti-aging and regenerative effects",
      "Preserves pituitary function and natural GH pulsatility"
    ],
    protocols: { amount: "200-300 mcg per dose", frequency: "Once daily, typically at bedtime", duration: "3-6 months", vialSizes: "3mg, 6mg, 9mg" },
    mechanism: "Sermorelin binds to GHRH receptors on somatotroph cells in the anterior pituitary gland. This activates intracellular signaling cascades—primarily the cAMP pathway—that stimulate both the synthesis and pulsatile release of endogenous growth hormone.\n\nUnlike direct HGH administration, Sermorelin preserves the body's natural feedback mechanisms. Its effects are regulated by somatostatin, the inhibitory hormone that prevents GH overdose. This means Sermorelin stimulates GH release in bursts that mirror natural hormone rhythms, rather than creating the constant elevated levels seen with HGH injections.\n\nResearch shows Sermorelin also stimulates pituitary gene transcription of GH messenger RNA, which may help preserve pituitary reserve and slow the age-related decline of the growth hormone neuroendocrine axis. Studies in elderly subjects demonstrated that Sermorelin can restore more youthful GH secretory dynamics. It was discontinued commercially in 2008 due to manufacturing issues (not safety concerns) but remains available through compounding pharmacies.",
    researchSources: [
      { citation: "Sermorelin: A Review for Diagnosis and Treatment of GH Deficiency", pubmedId: "18031173" },
      { citation: "Sermorelin: A Better Approach to Adult-Onset GH Insufficiency", pubmedId: "19675781" },
      { citation: "Growth Hormone Secretagogues: History and Clinical Development", pubmedId: "32051912" },
      { citation: "Beyond the Androgen Receptor: Role of GH Secretagogues in Body Composition", pubmedId: "32269641" }
    ]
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

// Helper functions
export const getAllPeptides = (): PeptideData[] => {
  return Object.values(peptideData);
};

export const getPeptideBySlug = (slug: string): PeptideData | undefined => {
  return peptideData[slug];
};

export const getPeptidesByCategory = (category: Category): PeptideData[] => {
  return Object.values(peptideData).filter((peptide) =>
    peptide.categories.includes(category)
  );
};

export const getAllCategories = (): Category[] => {
  return ["Weight Loss", "Sleep", "Cognitive", "Energy", "Anti-Aging", "Immune", "Recovery"];
};

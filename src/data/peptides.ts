export type Category = "Weight Loss" | "Sleep" | "Cognitive" | "Energy" | "Anti-Aging" | "Immune" | "Recovery" | "Sexual Health" | "Growth Hormone" | "Gut Health" | "Detoxification";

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
    aliases: "Long R3 IGF-1, Long Arginine 3-IGF-1, LR3-IGF-1",
    categories: ["Growth Hormone", "Recovery"],
    overview: "IGF-1 LR3 is a synthetic, modified version of human insulin-like growth factor 1 (IGF-1). It contains 83 amino acids compared to the 70 amino acids in natural IGF-1, with an arginine substituted for glutamic acid at position 3 and an additional 13 amino acids at the N-terminus. These modifications give IGF-1 LR3 significantly reduced binding to IGF binding proteins (IGFBPs), resulting in greater bioavailability and approximately three times the potency of natural IGF-1.",
    researchPoints: [
      "Significantly more potent than natural IGF-1 with extended activity",
      "May support muscle growth and regeneration",
      "Potential to improve body composition",
      "Studied for effects on protein synthesis and cell proliferation"
    ],
    protocols: { amount: "20-50 mcg per day", frequency: "Once daily or split into multiple administrations", duration: "4-6 weeks, with breaks", vialSizes: "1mg" },
    mechanism: "IGF-1 LR3 works by binding to and activating the IGF-1 receptor (IGF1R) found on cells throughout the body. This receptor activation triggers intracellular signaling cascades that promote cell growth, proliferation, and survival. The key advantage of IGF-1 LR3 over natural IGF-1 is its dramatically reduced affinity for IGF binding proteins.\n\nNormally, over 98% of circulating IGF-1 is bound to IGFBPs, which limit its availability and activity. IGF-1 LR3's structural modifications prevent this binding, allowing it to remain active in the bloodstream for approximately 20-30 hours compared to IGF-1's half-life of 12-15 hours. This extended bioavailability results in approximately 2-3 times greater potency than native IGF-1.\n\nResearch suggests that IGF-1 LR3 stimulates protein synthesis, promotes amino acid uptake into muscle cells, and may act as a myostatin inhibitor to prevent muscle breakdown. Studies have also investigated its role in muscle regeneration following injury, showing that IGF-1 can enhance muscle healing in animal models.",
    researchSources: [
      { citation: "IGF-1 and Its Monitoring in Medical Diagnostic and Sports", pubmedId: "33573246" },
      { citation: "IGF-1 Roles in Skeletal Muscle Growth and Differentiation", pubmedId: "20381487" },
      { citation: "LR3-IGF-I Infusion Stimulates Organ Growth in Guinea Pigs", pubmedId: "7561636" },
      { citation: "Detection of IGF-I Analogs for Antidoping Purposes", pubmedId: "33587816" }
    ]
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
    aliases: "Alpha-MSH (11-13), Lysine-Proline-Valine",
    categories: ["Immune", "Gut Health"],
    overview: "KPV is a naturally occurring tripeptide consisting of three amino acids: lysine, proline, and valine. It represents the C-terminal fragment (amino acids 11-13) of alpha-melanocyte-stimulating hormone (α-MSH). Despite being the smallest active fragment of α-MSH, KPV retains potent anti-inflammatory properties and has shown promise in research for inflammatory bowel disease, wound healing, and antimicrobial applications.",
    researchPoints: [
      "Potent anti-inflammatory effects without immunosuppression",
      "May support gut health and intestinal healing",
      "Studied for antimicrobial properties against bacteria and fungi",
      "Potential wound healing and tissue repair benefits"
    ],
    protocols: { amount: "200-500 mcg per dose", frequency: "1-2 times daily", duration: "4-8 weeks", vialSizes: "5mg, 10mg" },
    mechanism: "KPV exerts its anti-inflammatory effects through a unique mechanism that differs from the parent α-MSH molecule. While α-MSH typically works through melanocortin receptors (particularly MC1R), research indicates that KPV's effects appear to be largely independent of these classical receptor pathways.\n\nStudies show that KPV enters cells through the PepT1 transporter, a peptide transporter expressed in intestinal epithelial cells and immune cells. Once inside cells, KPV inhibits the NF-κB and MAPK inflammatory signaling pathways, which are master regulators of inflammatory gene expression. This results in decreased production of pro-inflammatory cytokines like IL-1β, TNF-α, and IL-8.\n\nIn animal models of inflammatory bowel disease (both DSS colitis and transfer colitis), KPV treatment led to faster recovery, reduced inflammatory infiltrates, and decreased tissue damage. Importantly, KPV also demonstrates antimicrobial activity against pathogens including Staphylococcus aureus and Candida albicans at physiological concentrations, without impairing the immune system's ability to kill pathogens.",
    researchSources: [
      { citation: "KPV Has Anti-Inflammatory Potential in Murine Models of IBD", pubmedId: "18092346" },
      { citation: "PepT1-Mediated KPV Uptake Reduces Intestinal Inflammation", pubmedId: "18061177" },
      { citation: "Alpha-MSH Related Peptides: A New Class of Anti-Inflammatory Drugs", pubmedId: "17934097" },
      { citation: "Antimicrobial Effects of Alpha-MSH Peptides", pubmedId: "10670585" }
    ]
  },
  "l-glutathione": {
    name: "L-Glutathione",
    slug: "l-glutathione",
    aliases: "GSH, Reduced Glutathione, γ-Glutamyl-cysteinyl-glycine",
    categories: ["Detoxification", "Anti-Aging"],
    overview: "Glutathione is a tripeptide composed of three amino acids: glutamate, cysteine, and glycine. Often called the \"master antioxidant,\" it is the most abundant intracellular antioxidant in mammalian cells. Glutathione plays critical roles in protecting cells from oxidative damage, detoxifying harmful substances, supporting immune function, and maintaining cellular health. Levels naturally decline with age and in various disease states.",
    researchPoints: [
      "Primary cellular antioxidant protecting against oxidative stress",
      "Essential for detoxification of xenobiotics and heavy metals",
      "May support immune system function",
      "Potential anti-aging and cellular protection effects"
    ],
    protocols: { amount: "250-500 mg per dose (oral), 200-600 mg (IV)", frequency: "Once daily", duration: "Ongoing or cyclical", vialSizes: "Reduced glutathione, liposomal, IV, or precursors (NAC)" },
    mechanism: "Glutathione functions through multiple interconnected mechanisms. As a direct antioxidant, it neutralizes reactive oxygen species (ROS), reactive nitrogen species, hydroxyl radicals, and lipid peroxides. It also serves as a cofactor for glutathione peroxidases, which detoxify hydrogen peroxide and organic peroxides, and for glutathione S-transferases, which conjugate toxins for elimination.\n\nThe glutathione system operates in a cycle: reduced glutathione (GSH) donates electrons to neutralize free radicals, becoming oxidized glutathione (GSSG) in the process. Glutathione reductase then regenerates GSH using NADPH as a cofactor. The ratio of GSH to GSSG reflects cellular redox status—a higher ratio indicates healthy antioxidant capacity.\n\nGlutathione is also essential for the detoxification of xenobiotics (foreign compounds), heavy metals like mercury, and endogenous toxins. Through the mercapturic acid pathway, glutathione conjugates bind to electrophilic compounds, making them water-soluble for excretion. Additionally, glutathione recycles other antioxidants like vitamins C and E, regenerating them after they neutralize free radicals.",
    researchSources: [
      { citation: "The Antioxidant Glutathione", pubmedId: "36707132" },
      { citation: "Glutathione Synthesis and Its Role in Redox Signaling", pubmedId: "22504020" },
      { citation: "Regulation of Glutathione Synthesis", pubmedId: "18601945" },
      { citation: "Glutathione: Dual Roles in Carcinogenesis and Chemoprevention", pubmedId: "30727890" }
    ]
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
    aliases: "LY3437943, Triple Agonist",
    categories: ["Weight Loss"],
    overview: "Retatrutide is a novel triple receptor agonist developed by Eli Lilly that simultaneously activates three receptors: glucagon-like peptide-1 (GLP-1), glucose-dependent insulinotropic polypeptide (GIP), and glucagon receptors. In clinical trials, retatrutide has demonstrated unprecedented weight loss results—up to 24.2% body weight reduction at 48 weeks—making it potentially the most effective pharmacological weight loss agent studied to date. It is currently in Phase 3 clinical trials.",
    researchPoints: [
      "Unprecedented weight loss—up to 24% in clinical trials",
      "Significant improvements in blood sugar control",
      "May reduce liver fat and improve metabolic parameters",
      "Potential cardiovascular and metabolic benefits"
    ],
    protocols: { amount: "Escalating doses from 1mg to 12mg", frequency: "Once weekly (subcutaneous)", duration: "Ongoing treatment", vialSizes: "Note: Currently investigational—not yet FDA approved" },
    mechanism: "Retatrutide works by activating three distinct receptor systems that work synergistically to reduce body weight and improve metabolic health. Each receptor contributes different but complementary effects:\n\nGLP-1 receptor activation reduces appetite, slows gastric emptying, and enhances glucose-dependent insulin secretion. GIP receptor activation (where retatrutide is approximately 9 times more potent than native GIP) works synergistically with GLP-1 to enhance satiety and improve insulin sensitivity. Glucagon receptor activation increases energy expenditure, promotes fat oxidation in the liver, reduces hepatic lipogenesis, and may enhance lipolysis in adipose tissue.\n\nPhase 2 clinical trials showed remarkable results: participants receiving retatrutide 12mg weekly lost an average of 24.2% of their body weight over 48 weeks, compared to 2.1% with placebo. In people with type 2 diabetes, HbA1c improved by up to 2.2%, with 82% of participants achieving HbA1c ≤6.5%. The side effect profile is similar to other GLP-1 agonists, with gastrointestinal symptoms (nausea, diarrhea, vomiting) being most common, particularly during dose escalation.",
    researchSources: [
      { citation: "Triple-Hormone-Receptor Agonist Retatrutide for Obesity—Phase 2 Trial", pubmedId: "37385280" },
      { citation: "Retatrutide for People with Type 2 Diabetes—Phase 2 Trial", pubmedId: "37385280" },
      { citation: "LY3437943: Novel Triple GLP-1, GIP, Glucagon Receptor Agonist", pubmedId: "36070752" },
      { citation: "Retatrutide Delays Gastric Emptying", pubmedId: "37311727" }
    ]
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
    aliases: "Elamipretide, MTP-131, Bendavia, Szeto-Schiller 31",
    categories: ["Anti-Aging", "Energy"],
    overview: "SS-31 is a synthetic tetrapeptide (D-Arg-Dmt-Lys-Phe-NH2) that selectively targets the inner mitochondrial membrane. Discovered by Hazel Szeto and Peter Schiller, it represents a novel class of mitochondria-targeted therapeutics. SS-31 has been extensively studied in clinical trials for heart failure, Barth syndrome, and other conditions involving mitochondrial dysfunction. Its unique mechanism involves binding to cardiolipin, a phospholipid essential for mitochondrial function.",
    researchPoints: [
      "Targets and protects mitochondrial membranes",
      "May improve cellular energy (ATP) production",
      "Studied for reducing oxidative stress at the source",
      "Potential cardioprotective and neuroprotective effects"
    ],
    protocols: { amount: "0.25-0.5 mg/kg per dose", frequency: "Once daily", duration: "4-8 weeks", vialSizes: "5mg, 10mg" },
    mechanism: "SS-31 is designed to concentrate within mitochondria, specifically targeting the inner mitochondrial membrane where it binds to cardiolipin with high affinity. Cardiolipin is a unique phospholipid that is almost exclusively found in the inner mitochondrial membrane and is essential for proper function of the electron transport chain.\n\nWhen SS-31 binds to cardiolipin, it stabilizes the mitochondrial membrane structure, promotes efficient electron transfer through the respiratory chain complexes, and inhibits cytochrome c peroxidase activity. This prevents cardiolipin peroxidation—a key event in mitochondrial damage during oxidative stress. By protecting cardiolipin, SS-31 helps maintain the cristae membrane structure required for ATP synthesis.\n\nResearch has shown that SS-31 reduces reactive oxygen species (ROS) production at the source, rather than simply scavenging free radicals after they're formed. Clinical trials in Barth syndrome (a mitochondrial cardiolipin disorder) demonstrated improvements in exercise tolerance and heart function. Studies also show SS-31 accelerates ATP recovery after ischemia in kidney and heart tissues.",
    researchSources: [
      { citation: "SS-31 Binds Lipid Bilayers and Modulates Surface Electrostatics", pubmedId: "32273339" },
      { citation: "Mitochondrial-Targeted SS-31 Re-Energizes Ischemic Mitochondria by Interacting with Cardiolipin", pubmedId: "23687356" },
      { citation: "Mitochondrial Protein Interaction Landscape of SS-31", pubmedId: "32554501" },
      { citation: "SS-31 Ameliorates Kidney Disease", pubmedId: "35694206" }
    ]
  },
  "tb-500": {
    name: "TB-500",
    slug: "tb-500",
    aliases: "Thymosin Beta-4, Tβ4, TB4",
    categories: ["Recovery"],
    overview: "TB-500 is a synthetic version of the active region of thymosin beta-4, a naturally occurring 43-amino acid peptide found in high concentrations in blood platelets, wound fluid, and most tissues. Thymosin beta-4 is released by platelets at the site of injury and initiates the repair cascade. TB-500 has been extensively studied for its remarkable wound healing, tissue repair, and anti-inflammatory properties in various animal models and clinical trials.",
    researchPoints: [
      "Accelerates wound healing and tissue repair",
      "May reduce inflammation and scar formation",
      "Studied for promoting angiogenesis (new blood vessel formation)",
      "Potential to enhance flexibility and reduce injury recovery time"
    ],
    protocols: { amount: "2-2.5 mg per dose (loading), 2-2.5 mg weekly (maintenance)", frequency: "Twice weekly during loading (4-6 weeks), then weekly", duration: "8-12 weeks", vialSizes: "2mg, 5mg" },
    mechanism: "TB-500 works through multiple interconnected mechanisms that collectively promote tissue regeneration. Its primary function involves binding to and sequestering actin, a protein fundamental to cell structure and movement. By regulating actin, TB-500 promotes cellular migration—helping cells move efficiently to injury sites.\n\nResearch demonstrates that TB-500 significantly increases keratinocyte and endothelial cell migration, which are essential for wound closure and new blood vessel formation (angiogenesis). In animal studies, TB-500 increased re-epithelialization of full-thickness wounds by 42-61% compared to controls. It also promotes the formation of organized, mature collagen fibers rather than random scar tissue.\n\nTB-500 reduces inflammation by downregulating pro-inflammatory cytokines and suppressing NF-κB activation. It also decreases the number of myofibroblasts in wounds, which are responsible for scar formation and fibrosis. Clinical trials in humans with pressure ulcers and stasis ulcers showed accelerated healing by almost a month compared to standard treatment. Research also shows benefits for corneal healing, cardiac repair after ischemia, and ligament regeneration.",
    researchSources: [
      { citation: "Thymosin Beta-4 Accelerates Wound Healing", pubmedId: "10469335" },
      { citation: "Thymosin Beta-4 Promotes Angiogenesis, Wound Healing, and Hair Follicle Development", pubmedId: "15037013" },
      { citation: "Thymosin Beta-4: A Multi-Functional Regenerative Peptide", pubmedId: "22074294" },
      { citation: "Regenerative Peptide Thymosin Beta-4 in Preclinical and Clinical Models", pubmedId: "23050815" }
    ]
  },
  "tesamorelin": {
    name: "Tesamorelin",
    slug: "tesamorelin",
    aliases: "TH9507, Egrifta, GHRH(1-44)",
    categories: ["Growth Hormone", "Weight Loss", "Anti-Aging"],
    overview: "Tesamorelin is a synthetic 44-amino acid peptide analog of human growth hormone-releasing hormone (GHRH). It was FDA-approved in 2010 for reducing excess visceral adipose tissue in HIV-infected patients with lipodystrophy. Tesamorelin has a hexenoyl moiety attached to the N-terminus that makes it resistant to degradation by the enzyme DPP-4, improving its half-life and efficacy compared to native GHRH.",
    researchPoints: [
      "Significant reduction in visceral (belly) fat—up to 18% in trials",
      "Stimulates natural, pulsatile growth hormone release",
      "May improve body composition and lipid profiles",
      "Potential to reduce liver fat"
    ],
    protocols: { amount: "2 mg per dose", frequency: "Once daily", duration: "6-12 months", vialSizes: "1mg, 2mg" },
    mechanism: "Tesamorelin acts on GHRH receptors in the pituitary gland, stimulating the synthesis and pulsatile release of endogenous growth hormone. This is significant because it preserves the body's natural feedback mechanisms and hormone rhythms, unlike direct growth hormone administration which creates constant elevated levels.\n\nWhen tesamorelin activates pituitary GHRH receptors, it triggers intracellular signaling cascades that stimulate growth hormone production and secretion. The released growth hormone then acts on the liver and other tissues to produce insulin-like growth factor-1 (IGF-1), which mediates many of growth hormone's effects including lipolysis, increased lean mass, and metabolic improvements.\n\nPhase 3 clinical trials demonstrated that tesamorelin reduced visceral adipose tissue by approximately 15-18% over 6 months, with improvements maintained at 12 months. Importantly, it selectively targets visceral fat without affecting subcutaneous fat or causing lipoatrophy. Studies also show reduced liver fat (hepatic steatosis), improved lipid profiles, and enhanced body image without significantly affecting glucose parameters at therapeutic doses.",
    researchSources: [
      { citation: "Metabolic Effects of Tesamorelin in Patients with HIV", pubmedId: "18077812" },
      { citation: "Effects of Tesamorelin in HIV-Infected Patients with Abdominal Fat", pubmedId: "20101189" },
      { citation: "Tesamorelin: A Growth Hormone-Releasing Factor Analogue", pubmedId: "22298602" },
      { citation: "Effects of GHRH on Visceral Fat and Cardiovascular Indices", pubmedId: "25555516" }
    ]
  },
  "tesofensine": {
    name: "Tesofensine",
    slug: "tesofensine",
    aliases: "NS2330, TE",
    categories: ["Weight Loss", "Cognitive"],
    overview: "Tesofensine is a novel triple monoamine reuptake inhibitor originally developed for Parkinson's and Alzheimer's disease. When significant weight loss was observed as a side effect in these trials, development shifted to obesity treatment. Tesofensine inhibits the reuptake of three key neurotransmitters—norepinephrine, dopamine, and serotonin—producing potent appetite suppression. Phase 2 trials showed twice the weight loss of then-available obesity medications.",
    researchPoints: [
      "Significant weight loss—up to 10.6% in clinical trials",
      "Potent appetite suppression through multiple pathways",
      "May improve mood and energy levels",
      "Potential cognitive benefits"
    ],
    protocols: { amount: "0.25-0.5 mg per dose", frequency: "Once daily (oral)", duration: "24+ weeks", vialSizes: "Note: Investigational—not yet FDA approved for obesity" },
    mechanism: "Tesofensine works by blocking the reuptake transporters for norepinephrine, dopamine, and serotonin in the brain. This increases the concentration of these neurotransmitters in the synaptic cleft, enhancing their signaling effects on appetite, satiety, and energy balance.\n\nResearch has identified that tesofensine's appetite-suppressing effects are primarily mediated through alpha-1 adrenoceptor and dopamine D1 receptor stimulation. The compound reverses the low dopamine levels typically seen in obesity, particularly in brain regions associated with reward and food intake (nucleus accumbens and prefrontal cortex). This addresses the reduced dopaminergic activity in obesity that may drive compensatory overeating.\n\nIn a Phase 2 trial, tesofensine produced dose-dependent weight loss of 4.5%, 9.2%, and 10.6% (at 0.25mg, 0.5mg, and 1.0mg doses) compared to 2.0% with placebo over 24 weeks. The 0.5mg dose showed optimal efficacy-to-side-effect ratio, with minimal cardiovascular effects. Tesofensine has a long half-life of approximately 9 days, allowing for once-daily dosing. Common side effects include dry mouth, nausea, and constipation.",
    researchSources: [
      { citation: "Effect of Tesofensine on Bodyweight Loss in Obese Patients", pubmedId: "18950853" },
      { citation: "Tesofensine: A Monoamine Reuptake Inhibitor for Obesity", pubmedId: "19777399" },
      { citation: "Tesofensine Induces Appetite Suppression via Alpha-1 and D1 Pathways", pubmedId: "20200509" },
      { citation: "Tesofensine Reverses Low Forebrain Dopamine in Diet-Induced Obesity", pubmedId: "23932919" }
    ]
  },
  "thymosin-alpha-1": {
    name: "Thymosin Alpha-1",
    slug: "thymosin-alpha-1",
    aliases: "Tα1, Thymalfasin, Zadaxin",
    categories: ["Immune"],
    overview: "Thymosin Alpha-1 is a naturally occurring 28-amino acid peptide originally isolated from the thymus gland. Its synthetic form, thymalfasin, is approved in over 35 countries for treating hepatitis B, hepatitis C, and as a vaccine adjuvant in immunocompromised patients. Thymosin Alpha-1 plays a fundamental role in T-cell maturation and immune system regulation. It has been studied extensively for viral infections, cancer immunotherapy, and as an immune system enhancer.",
    researchPoints: [
      "Enhances immune system function and T-cell activity",
      "May improve response to vaccines in immunocompromised individuals",
      "Studied for antiviral effects against hepatitis B and C",
      "Potential adjunct therapy in cancer treatment"
    ],
    protocols: { amount: "1.6 mg per dose", frequency: "Twice weekly", duration: "6-12 months", vialSizes: "1.6mg, 3.2mg" },
    mechanism: "Thymosin Alpha-1 exerts its immune-modulating effects through multiple mechanisms. It primarily acts by stimulating the maturation and differentiation of T-cells from precursor cells in the thymus into mature CD4+ and CD8+ T-cells. It also directly activates natural killer (NK) cells and enhances the activity of cytotoxic T-lymphocytes.\n\nA key mechanism involves Thymosin Alpha-1's interaction with Toll-like receptors (TLR2, TLR9) on dendritic cells, leading to activation of signaling pathways that stimulate the production of immune-related cytokines including IL-2, interferon-alpha, and interferon-gamma. This enhances both innate and adaptive immune responses while also having anti-inflammatory effects through suppression of IL-1β and TNF-α.\n\nClinical studies in chronic hepatitis B showed response rates of 26-40% with Thymosin Alpha-1 monotherapy, with enhanced effects when combined with interferon. In cancer patients, it has been shown to improve overall survival when used as adjuvant therapy in hepatocellular carcinoma and non-small cell lung cancer. During the COVID-19 pandemic, it was used as an immune modulator in severe cases to help prevent lymphopenia and cytokine storm.",
    researchSources: [
      { citation: "Thymosin Alpha-1: Comprehensive Review of the Literature", pubmedId: "33389448" },
      { citation: "Immune Modulation with Thymosin Alpha-1 Treatment", pubmedId: "27450734" },
      { citation: "Thymosin Alpha-1 in Cancer Therapy", pubmedId: "11137613" },
      { citation: "Thymosin Alpha-1: Broader Applications in Immuno-Oncology", pubmedId: "36871535" }
    ]
  },
  "tirzepatide": {
    name: "Tirzepatide",
    slug: "tirzepatide",
    aliases: "Mounjaro, Zepbound, LY3298176",
    categories: ["Weight Loss"],
    overview: "Tirzepatide is a first-in-class dual agonist that activates both the glucose-dependent insulinotropic polypeptide (GIP) and glucagon-like peptide-1 (GLP-1) receptors. FDA-approved in 2022 for type 2 diabetes (Mounjaro) and 2023 for obesity (Zepbound), tirzepatide has demonstrated unprecedented efficacy in clinical trials with weight loss of up to 22.5% at the highest dose—surpassing all previously approved obesity medications.",
    researchPoints: [
      "Exceptional weight loss—up to 22.5% in clinical trials",
      "Superior blood sugar control in type 2 diabetes",
      "Improves multiple cardiovascular risk factors",
      "May reduce liver fat and improve metabolic health"
    ],
    protocols: { amount: "2.5 mg to 15 mg (escalating doses)", frequency: "Once weekly (subcutaneous)", duration: "Ongoing treatment", vialSizes: "Available Doses: 2.5mg, 5mg, 7.5mg, 10mg, 12.5mg, 15mg" },
    mechanism: "Tirzepatide is a 39-amino acid synthetic peptide designed to activate two incretin hormone receptors simultaneously. It has been engineered with approximately 8-9 times greater potency at the GIP receptor compared to native GIP, while showing slightly reduced but still significant activity at the GLP-1 receptor.\n\nGLP-1 receptor activation reduces appetite, slows gastric emptying, and enhances glucose-dependent insulin secretion. The addition of GIP receptor agonism provides complementary and potentially synergistic effects on energy balance, adipose tissue function, and insulin sensitivity. Research suggests tirzepatide may also exhibit biased signaling at the GLP-1 receptor, favoring cAMP generation over β-arrestin recruitment, which could contribute to its enhanced efficacy.\n\nThe SURMOUNT-1 trial in adults with obesity (without diabetes) showed that tirzepatide 15mg produced average weight loss of 22.5% over 72 weeks, with 63% of participants losing at least 20% of their body weight. The SURPASS trials in type 2 diabetes demonstrated HbA1c reductions of up to 2.3%, with about 30% of patients achieving normoglycemia. Common side effects are gastrointestinal (nausea, diarrhea, vomiting), particularly during dose escalation.",
    researchSources: [
      { citation: "Tirzepatide Once Weekly for Treatment of Obesity (SURMOUNT-1)", pubmedId: "35658024" },
      { citation: "Tirzepatide: Dual GIP/GLP-1 Receptor Co-Agonist for Type 2 Diabetes", pubmedId: "36050763" },
      { citation: "Tirzepatide is an Imbalanced and Biased Dual Receptor Agonist", pubmedId: "32960258" },
      { citation: "Role of Tirzepatide in Management of Type 2 Diabetes (SURPASS Trials)", pubmedId: "33325008" }
    ]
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
  return ["Weight Loss", "Sleep", "Cognitive", "Energy", "Anti-Aging", "Immune", "Recovery", "Sexual Health", "Growth Hormone", "Gut Health", "Detoxification"];
};

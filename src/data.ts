export interface CultivationStep {
  title: string;
  description: string;
}

export interface CultivationTimeline {
  year: string;
  title: string;
  details: string;
  yieldPotential: number; // 0 to 100
}

export interface CultivationData {
  introduction: string;
  climateRequirements: CultivationStep[];
  soilSpacing: CultivationStep[];
  propagation: CultivationStep[];
  upkeep: CultivationStep[];
  timeline: CultivationTimeline[];
}

export interface HarvestProcess {
  step: number;
  title: string;
  description: string;
}

export interface HarvestData {
  introduction: string;
  seasonalityIntro: string;
  harvestMonths: { month: string; isActive: boolean; relativeIntensity: number }[];
  process: HarvestProcess[];
}

export interface GradeSpec {
  grade: string;
  size: string;
  appearance: string;
  marketShare: string;
  premium: string;
  description: string;
  visualSizePx: number; // For pod-size scaling in CSS
}

export interface CultivarSpec {
  name: string;
  growthHabit: string;
  panicles: string;
  diseaseResistance: string;
  bestSuitedFor: string;
  description: string;
}

export interface VarietiesData {
  introduction: string;
  grades: GradeSpec[];
  cultivars: CultivarSpec[];
}

export interface AuctionLedgerTerm {
  term: string;
  meaning: string;
  context: string;
}

export interface HealthBenefit {
  benefit: string;
  description: string;
  scientificReference: string;
}

export const cultivationData: CultivationData = {
  introduction: `Cardamom (*Elettaria cardamomum*), affectionately known as the "Queen of Spices," is a tall, herbaceous perennial of the ginger family (*Zingiberaceae*). It is native to the moist, evergreen forests of the Western Ghats in Southern India—a region that still produces some of the world's most aromatic and premium cardamom. Cultivating this delicate crop is an art of patience, requiring a unique microclimate of high humidity, filtered sunlight, and rich, organic soil.`,
  climateRequirements: [
    {
      title: "Altitude Range",
      description: "Thrives optimally at altitudes between 600m and 1,500m above mean sea level. This high-elevation range ensures the cool, mist-covered nights vital for essential oil development."
    },
    {
      title: "Rainfall & Water",
      description: "Requires a well-distributed annual rainfall of 1,500mm to 4,000mm. It does not tolerate prolonged dry spells; soil must remain consistently moist but never waterlogged."
    },
    {
      title: "Temperature",
      description: "Sustains best within a temperature range of 10°C to 35°C. Intense heat waves or freezing temperatures can kill the plant or prevent flowering."
    },
    {
      title: "Filtered Shade Canopy",
      description: "Grows naturally under forest canopies. It requires 40% to 60% filtered shade. Excessive sunlight scorches the leaves, while deep shade inhibits panicle emergence."
    }
  ],
  soilSpacing: [
    {
      title: "Forest Soil & Organic Matter",
      description: "Thrives in rich, loamy forest soils with a high organic matter content. The soil pH should ideally be slightly acidic, between 5.5 and 6.5."
    },
    {
      title: "Drainage is Critical",
      description: "Cardamom is extremely sensitive to water stagnation. Pits are dug on sloping terraced terrains of hillsides to ensure natural gravity-driven drainage."
    },
    {
      title: "Planting Pit Dimensions",
      description: "Pits of 2x2x2 feet (60x60x60 cm) are dug and filled with a mixture of topsoil and well-rotted compost or cow manure. Spacing is maintained at 6x6 feet or 8x8 feet depending on the cultivar."
    }
  ],
  propagation: [
    {
      title: "Seed Propagation (12-18 Month Nursery)",
      description: "Seeds are harvested from fully ripe pods, washed to remove mucilage, and sown in nursery beds. They require intensive care in nurseries for over a year before they are sturdy enough to be transplanted to the field."
    },
    {
      title: "Rhizome Splitting (Clonal Propagation)",
      description: "An alternate and faster method is splitting mature rhizomes from high-yielding clumps. Each split rhizome should have at least 1-2 growing shoots. Clones establish rapidly and guarantee genetic uniformity in yield."
    }
  ],
  upkeep: [
    {
      title: "Weeding and Mulching",
      description: "Regular weeding is necessary around the plant base. The cleared weeds, along with fallen leaves from forest trees, are piled around the cardamom base as deep mulch to retain moisture."
    },
    {
      title: "Trashing & Pruning",
      description: "Trashing consists of removing dry leaves and old, dried-up pseudostems once or twice a year. This keeps the plantation clean, increases air movement, and reduces pest harbors."
    },
    {
      title: "Nutrient Feed",
      description: "Frequent small applications of compost, neem cake, and organic rock phosphate are preferred. Balanced NPK is provided in pre-monsoon and post-monsoon phases."
    }
  ],
  timeline: [
    {
      year: "Year 1",
      title: "Transplanting & Establishment",
      details: "Seedlings or rhizomes are transplanted to hillsides at the start of the monsoon. Focus is purely on root establishment, moisture regulation, and building canopy shade.",
      yieldPotential: 0
    },
    {
      year: "Year 2",
      title: "Vegetative Growth & Tillering",
      details: "The plant develops multiple pseudostems (tillers). The first panicles (flowering shoots) begin to creep along the ground, but no commercial yield is harvested yet.",
      yieldPotential: 5
    },
    {
      year: "Year 3",
      title: "First Commercial Harvest",
      details: "The first light harvest of green cardamom capsules occurs. Yield is modest but of excellent quality. Capsules are hand-picked in repeated rounds.",
      yieldPotential: 40
    },
    {
      year: "Year 4+",
      title: "Peak Production Phase",
      details: "The plantation reaches full bearing potential. Healthy clumps yield maximum output. This high-productivity phase remains steady for 8 to 10 years with proper upkeep.",
      yieldPotential: 100
    }
  ]
};

export const harvestData: HarvestData = {
  introduction: `Harvesting cardamom is one of the most labor-intensive agricultural processes in the world. Cardamom capsules do not ripen simultaneously; instead, they mature progressively on the panicles over several months. To ensure peak quality, pods cannot be harvested in a single sweep. Laborers must meticulously inspect the forest floor, harvesting only mature capsules by hand-pinching, in repeated rounds throughout the season.`,
  seasonalityIntro: `In the Western Ghats (South India), the primary cardamom harvest spans from July to November, tracking the monsoon wind cycle. Occasional light picking can continue through December and January in mist-heavy tracts.`,
  harvestMonths: [
    { month: "Jan", isActive: false, relativeIntensity: 20 },
    { month: "Feb", isActive: false, relativeIntensity: 5 },
    { month: "Mar", isActive: false, relativeIntensity: 0 },
    { month: "Apr", isActive: false, relativeIntensity: 0 },
    { month: "May", isActive: false, relativeIntensity: 0 },
    { month: "Jun", isActive: false, relativeIntensity: 10 },
    { month: "Jul", isActive: true, relativeIntensity: 60 },
    { month: "Aug", isActive: true, relativeIntensity: 90 },
    { month: "Sep", isActive: true, relativeIntensity: 100 },
    { month: "Oct", isActive: true, relativeIntensity: 85 },
    { month: "Nov", isActive: true, relativeIntensity: 70 },
    { month: "Dec", isActive: false, relativeIntensity: 35 }
  ],
  process: [
    {
      step: 1,
      title: "Hand-Picking",
      description: "Laborers gently lift the creeping panicles and inspect the capsules. Only mature, plump, pale-green pods are pinched off at the pedicel. Immature pods must be left for the next harvesting round, 20-25 days later."
    },
    {
      step: 2,
      title: "Washing & Sorting",
      description: "Immediately after picking, the pods are washed in clean water to remove forest soil and debris. Sorted to remove split capsules, stalks, and leaves before entering the curing kiln."
    },
    {
      step: 3,
      title: "Flue-Heat Curing",
      description: "The fresh capsules, containing ~80% moisture, are spread on wire-mesh racks in airtight curing chambers. Hot air from a wood furnace is circulated through metal pipes (flues) for 18-24 hours at 45°C to 55°C. This rapid drying lowers moisture to below 10%, locking in the vivid green chlorophyll color."
    },
    {
      step: 4,
      title: "Polishing & Grading",
      description: "Cured pods are rubbed gently against wire mesh screens to remove the dried flower calyx and tails. They are then hand-sorted through grading sieves with circular apertures (ranging from 6mm to 8mm+) to categorize them for auction."
    }
  ]
};

export const varietiesData: VarietiesData = {
  introduction: `Commercial green cardamom is sold and traded based on strict, hand-graded trade specifications. Size, weight, color, and chemical composition (essential oil percentage) dictate the market price. Simultaneously, farmers cultivate distinct cultivar groups adapted to their micro-elevations.`,
  grades: [
    {
      grade: "8mm Bold",
      size: "8.0 mm and above",
      appearance: "Extraordinarily large, plump, dark forest green pods with uniform shape.",
      marketShare: "10-15%",
      premium: "Highest (Commanding ~20-30% price premium over base grades)",
      description: "The absolute gold standard of cardamom. Highly sought after in Middle Eastern (Gulf) markets, where visual presentation is paramount for luxury gifting and traditional Arabic coffee preparation.",
      visualSizePx: 56
    },
    {
      grade: "Alleppey Green Extra Bold (AGEB)",
      size: "7.0 mm to 7.9 mm",
      appearance: "Large, robust green pods, highly aromatic with dense seed count.",
      marketShare: "30-35%",
      premium: "Strong Premium",
      description: "An exceptional export-grade cardamom with an intense herbaceous aroma and rich volatile oil content. It represents the perfect balance of visual size and concentrated flavor.",
      visualSizePx: 48
    },
    {
      grade: "Alleppey Green (AG)",
      size: "6.0 mm to 6.9 mm",
      appearance: "Standard size, light-to-medium green pods, highly aromatic.",
      marketShare: "40%",
      premium: "Baseline",
      description: "The workhorse of the export and domestic trade. Possesses excellent flavor and oil concentration. It is widely used in culinary preparations, premium tea blends, and spice extractives.",
      visualSizePx: 40
    },
    {
      grade: "Mixed / Light",
      size: "Under 6.0 mm / Unsorted",
      appearance: "Varying sizes, pale green or brownish pods, contains split or light-weight capsules.",
      marketShare: "15%",
      premium: "Discounted Base",
      description: "Generally traded at a discount. These pods are usually crushed for ground spice blends, garam masala, or steam-distilled to extract the therapeutic cardamom volatile oil.",
      visualSizePx: 32
    }
  ],
  cultivars: [
    {
      name: "Mysore Cultivar",
      growthHabit: "Robust, erect growth, reaching up to 4-5 meters.",
      panicles: "Upright or vertical flowering panicles.",
      diseaseResistance: "Highly adaptable, moderately resistant to leaf rot, but sensitive to extreme drought.",
      bestSuitedFor: "High altitude zones (1,000m to 1,500m) with stable rain.",
      description: "Favored for its bold, elongated capsules that dry to a vibrant green color. Possesses a rich cineole-heavy essential oil profile giving an intense, cool-camphorous punch."
    },
    {
      name: "Malabar Cultivar",
      growthHabit: "Medium growth, sprawling clumps of 2-3 meters.",
      panicles: "Prostrate or trailing panicles creeping along the soil.",
      diseaseResistance: "Hardy, tolerant of soil temperature fluctuations, but vulnerable to heavy fungal sheath blight.",
      bestSuitedFor: "Low-to-medium elevations (600m to 1,000m).",
      description: "An ancient cultivar known for its round, highly sweet, and pale-green pods. The trailing panicle habit requires clean floor management but makes the pods exceptionally easy to inspect and harvest."
    }
  ]
};

export const auctionLedgerTerms: AuctionLedgerTerm[] = [
  {
    term: "Base Price",
    meaning: "The minimum reserve price set by the farmer/seller before the lot goes up for electronic auction.",
    context: "Laying the foundation for bids; ensures farmers do not sell below their cultivation cost."
  },
  {
    term: "Arrivals",
    meaning: "The total volume (in metric tonnes) of cured cardamom brought to the auction floor on a given day.",
    context: "High arrivals during peak harvest (Sept-Oct) typically soften prices unless matched by strong export orders."
  },
  {
    term: "Carry-over Stock",
    meaning: "Unsold cardamom lots from previous auctions or the previous harvest year stored in controlled humidity.",
    context: "Acts as a buffer. High carry-over dampens early-season price rallies."
  },
  {
    term: "Spices Board E-Auction",
    meaning: "The official computer-based trading platform operated by the Spices Board of India in Bodhinayakkanur and Vandanmedu.",
    context: "Ensures transparent, high-speed bidding where registered exporters and domestic buyers compete on graded lots."
  },
  {
    term: "Litre Weight (L.W.)",
    meaning: "The weight of one litre of cardamom pods measured in grams (standard is 350g/L to 450g/L).",
    context: "Direct indicator of pod density and seed maturity. Higher Litre Weight commands immediate premium prices."
  }
];

export const healthBenefits: HealthBenefit[] = [
  {
    benefit: "Digestive Catalyst",
    description: "Traditionally chewed after meals to stimulate bile acid secretion and salivary flow, speeding up digestion and relieving bloating, gas, and intestinal spasms.",
    scientificReference: "Rich in active volatile compounds (terpinene, limonene) that possess carminative properties."
  },
  {
    benefit: "Antioxidant & Cardioprotective",
    description: "Studies suggest cardamom can promote urination, helping to lower blood pressure. It contains compounds that scavenge free radicals, protecting cells from oxidative damage.",
    scientificReference: "Clinically observed to assist in lipid-lowering and moderate blood pressure control."
  },
  {
    benefit: "Oral Hygiene & Breath Freshener",
    description: "Used for centuries as a natural breath freshener. The active component, cineole, is highly effective in combating oral bacteria that cause cavities, plaque, and halitosis.",
    scientificReference: "Possesses strong antimicrobial activity against common oral pathogens."
  },
  {
    benefit: "Respiratory Relief",
    description: "Cardamom vapor inhalation is traditionally used to relax airways. It helps improve air circulation in lungs and dilates bronchial tubes during mild asthma or congestion.",
    scientificReference: "Possesses mild antispasmodic and anti-inflammatory properties in pulmonary pathways."
  }
];

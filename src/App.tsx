import { useState, useEffect } from "react";
import { Navigation, Footer } from "./components/Navigation";
import { IllustratedHero } from "./components/IllustratedHero";
import { HarvestCalendar } from "./components/HarvestCalendar";
import { GradeStrip } from "./components/GradeStrip";
import { MarketLedger } from "./components/MarketLedger";
import { FormSubmissions } from "./components/FormSubmissions";
import { AdminPortal } from "./components/AdminPortal";
import { FarmingTip, MarketPrice, ActivePage } from "./types";
import { cultivationData, healthBenefits } from "./data";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Compass,
  CalendarRange,
  Landmark,
  ShieldCheck,
  Sprout,
  Heart,
  ChevronRight,
  TrendingUp,
  Layers,
  Sparkles,
  Info,
  CheckCircle,
  Clock,
  Search,
  Filter,
  Link,
  Check,
} from "lucide-react";

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>("home");
  const [farmingTips, setFarmingTips] = useState<FarmingTip[]>([]);
  
  // Search and filter states for farming tips
  const [tipSearchQuery, setTipSearchQuery] = useState("");
  const [selectedTipCategory, setSelectedTipCategory] = useState<string>("all");
  const [marketPrices, setMarketPrices] = useState<MarketPrice[]>([]);
  const [loading, setLoading] = useState(true);

  // Copy state for sharing
  const [copiedTipId, setCopiedTipId] = useState<string | null>(null);

  const handleCopyTipLink = (tipId: string) => {
    const url = `${window.location.origin}${window.location.pathname}?tip=${tipId}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedTipId(tipId);
      setTimeout(() => setCopiedTipId(null), 3000);
    }).catch(err => {
      console.error("Failed to copy link: ", err);
    });
  };

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactTopic, setContactTopic] = useState("General Question");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSuccess, setContactSuccess] = useState(false);

  // Fetch approved tips & prices from backend API
  const fetchData = async () => {
    try {
      setLoading(true);
      const [tipsRes, pricesRes] = await Promise.all([
        fetch("/api/farming_tips"),
        fetch("/api/market_prices"),
      ]);

      if (tipsRes.ok && pricesRes.ok) {
        const tips = await tipsRes.json();
        const prices = await pricesRes.json();
        setFarmingTips(tips);
        setMarketPrices(prices);
      }
    } catch (error) {
      console.error("Error fetching cardamom platform data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!loading) {
      const params = new URLSearchParams(window.location.search);
      const tipId = params.get("tip");
      const reportId = params.get("report");

      if (tipId) {
        setTipSearchQuery("");
        setSelectedTipCategory("all");
        setActivePage("home");
        setTimeout(() => {
          const element = document.getElementById(`tip-${tipId}`);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
            element.classList.add("ring-2", "ring-pod-gold", "border-pod-gold/80");
            setTimeout(() => {
              element.classList.remove("ring-2", "ring-pod-gold", "border-pod-gold/80");
            }, 6000);
          }
        }, 800);
      } else if (reportId) {
        setActivePage("market");
        setTimeout(() => {
          const element = document.getElementById(`report-${reportId}`);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
            element.classList.add("ring-2", "ring-rust-clay", "bg-rust-clay/10");
            setTimeout(() => {
              element.classList.remove("ring-2", "ring-rust-clay", "bg-rust-clay/10");
            }, 6000);
          }
        }, 800);
      }
    }
  }, [loading]);

  // Growth timeline chart data (cultivation page)
  const growthTimelineChartData = [
    { year: "Year 1", yieldPotential: 0, status: "Establishment" },
    { year: "Year 2", yieldPotential: 5, status: "Vegetative/Tillering" },
    { year: "Year 3", yieldPotential: 40, status: "First Commercial Crop" },
    { year: "Year 4+", yieldPotential: 100, status: "Full Yield Bearing" },
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
    setContactName("");
    setContactEmail("");
    setContactMessage("");
    setTimeout(() => setContactSuccess(false), 5000);
  };

  // Filter approved farming tips by title, category, body, contributor, or region
  const filteredFarmingTips = farmingTips.filter((tip) => {
    const matchesSearch =
      tip.title.toLowerCase().includes(tipSearchQuery.toLowerCase()) ||
      tip.category.toLowerCase().includes(tipSearchQuery.toLowerCase()) ||
      tip.body.toLowerCase().includes(tipSearchQuery.toLowerCase()) ||
      tip.contributor_name.toLowerCase().includes(tipSearchQuery.toLowerCase()) ||
      tip.region.toLowerCase().includes(tipSearchQuery.toLowerCase());

    const matchesCategory =
      selectedTipCategory === "all" ||
      tip.category.toLowerCase() === selectedTipCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col min-h-screen bg-parchment text-ink" id="app-root">
      {/* Navigation & Header */}
      <Navigation activePage={activePage} onPageChange={setActivePage} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activePage === "home" && (
          <div className="space-y-20">
            {/* Custom Illustrated Hero Section */}
            <IllustratedHero onPageChange={setActivePage} />

            {/* Quick Section Teasers (Bento Grid Style) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10" id="explore-bento-grid">
              <div className="text-center space-y-2.5">
                <span className="text-xs font-mono text-leaf uppercase tracking-widest font-bold">COMMUNITY PORTAL</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-plantation">Explore Cardamom Farming</h2>
                <p className="text-xs sm:text-sm text-ink/70 max-w-xl mx-auto font-sans">
                  Choose a section to dive into cultivation, grades, real-time market data, and community knowledge.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Card 1: Cultivation */}
                <div className="bg-white p-5 border border-leaf/35 group flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-9 h-9 bg-leaf/10 flex items-center justify-center text-leaf border border-leaf/10">
                      <Layers className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-plantation group-hover:text-leaf transition-colors uppercase tracking-tight">
                      Cultivation Guides
                    </h3>
                    <p className="text-xs text-ink/80 leading-relaxed font-sans">
                      Learn critical forest shade management, soil organic requirements, and propagation methods by seed or rhizome splitting.
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage("cultivation")}
                    className="mt-4 flex items-center gap-1 text-[11px] font-mono font-bold text-rust-clay hover:gap-2 transition-all text-left uppercase cursor-pointer"
                  >
                    <span>Read Guide</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Card 2: Harvesting */}
                <div className="bg-white p-5 border border-leaf/35 group flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-9 h-9 bg-leaf/10 flex items-center justify-center text-leaf border border-leaf/10">
                      <CalendarRange className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-plantation group-hover:text-leaf transition-colors uppercase tracking-tight">
                      Harvest Seasonality
                    </h3>
                    <p className="text-xs text-ink/80 leading-relaxed font-sans">
                      Discover the 20-day picking schedules, flue-heat curing, and month-by-month seasonality charts of peak monsoon picking.
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage("harvest")}
                    className="mt-4 flex items-center gap-1 text-[11px] font-mono font-bold text-rust-clay hover:gap-2 transition-all text-left uppercase cursor-pointer"
                  >
                    <span>View Seasonality</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Card 3: Grading */}
                <div className="bg-white p-5 border border-leaf/35 group flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-9 h-9 bg-leaf/10 flex items-center justify-center text-leaf border border-leaf/10">
                      <Compass className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-plantation group-hover:text-leaf transition-colors uppercase tracking-tight">
                      Grades & Varieties
                    </h3>
                    <p className="text-xs text-ink/80 leading-relaxed font-sans">
                      Interact with our visual pod-size comparison strip. Compare Mysore cultivars with trailing Malabar panicle families.
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage("varieties")}
                    className="mt-4 flex items-center gap-1 text-[11px] font-mono font-bold text-rust-clay hover:gap-2 transition-all text-left uppercase cursor-pointer"
                  >
                    <span>Inspect Grades</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Card 4: Market Pricing */}
                <div className="bg-white p-5 border border-leaf/35 group flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-9 h-9 bg-rust-clay/10 flex items-center justify-center text-rust-clay border border-rust-clay/10">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-plantation group-hover:text-leaf transition-colors uppercase tracking-tight">
                      Market Auctions
                    </h3>
                    <p className="text-xs text-ink/80 leading-relaxed font-sans">
                      Browse community price trend line charts. Examine our ledger-style table of e-auction terminologies.
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage("market")}
                    className="mt-4 flex items-center gap-1 text-[11px] font-mono font-bold text-rust-clay hover:gap-2 transition-all text-left uppercase cursor-pointer"
                  >
                    <span>Enter Ledger</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Card 5: Health & Uses */}
                <div className="bg-white p-5 border border-leaf/35 group flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-9 h-9 bg-leaf/10 flex items-center justify-center text-leaf border border-leaf/10">
                      <Heart className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-plantation group-hover:text-leaf transition-colors uppercase tracking-tight">
                      Health Benefits
                    </h3>
                    <p className="text-xs text-ink/80 leading-relaxed font-sans">
                      Explore traditional and clinical research regarding cardamom volatile oils as carminative catalysts and respiratory aids.
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage("health")}
                    className="mt-4 flex items-center gap-1 text-[11px] font-mono font-bold text-rust-clay hover:gap-2 transition-all text-left uppercase cursor-pointer"
                  >
                    <span>View Benefits</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Card 6: Contribute */}
                <div className="bg-white p-5 border border-leaf/35 group flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-9 h-9 bg-pod-gold/10 flex items-center justify-center text-pod-gold border border-pod-gold/10">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-plantation group-hover:text-leaf transition-colors uppercase tracking-tight">
                      Grower Contribution
                    </h3>
                    <p className="text-xs text-ink/80 leading-relaxed font-sans">
                      Submit new farming advice or report recent private transactions to help maintain full pricing transparency for growers.
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage("contribute")}
                    className="mt-4 flex items-center gap-1 text-[11px] font-mono font-bold text-rust-clay hover:gap-2 transition-all text-left uppercase cursor-pointer"
                  >
                    <span>Submit Report</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </section>

            {/* Bottom Community Tips Carousel Teaser */}
            <section className="bg-plantation text-parchment py-16 px-4 border-t border-b border-leaf/20" id="home-community-tips-teaser">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-4 space-y-4">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-pod-gold font-bold">GROWER CONVERSATION</span>
                  <h3 className="font-serif text-3xl font-black">Community Advice Hub</h3>
                  <p className="text-xs sm:text-sm text-parchment/70 leading-relaxed font-sans">
                    Farming cardamom is a shared oral legacy. Here are a few curated, verified tip submissions directly from South Indian microclimates.
                  </p>
                  <button
                    onClick={() => setActivePage("contribute")}
                    className="inline-flex items-center gap-2 text-xs font-mono font-bold text-pod-gold hover:text-parchment transition-all uppercase"
                  >
                    <span>Share your tip</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="lg:col-span-8 space-y-6">
                  {/* Search and Category Filter Controls */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-plantation/30 p-3 border border-leaf/20">
                    {/* Search input (7 cols on sm+) */}
                    <div className="sm:col-span-7 relative">
                      <Search className="absolute left-3 top-2.5 h-4 w-4 text-parchment/50" />
                      <input
                        type="text"
                        placeholder="Search tips by title, keyword, contributor..."
                        value={tipSearchQuery}
                        onChange={(e) => setTipSearchQuery(e.target.value)}
                        className="w-full bg-plantation/50 border border-leaf/30 pl-9 pr-3 py-1.5 text-xs text-parchment placeholder-parchment/40 focus:outline-none focus:border-pod-gold transition-colors font-sans"
                        id="farming-tip-search"
                      />
                    </div>
                    {/* Category select or button (5 cols on sm+) */}
                    <div className="sm:col-span-5">
                      <select
                        value={selectedTipCategory}
                        onChange={(e) => setSelectedTipCategory(e.target.value)}
                        className="w-full bg-plantation/50 border border-leaf/30 px-3 py-1.5 text-xs text-parchment focus:outline-none focus:border-pod-gold transition-colors font-mono cursor-pointer uppercase"
                        id="farming-tip-category-filter"
                      >
                        <option value="all" className="bg-plantation text-parchment">ALL CATEGORIES</option>
                        <option value="cultivation" className="bg-plantation text-parchment">CULTIVATION</option>
                        <option value="harvest" className="bg-plantation text-parchment">HARVEST</option>
                        <option value="pest-management" className="bg-plantation text-parchment">PEST MANAGEMENT</option>
                        <option value="other" className="bg-plantation text-parchment">OTHER</option>
                      </select>
                    </div>
                  </div>

                  {/* Tips Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {loading ? (
                      <div className="col-span-2 text-center text-xs font-mono text-parchment/40 animate-pulse py-8">
                        Synchronizing submissions database...
                      </div>
                    ) : filteredFarmingTips.length === 0 ? (
                      <div className="col-span-2 text-center text-xs font-mono text-parchment/40 py-8 border border-dashed border-leaf/25 bg-plantation/20 space-y-1">
                        <p className="uppercase tracking-widest font-bold">No advice matches criteria</p>
                        <p className="text-parchment/30 normal-case">Try resetting or editing your filters</p>
                      </div>
                    ) : (
                      filteredFarmingTips.map((tip) => (
                        <div
                          key={tip.id}
                          id={`tip-${tip.id}`}
                          className="bg-plantation/40 border border-leaf/25 p-4 space-y-3 hover:border-pod-gold/40 transition-all flex flex-col justify-between"
                        >
                          <div className="space-y-1.5">
                            <div className="flex justify-between items-start gap-2">
                              <span className="inline-block bg-leaf/20 text-pod-gold text-[9px] font-mono uppercase font-bold px-2 py-0.5 border border-leaf/20">
                                {tip.category}
                              </span>
                              <button
                                onClick={() => handleCopyTipLink(tip.id)}
                                className="text-parchment/60 hover:text-pod-gold transition-colors p-1 flex items-center gap-1 text-[9px] font-mono cursor-pointer uppercase border border-transparent hover:border-leaf/30 bg-plantation/20"
                                title="Copy direct link to this tip"
                              >
                                {copiedTipId === tip.id ? (
                                  <>
                                    <Check className="w-3 h-3 text-pod-gold" />
                                    <span className="text-pod-gold font-bold">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Link className="w-3 h-3" />
                                    <span>Share</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <h4 className="font-serif text-base font-bold text-parchment leading-tight">
                              {tip.title}
                            </h4>
                            <p className="text-xs text-parchment/80 leading-relaxed font-sans line-clamp-4">
                              {tip.body}
                            </p>
                          </div>
                          <div className="text-[9px] font-mono text-parchment/50 border-t border-leaf/10 pt-2 flex justify-between items-center mt-3">
                            <span>{tip.contributor_name}</span>
                            <span>{tip.region}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* PAGE: CULTIVATION */}
        {activePage === "cultivation" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16" id="cultivation-page">
            <div className="space-y-4">
              <span className="text-xs font-mono text-leaf uppercase tracking-widest font-bold">CULTIVATION HANDBOOK</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-black text-plantation">Growing the Queen</h1>
              <p className="text-sm sm:text-base text-ink/85 leading-relaxed font-sans">{cultivationData.introduction}</p>
            </div>

            {/* Stepped Timeline Area Chart */}
            <div className="bg-white p-4 sm:p-5 border border-leaf/30 space-y-4">
              <div className="space-y-0.5">
                <h3 className="font-serif text-lg font-black text-plantation flex items-center gap-1.5 uppercase">
                  <Clock className="w-4 h-4 text-leaf" />
                  <span>Yield Potential & Development Timeline</span>
                </h3>
                <p className="text-[11px] text-ink/65 font-sans">
                  Illustrating relative yield potential percentage from transplanting up to the peak bearing phase (Year 4+).
                </p>
              </div>

              <div className="h-64 sm:h-72 w-full bg-white border border-leaf/20 p-3">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthTimelineChartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                    <defs>
                      <linearGradient id="yieldGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#5B8C5A" stopOpacity="0.4" />
                        <stop offset="95%" stopColor="#5B8C5A" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#5B8C5A" opacity={0.1} />
                    <XAxis
                      dataKey="year"
                      tick={{ fill: "#1A1A16", fontSize: 10, fontFamily: "JetBrains Mono" }}
                      axisLine={{ stroke: "#5B8C5A", opacity: 0.2 }}
                    />
                    <YAxis
                      tick={{ fill: "#1A1A16", fontSize: 10, fontFamily: "JetBrains Mono" }}
                      axisLine={{ stroke: "#5B8C5A", opacity: 0.2 }}
                      unit="%"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1B3A2B",
                        borderColor: "#C9A86A",
                        borderRadius: "0px",
                        color: "#F2EDE1",
                        fontFamily: "Inter, sans-serif",
                        fontSize: "12px",
                      }}
                      labelStyle={{ fontFamily: "JetBrains Mono", color: "#C9A86A", fontWeight: "bold" }}
                    />
                    <Area
                      type="monotone"
                      dataKey="yieldPotential"
                      name="Yield Potential"
                      stroke="#5B8C5A"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#yieldGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Accessible fallback data table for screen readers */}
              <div className="sr-only">
                <table>
                  <caption>Cardamom Yield Potential Over Years</caption>
                  <thead>
                    <tr>
                      <th>Timeline</th>
                      <th>Yield Potential</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {growthTimelineChartData.map((d) => (
                      <tr key={d.year}>
                        <td>{d.year}</td>
                        <td>{d.yieldPotential}%</td>
                        <td>{d.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-center">
                <p className="text-[10px] text-ink/50 font-mono tracking-wider uppercase border-t border-leaf/10 pt-2.5">
                  Source: Illustrative agro-meteorological estimation for standard *Elettaria* varieties
                </p>
              </div>
            </div>

            {/* Stepped Details (Year 1 to 4) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cultivationData.timeline.map((item) => (
                <div key={item.year} className="bg-white border border-leaf/30 p-4 space-y-2 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xl font-serif font-black text-leaf">{item.year}</span>
                      <span className="text-[10px] bg-pod-gold/10 text-rust-clay border border-pod-gold/15 px-2 py-0.5 font-mono">
                        Yield: {item.yieldPotential}%
                      </span>
                    </div>
                    <h4 className="font-serif text-md font-bold text-plantation mb-1">{item.title}</h4>
                    <p className="text-xs text-ink/80 leading-relaxed font-sans">{item.details}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Grid specs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-serif text-md font-black text-plantation border-b border-leaf/20 pb-1.5 uppercase">Climate & Shade Limits</h3>
                <div className="space-y-3">
                  {cultivationData.climateRequirements.map((c) => (
                    <div key={c.title} className="space-y-0.5">
                      <h4 className="text-[10px] font-bold uppercase text-rust-clay font-mono">{c.title}</h4>
                      <p className="text-xs text-ink/85 leading-relaxed font-sans">{c.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-serif text-md font-black text-plantation border-b border-leaf/20 pb-1.5 uppercase">Soil & Sieve Spacing</h3>
                <div className="space-y-3">
                  {cultivationData.soilSpacing.map((c) => (
                    <div key={c.title} className="space-y-0.5">
                      <h4 className="text-[10px] font-bold uppercase text-leaf font-mono">{c.title}</h4>
                      <p className="text-xs text-ink/85 leading-relaxed font-sans">{c.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PAGE: HARVESTING */}
        {activePage === "harvest" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12" id="harvest-page">
            <HarvestCalendar />
          </div>
        )}

        {/* PAGE: VARIETIES */}
        {activePage === "varieties" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12" id="varieties-page">
            <GradeStrip />
          </div>
        )}

        {/* PAGE: MARKET */}
        {activePage === "market" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12" id="market-page">
            <MarketLedger prices={marketPrices} onRefreshPrices={fetchData} />
          </div>
        )}

        {/* PAGE: HEALTH & USES */}
        {activePage === "health" && (
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-12" id="health-page">
            <div className="space-y-4">
              <span className="text-xs font-mono text-leaf uppercase tracking-widest font-bold">TRADITIONAL MEDICINE & PHARMACOLOGY</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-black text-plantation">The Essence of Healing</h1>
              <p className="text-sm sm:text-base text-ink/80 leading-relaxed font-sans">
                Throughout Asian medicinal cultures—from Ayurveda to traditional respiratory remedies—cardamom is classified as a warm, stomachic, digestive-aid spice. Its unique essential volatile oil composition contains cineole, terpinene, and limonene, providing powerful antioxidant, antimicrobial, and soothing effects.
              </p>
            </div>

            {/* Disclaimer box */}
            <div className="bg-rust-clay/5 border border-rust-clay/35 p-4 flex items-start gap-3 text-xs text-ink/80">
              <Info className="w-4 h-4 text-rust-clay flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono uppercase font-bold text-rust-clay block">Standard Medical Disclaimer</span>
                <p className="font-sans leading-relaxed italic">
                  The health benefits listed below are derived from traditional ayurvedic and culinary literature. Cardamom is a therapeutic spice and a culinary staple, but the content on this platform does not constitute professional medical advice, diagnosis, or clinical treatment plans. Always consult certified healthcare practitioners for medical concerns.
                </p>
              </div>
            </div>

            {/* Health list */}
            <div className="space-y-4 pt-2">
              {healthBenefits.map((hb) => (
                <div
                  key={hb.benefit}
                  className="bg-white p-4 border border-leaf/30 space-y-2 hover:border-leaf/50 transition-colors"
                >
                  <h3 className="font-serif text-lg font-bold text-plantation">{hb.benefit}</h3>
                  <p className="text-xs text-ink/85 leading-relaxed font-sans">{hb.description}</p>
                  <div className="border-t border-leaf/10 pt-1.5 text-[9px] font-mono text-leaf uppercase tracking-widest">
                    Active Compound / Base: {hb.scientificReference}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE: CONTRIBUTE */}
        {activePage === "contribute" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12" id="contribute-page">
            <div className="space-y-4 text-center max-w-2xl mx-auto">
              <span className="text-xs font-mono text-leaf uppercase tracking-widest font-bold">COMMUNITY SHARING</span>
              <h1 className="font-serif text-4xl sm:text-5xl font-black text-plantation">Join the Planter's Ledger</h1>
              <p className="text-xs sm:text-sm text-ink/70 leading-relaxed font-sans">
                Elaichi is built on collective transparency. Share localized agricultural methods or report regional trading transactions to assist smallholders.
              </p>
            </div>

            <FormSubmissions onTipSubmitSuccess={fetchData} onPriceSubmitSuccess={fetchData} />
          </div>
        )}

        {/* PAGE: CONTACT */}
        {activePage === "contact" && (
          <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 space-y-8" id="contact-page">
            <div className="space-y-3 text-center">
              <span className="text-xs font-mono text-leaf uppercase tracking-widest font-bold">SUPPORT & OUTREACH</span>
              <h1 className="font-serif text-4xl font-black text-plantation">Get in Touch</h1>
              <p className="text-xs text-ink/75 font-sans leading-relaxed">
                Planters, researchers, and exporters—we would love to hear from you. Have queries about e-auctions, Spices Board guidelines, or cooperative registrations? Drop us a note.
              </p>
            </div>

            {contactSuccess && (
              <div className="bg-leaf/10 border border-leaf/40 text-plantation p-4 flex items-start gap-3 text-sm">
                <CheckCircle className="w-5 h-5 text-leaf flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block uppercase tracking-tight text-xs font-mono">Message Transmitted</span>
                  <span className="text-xs">Thank you! Your inquiry has been sent to our desk. We'll get back to you within 2 business days.</span>
                </div>
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="bg-white p-5 border border-leaf/30 space-y-4 text-xs font-sans text-ink">
              <div>
                <label htmlFor="contact-name" className="block text-[10px] font-mono font-bold uppercase text-ink/70 mb-1">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Anand Hegde"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full bg-parchment/20 border border-leaf/30 px-3 py-2 focus:bg-white focus:outline-none focus:border-rust-clay text-ink transition-colors font-mono"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[10px] font-mono font-bold uppercase text-ink/70 mb-1">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="e.g. anand@spicefarm.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full bg-parchment/20 border border-leaf/30 px-3 py-2 focus:bg-white focus:outline-none focus:border-rust-clay text-ink transition-colors font-mono"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-[10px] font-mono font-bold uppercase text-ink/70 mb-1">
                  Inquiry Topic
                </label>
                <select
                  id="contact-topic"
                  value={contactTopic}
                  onChange={(e) => setContactTopic(e.target.value)}
                  className="w-full bg-parchment/20 border border-leaf/30 px-3 py-2 focus:bg-white focus:outline-none focus:border-rust-clay text-ink transition-colors cursor-pointer font-mono"
                >
                  <option value="General Question">General Question / Education</option>
                  <option value="Cooperative Registration">Cooperative Registration</option>
                  <option value="Research Inquiry">Botanical Research Inquiry</option>
                  <option value="Advertising / Sponsorship">E-Auction Partnership</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[10px] font-mono font-bold uppercase text-ink/70 mb-1">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="How can we assist you?"
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full bg-parchment/20 border border-leaf/30 px-3 py-2 focus:bg-white focus:outline-none focus:border-rust-clay text-ink transition-colors resize-y font-sans"
                ></textarea>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full bg-plantation hover:bg-plantation/90 text-parchment py-2.5 font-mono font-bold transition-all border border-plantation flex items-center justify-center gap-1.5 uppercase cursor-pointer"
                  id="contact-submit-btn"
                >
                  <span>Transmit Message</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {activePage === "admin" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12" id="admin-page">
            <AdminPortal onDataChanged={fetchData} />
          </div>
        )}
      </main>

      {/* Common Footer */}
      <Footer onPageChange={setActivePage} />
    </div>
  );
}

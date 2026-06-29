import React, { useState, useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { auctionLedgerTerms } from "../data";
import { MarketPrice } from "../types";
import { Landmark, Filter, HelpCircle, TableProperties, TrendingUp, Sparkles, Link, Check } from "lucide-react";

interface MarketLedgerProps {
  prices: MarketPrice[];
  onRefreshPrices: () => void;
}

export const MarketLedger: React.FC<MarketLedgerProps> = ({ prices }) => {
  const [selectedRegion, setSelectedRegion] = useState<string>("All Regions");
  const [selectedGrade, setSelectedGrade] = useState<string>("All Grades");

  // Copy state for sharing report
  const [copiedReportId, setCopiedReportId] = useState<string | null>(null);

  const handleCopyReportLink = (reportId: string) => {
    const url = `${window.location.origin}${window.location.pathname}?report=${reportId}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedReportId(reportId);
      setTimeout(() => setCopiedReportId(null), 3000);
    }).catch(err => {
      console.error("Failed to copy report link: ", err);
    });
  };

  // Get unique regions and grades for filter dropdowns
  const uniqueRegions = useMemo(() => {
    const set = new Set(prices.map((p) => p.region));
    return ["All Regions", ...Array.from(set)];
  }, [prices]);

  const uniqueGrades = useMemo(() => {
    const set = new Set(prices.map((p) => p.grade));
    return ["All Grades", ...Array.from(set)];
  }, [prices]);

  // Transform and filter data for the Recharts line chart
  const filteredAndGroupedData = useMemo(() => {
    // 1. Filter raw list based on user selections
    let list = [...prices];
    if (selectedRegion !== "All Regions") {
      list = list.filter((p) => p.region === selectedRegion);
    }
    // Note: If 'All Grades' is selected, we group all grades to draw separate lines.
    // If a specific grade is selected, we only include that grade.
    if (selectedGrade !== "All Grades") {
      list = list.filter((p) => p.grade === selectedGrade);
    }

    // 2. Group by reported_date
    const dateGroups: { [date: string]: { [grade: string]: number } } = {};
    list.forEach((item) => {
      const date = item.reported_date;
      if (!dateGroups[date]) {
        dateGroups[date] = {};
      }
      // Store price per grade
      dateGroups[date][item.grade] = item.price_per_kg;
    });

    // 3. Convert to Recharts format and sort chronologically
    const chartItems = Object.keys(dateGroups).map((date) => {
      return {
        date,
        ...dateGroups[date],
      };
    });

    // Sort chronologically by date
    return chartItems.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [prices, selectedRegion, selectedGrade]);

  // Extract all grades present in the grouped data to generate dynamic lines
  const activeGradesInChart = useMemo(() => {
    const gradesSet = new Set<string>();
    filteredAndGroupedData.forEach((item) => {
      Object.keys(item).forEach((key) => {
        if (key !== "date") {
          gradesSet.add(key);
        }
      });
    });
    return Array.from(gradesSet);
  }, [filteredAndGroupedData]);

  // Define colors for the line series
  const lineColors: { [grade: string]: string } = {
    "8mm Bold": "#C9A86A", // pod-gold
    "Alleppey Green Extra Bold": "#A8512E", // rust-clay
    "Alleppey Green": "#5B8C5A", // leaf-green
    "Mixed / Light": "#1B3A2B", // deep plantation green
  };

  const getLineColor = (grade: string, idx: number) => {
    if (lineColors[grade]) return lineColors[grade];
    // Fallback colors
    const colors = ["#C9A86A", "#A8512E", "#5B8C5A", "#1B3A2B", "#4A7550", "#D1CAC0"];
    return colors[idx % colors.length];
  };

  // Screen reader summary of the chart
  const screenReaderSummary = useMemo(() => {
    if (filteredAndGroupedData.length < 2) return "No sufficient data to chart.";
    return filteredAndGroupedData
      .map((item) => {
        const gradePrices = Object.keys(item)
          .filter((k) => k !== "date")
          .map((k) => `${k}: ₹${item[k as keyof typeof item]}/kg`)
          .join(", ");
        return `Date: ${item.date}, ${gradePrices}`;
      })
      .join("; ");
  }, [filteredAndGroupedData]);

  return (
    <div className="space-y-8" id="market-ledger-component">
      {/* Intro block */}
      <div className="bg-parchment p-4 sm:p-5 border border-leaf/30 space-y-2">
        <h2 className="font-serif text-2xl font-black text-plantation uppercase tracking-tight">The Bidding Floor</h2>
        <p className="text-xs text-ink/80 leading-relaxed font-sans">
          In Southern India, cardamom prices are governed by the Spices Board e-auctions. Exporters, wholesalers, and retail agents bid on graded batches in real-time. Prices are extremely volatile, swinging with monsoon rainfall, winter temperatures, carry-over crop stocks, and export inquiries from Gulf countries.
        </p>
      </div>

      {/* Interactive Price Trend Chart */}
      <div className="bg-white p-4 sm:p-5 border border-leaf/30 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-leaf/20 pb-3">
          <div>
            <h3 className="font-serif text-lg font-black text-plantation flex items-center gap-1.5 uppercase">
              <TrendingUp className="w-4 h-4 text-rust-clay" />
              <span>Auction Price Trends</span>
            </h3>
            <p className="text-[11px] text-ink/60 font-sans">
              Historical community price reports visualizer. Use filters to narrow by region and grade.
            </p>
          </div>

          {/* Filter dropdowns */}
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <div className="flex items-center gap-1 bg-parchment/60 border border-leaf/25 px-2 py-1 text-xs font-medium text-ink w-full sm:w-auto">
              <Filter className="w-3 h-3 text-leaf" />
              <select
                id="region-filter"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-ink cursor-pointer font-sans text-xs w-full"
              >
                {uniqueRegions.map((r) => (
                  <option key={r} value={r} className="bg-parchment text-ink font-sans">
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1 bg-parchment/60 border border-leaf/25 px-2 py-1 text-xs font-medium text-ink w-full sm:w-auto">
              <Filter className="w-3 h-3 text-leaf" />
              <select
                id="grade-filter"
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-ink cursor-pointer font-sans text-xs w-full"
              >
                {uniqueGrades.map((g) => (
                  <option key={g} value={g} className="bg-parchment text-ink font-sans">
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Recharts Line Chart */}
        {filteredAndGroupedData.length < 2 ? (
          <div className="h-64 sm:h-72 w-full border border-dashed border-leaf/25 rounded-xl flex flex-col justify-center items-center text-center p-6 bg-parchment/10">
            <Landmark className="w-8 h-8 text-leaf/30 mb-2.5" />
            <h4 className="font-serif text-base font-bold text-plantation/70">Insufficient Data Points</h4>
            <p className="text-xs text-ink/65 max-w-sm mt-1">
              Select other filters or be the first to submit a price report for this criteria on the "Contribute" page!
            </p>
          </div>
        ) : (
          <div className="h-72 sm:h-80 w-full p-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={filteredAndGroupedData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#5B8C5A" opacity={0.1} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#1A1A16", fontSize: 10, fontFamily: "JetBrains Mono" }}
                  axisLine={{ stroke: "#5B8C5A", opacity: 0.2 }}
                  tickLine={{ stroke: "#5B8C5A", opacity: 0.2 }}
                />
                <YAxis
                  tick={{ fill: "#1A1A16", fontSize: 10, fontFamily: "JetBrains Mono" }}
                  axisLine={{ stroke: "#5B8C5A", opacity: 0.2 }}
                  tickLine={{ stroke: "#5B8C5A", opacity: 0.2 }}
                  domain={["auto", "auto"]}
                  unit=" ₹"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1B3A2B",
                    borderColor: "#C9A86A",
                    borderRadius: "8px",
                    color: "#F2EDE1",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                  }}
                  labelStyle={{ fontFamily: "JetBrains Mono", color: "#C9A86A", fontWeight: "bold" }}
                />
                <Legend
                  wrapperStyle={{ fontSize: 11, fontFamily: "Inter", paddingTop: 10 }}
                  iconSize={10}
                />
                {activeGradesInChart.map((grade, idx) => (
                  <Line
                    key={grade}
                    type="monotone"
                    dataKey={grade}
                    stroke={getLineColor(grade, idx)}
                    strokeWidth={2.5}
                    activeDot={{ r: 6 }}
                    dot={{ r: 3 }}
                    connectNulls={true}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Accessible screen reader table fallback */}
        <div className="sr-only">
          <h4>Tabular price trends description</h4>
          <p>{screenReaderSummary}</p>
        </div>

        <div className="text-center pt-2">
          <p className="text-[11px] text-ink/50 font-mono tracking-wider uppercase border-t border-leaf/10 pt-3">
            Source: community-submitted price reports • Not official trading index
          </p>
        </div>
      </div>

      {/* Monospace Auction terminology ledger table */}
      <div className="bg-parchment p-4 sm:p-5 border border-leaf/30 space-y-4">
        <div className="flex items-center gap-1.5 text-plantation border-b border-leaf/25 pb-2">
          <TableProperties className="w-4 h-4 text-leaf" />
          <h3 className="font-serif text-lg font-black uppercase">Auction Sheet Terminology</h3>
        </div>

        <div className="overflow-x-auto border border-leaf/20 bg-white/60">
          <table className="w-full text-left font-mono text-[11px] border-collapse">
            <thead>
              <tr className="bg-plantation text-parchment uppercase tracking-[0.15em] text-[9px]">
                <th className="py-2.5 px-3 border-b border-leaf/25">Term</th>
                <th className="py-2.5 px-3 border-b border-leaf/25">Meaning</th>
                <th className="py-2.5 px-3 border-b border-leaf/25 hidden md:table-cell">Context / Influence</th>
              </tr>
            </thead>
            <tbody>
              {auctionLedgerTerms.map((t, idx) => (
                <tr
                  key={t.term}
                  className={`border-b border-leaf/10 hover:bg-leaf/5 transition-colors ${
                    idx % 2 === 0 ? "bg-parchment/35" : ""
                  }`}
                >
                  <td className="py-2 px-3 font-bold text-plantation text-xs">{t.term}</td>
                  <td className="py-2 px-3 text-ink/85 leading-normal">{t.meaning}</td>
                  <td className="py-2 px-3 text-leaf font-sans hidden md:table-cell italic">{t.context}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Community submitted price feed */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-pod-gold" />
            <h3 className="font-serif text-2xl font-bold text-plantation">Community Trading Feed</h3>
          </div>
          <span className="text-[11px] bg-rust-clay/10 text-rust-clay font-mono px-2.5 py-1 rounded border border-rust-clay/15">
            Prices are ₹/kg
          </span>
        </div>

        <div className="bg-parchment/40 rounded-xl p-4 border border-leaf/10 space-y-2.5">
          <div className="text-[11px] text-ink/65 italic font-sans mb-3 flex items-start gap-1.5">
            <HelpCircle className="w-4 h-4 text-leaf flex-shrink-0 mt-0.5" />
            <span>
              Disclaimer: The feed below displays submissions verified by other growers and smallholders. Always refer to official Spices Board daily publications for actual commercial floor trades.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {prices.length === 0 ? (
              <div className="col-span-1 md:col-span-2 text-center p-8 bg-white/50 border border-dashed border-leaf/20 rounded-xl font-sans text-ink/60">
                No verified price reports yet. Be the first to submit one!
              </div>
            ) : (
              // Show most recent 10 prices
              [...prices]
                .sort((a, b) => new Date(b.reported_date).getTime() - new Date(a.reported_date).getTime())
                .slice(0, 10)
                .map((p) => (
                  <div
                    key={p.id}
                    id={`report-${p.id}`}
                    className="bg-white border border-leaf/15 rounded-xl p-4 shadow-sm flex justify-between items-start hover:border-leaf/30 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-leaf/10 text-leaf font-bold font-mono px-2 py-0.5 rounded">
                          {p.grade}
                        </span>
                        <span className="text-xs text-ink/50 font-mono">{p.reported_date}</span>
                      </div>
                      <h4 className="font-serif text-base font-black text-plantation leading-tight">
                        {p.region}
                      </h4>
                      {p.notes && <p className="text-[11px] text-ink/75 italic font-sans">"{p.notes}"</p>}
                      <button
                        onClick={() => handleCopyReportLink(p.id)}
                        className="text-ink/55 hover:text-rust-clay transition-colors py-0.5 px-1.5 flex items-center gap-1 text-[9px] font-mono cursor-pointer uppercase border border-leaf/10 hover:border-rust-clay/30 bg-parchment/30 rounded mt-2"
                        title="Copy direct link to this market report"
                      >
                        {copiedReportId === p.id ? (
                          <>
                            <Check className="w-3 h-3 text-rust-clay" />
                            <span className="text-rust-clay font-bold">Copied</span>
                          </>
                        ) : (
                          <>
                            <Link className="w-3 h-3 text-ink/40" />
                            <span>Share Report</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="block font-mono text-lg font-black text-rust-clay">
                        ₹{p.price_per_kg.toLocaleString()}
                      </span>
                      <span className="block text-[9px] uppercase font-mono text-ink/40 tracking-wider">
                        per kg
                      </span>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

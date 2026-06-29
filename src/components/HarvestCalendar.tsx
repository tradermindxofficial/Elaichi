import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { harvestData } from "../data";
import { CalendarRange, Sprout } from "lucide-react";

export const HarvestCalendar: React.FC = () => {
  const { introduction, seasonalityIntro, harvestMonths, process } = harvestData;

  // Formatting for Recharts
  const chartData = harvestMonths.map((m) => ({
    name: m.month,
    "Harvest Intensity": m.relativeIntensity,
    isActive: m.isActive,
  }));

  // Accessible fallback table summary
  const accessibleSummary = harvestMonths
    .map((m) => `${m.month}: ${m.relativeIntensity}% harvest volume${m.isActive ? " (Active Peak Season)" : ""}`)
    .join(", ");

  return (
    <div className="space-y-8" id="harvest-calendar-component">
      {/* Intro section */}
      <div className="bg-parchment p-4 sm:p-5 border border-leaf/30 space-y-2">
        <h2 className="font-serif text-2xl font-black text-plantation uppercase tracking-tight">The Rhythm of the Picker</h2>
        <p className="text-xs text-ink/80 leading-relaxed font-sans">{introduction}</p>
        <p className="text-xs text-ink/85 leading-relaxed font-sans font-medium italic">{seasonalityIntro}</p>
      </div>

      {/* Horizontal Month Grid */}
      <div className="bg-plantation text-parchment p-4 sm:p-5 border border-leaf/30 space-y-4">
        <div className="flex items-center gap-2 text-pod-gold font-mono text-[10px] uppercase tracking-[0.15em] border-b border-leaf/20 pb-2">
          <CalendarRange className="w-3.5 h-3.5" />
          <span>Annual Harvesting Calendar</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
          {harvestMonths.map((m, idx) => (
            <div
              key={m.month}
              className={`p-2.5 border text-center transition-all flex flex-col justify-between h-20 ${
                m.isActive
                  ? "bg-gradient-to-b from-leaf to-plantation/90 border-pod-gold/40 text-parchment"
                  : "bg-plantation/40 border-leaf/10 text-parchment/40"
              }`}
            >
              <span className="text-[9px] font-mono tracking-wider">M {String(idx + 1).padStart(2, "0")}</span>
              <span className="block font-serif text-sm font-black tracking-tight">{m.month}</span>
              <span
                className={`text-[8px] uppercase tracking-wider font-bold ${
                  m.isActive ? "text-pod-gold" : "text-parchment/20"
                }`}
              >
                {m.isActive ? "Peak" : "Off"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recharts Seasonality Bar Chart */}
      <div className="bg-parchment p-4 sm:p-5 border border-leaf/30 space-y-4">
        <div className="space-y-0.5">
          <h3 className="font-serif text-lg font-black text-plantation flex items-center gap-1.5 uppercase">
            <Sprout className="w-4 h-4 text-leaf" />
            <span>Harvest Seasonality Intensity Chart</span>
          </h3>
          <p className="text-[11px] text-ink/60 font-sans">
            Visualizing the relative month-by-month crop yield intensity, highlighting the heavy Southwest Monsoon harvest window.
          </p>
        </div>

        {/* Chart container */}
        <div className="h-64 sm:h-72 w-full bg-white/40 border border-leaf/20 p-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
              <XAxis
                dataKey="name"
                tick={{ fill: "#1A1A16", fontSize: 10, fontFamily: "JetBrains Mono" }}
                axisLine={{ stroke: "#5B8C5A", opacity: 0.2 }}
                tickLine={{ stroke: "#5B8C5A", opacity: 0.2 }}
              />
              <YAxis
                tick={{ fill: "#1A1A16", fontSize: 10, fontFamily: "JetBrains Mono" }}
                axisLine={{ stroke: "#5B8C5A", opacity: 0.2 }}
                tickLine={{ stroke: "#5B8C5A", opacity: 0.2 }}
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
                cursor={{ fill: "rgba(91, 140, 90, 0.08)" }}
              />
              <Bar dataKey="Harvest Intensity" radius={[0, 0, 0, 0]}>
                {chartData.map((entry, index) => {
                  // Active months styled in active pod-gold / leaf, rest in muted grey/green
                  const barColor = entry.isActive ? "#C9A86A" : "#D1CAC0";
                  return <Cell key={`cell-${index}`} fill={barColor} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Accessible alternative for screen readers */}
        <div className="sr-only">
          <h4>Data table of harvest seasonality</h4>
          <p>{accessibleSummary}</p>
        </div>

        <div className="text-center">
          <p className="text-[10px] text-ink/50 font-mono tracking-wider uppercase border-t border-leaf/10 pt-2.5">
            Source: Spices Board India regional yield index • Illustrative average trends
          </p>
        </div>
      </div>

      {/* 4-Step Process Strip */}
      <div className="space-y-4">
        <h3 className="font-serif text-lg font-black text-plantation uppercase">The Post-Harvest Craft: Pod to Pocket</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {process.map((step) => (
            <div
              key={step.step}
              className="bg-white border border-leaf/30 p-4 hover:border-leaf/50 transition-colors relative overflow-hidden flex flex-col justify-between h-52"
            >
              {/* Step indicator */}
              <div className="absolute top-3 right-3 text-2xl font-serif font-black text-leaf/10 select-none">
                {String(step.step).padStart(2, "0")}
              </div>

              <div>
                <span className="inline-block bg-leaf/10 text-leaf font-mono text-[9px] font-bold tracking-[0.12em] uppercase px-2 py-0.5 mb-2.5">
                  STAGE {step.step}
                </span>
                <h4 className="font-serif text-md font-bold text-plantation mb-1">{step.title}</h4>
                <p className="text-[11px] text-ink/85 leading-normal font-sans">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

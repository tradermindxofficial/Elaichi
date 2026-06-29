import React from "react";
import { varietiesData } from "../data";
import { Eye, Layers } from "lucide-react";

export const GradeStrip: React.FC = () => {
  const { introduction, grades, cultivars } = varietiesData;

  return (
    <div className="space-y-8" id="grade-comparison-component">
      {/* Intro block */}
      <div className="bg-parchment p-4 sm:p-5 border border-leaf/30 space-y-2">
        <h2 className="font-serif text-2xl font-black text-plantation uppercase tracking-tight">The Grader's Craft</h2>
        <p className="text-xs text-ink/80 leading-relaxed font-sans">{introduction}</p>
      </div>

      {/* Grade comparison strip with pod-size visual scaling */}
      <div className="bg-plantation text-parchment p-4 sm:p-5 border border-leaf/30 space-y-6">
        <div className="flex items-center gap-2 text-pod-gold font-mono text-[10px] uppercase tracking-[0.15em] border-b border-leaf/20 pb-2">
          <Eye className="w-3.5 h-3.5" />
          <span>Cardamom Trade Grades — Size & Scaling Spec</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {grades.map((g) => (
            <div
              key={g.grade}
              className="bg-plantation/40 border border-leaf/25 p-4 hover:border-pod-gold/50 transition-all flex flex-col justify-between h-96 group"
            >
              {/* Header */}
              <div>
                <span className="block text-[9px] font-mono text-pod-gold/80 uppercase tracking-widest mb-1">
                  APERTURE: {g.size}
                </span>
                <h3 className="font-serif text-lg font-bold text-parchment group-hover:text-pod-gold transition-colors leading-tight">
                  {g.grade}
                </h3>
              </div>

              {/* Physical/Visual Cardamom pod scaling */}
              <div className="my-4 flex items-center justify-center h-28 relative bg-plantation/50 border border-leaf/15 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#5B8C5A_1px,transparent_1px)] [background-size:10px_10px] opacity-15"></div>
                
                {/* SVG Cardamom pod scaling based on visualSizePx */}
                <svg
                  width={g.visualSizePx * 1.5}
                  height={g.visualSizePx * 1.5}
                  viewBox="0 0 100 100"
                  className="transform hover:rotate-12 transition-transform duration-300 relative z-10 cursor-help"
                  aria-label={`Visual size representing ${g.grade}`}
                  role="img"
                >
                  <defs>
                    <linearGradient id="podGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#6DA66B" />
                      <stop offset="50%" stopColor="#5B8C5A" />
                      <stop offset="100%" stopColor="#2E563E" />
                    </linearGradient>
                    <linearGradient id="tailGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C9A86A" />
                      <stop offset="100%" stopColor="#A8512E" />
                    </linearGradient>
                  </defs>

                  {/* Little helper circle to represent sieve aperture */}
                  <circle cx="50" cy="50" r="46" fill="none" stroke="#5B8C5A" strokeDasharray="3,3" opacity="0.3" />

                  {/* Cardamom pod shape */}
                  <path
                     d="M 50 15 C 25 35, 20 65, 50 85 C 80 65, 75 35, 50 15 Z"
                    fill="url(#podGrad)"
                    stroke="#1B3A2B"
                    strokeWidth="2"
                  />
                  
                  {/* Rib lines / Ridges on cured cardamom capsule */}
                  <path d="M 50 15 Q 38 45 50 85" stroke="#1B3A2B" strokeWidth="1" fill="none" opacity="0.3" />
                  <path d="M 50 15 Q 62 45 50 85" stroke="#1B3A2B" strokeWidth="1" fill="none" opacity="0.3" />
                  
                  {/* Calyx tail on pod */}
                  <path d="M 48 83 L 50 92 L 52 83 Z" fill="url(#tailGrad)" stroke="#1B3A2B" strokeWidth="0.5" />
                  
                  {/* Attachment pedicel stem */}
                  <path d="M 49 16 L 50 8 L 51 16 Z" fill="#C9A86A" opacity="0.7" />
                </svg>

                {/* Size label overlay */}
                <div className="absolute bottom-2 right-2 text-[9px] font-mono text-parchment/50 bg-plantation/90 px-1.5 py-0.5 border border-leaf/20">
                  {g.size} sieve
                </div>
              </div>

              {/* Specs */}
              <div className="space-y-2.5 border-t border-leaf/15 pt-3.5 text-xs font-sans">
                <div>
                  <span className="block text-leaf text-[9px] uppercase tracking-wider font-bold">Premium Index</span>
                  <span className="block font-medium text-pod-gold font-mono text-[11px]">{g.premium}</span>
                </div>
                <div>
                  <span className="block text-leaf text-[9px] uppercase tracking-wider font-bold">Description</span>
                  <p className="block text-parchment/80 text-[11px] leading-snug">{g.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Malabar vs Mysore cultivar comparison */}
      <div className="space-y-4">
        <h3 className="font-serif text-lg font-black text-plantation flex items-center gap-1.5 uppercase">
          <Layers className="w-4 h-4 text-leaf" />
          <span>Botanical Cultivar Families: Malabar vs. Mysore</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cultivars.map((c) => (
            <div
              key={c.name}
              className="bg-white border border-leaf/30 p-5 hover:border-leaf/50 transition-colors space-y-3"
            >
              <div className="border-b border-leaf/20 pb-2">
                <span className="inline-block bg-leaf/10 text-leaf font-mono text-[9px] font-bold tracking-[0.12em] uppercase px-2 py-0.5 mb-1.5">
                  WESTERN GHATS ECOTYPE
                </span>
                <h4 className="font-serif text-xl font-black text-plantation">{c.name}</h4>
              </div>

              <p className="text-xs text-ink/85 font-sans leading-relaxed">{c.description}</p>

              <table className="w-full text-[11px] font-sans border-t border-leaf/15 pt-2 mt-2">
                <tbody>
                  <tr className="border-b border-leaf/10">
                    <td className="py-2 font-bold text-plantation w-1/3">Growth Habit</td>
                    <td className="py-2 text-ink/80">{c.growthHabit}</td>
                  </tr>
                  <tr className="border-b border-leaf/10">
                    <td className="py-2 font-bold text-plantation">Panicle Layout</td>
                    <td className="py-2 text-ink/80 font-mono">{c.panicles}</td>
                  </tr>
                  <tr className="border-b border-leaf/10">
                    <td className="py-2 font-bold text-plantation">Disease Tolerance</td>
                    <td className="py-2 text-ink/80">{c.diseaseResistance}</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-bold text-plantation">Best Elev. Band</td>
                    <td className="py-2 text-ink/80 font-bold text-rust-clay">{c.bestSuitedFor}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

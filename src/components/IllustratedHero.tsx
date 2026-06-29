import React from "react";
import { Compass, CalendarRange, Landmark, Sparkles } from "lucide-react";
import { ActivePage } from "../types";

interface IllustratedHeroProps {
  onPageChange: (page: ActivePage) => void;
}

export const IllustratedHero: React.FC<IllustratedHeroProps> = ({ onPageChange }) => {
  return (
    <div className="bg-plantation text-parchment relative overflow-hidden pt-8 pb-12 px-4 sm:px-6 lg:px-8 border-b border-leaf/30" id="hero-section">
      {/* Decorative subtle grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(#5B8C5A_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Side: Headline & Altitude strip */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-leaf/30 bg-leaf/10 text-pod-gold text-[10px] font-mono tracking-[0.15em] uppercase">
            <Sparkles className="w-3 h-3" />
            <span>GROWN IN MIST, GRADED BY HAND, TRADED ON TRUST</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-parchment leading-tight tracking-tight uppercase">
            The Soul of the <br />
            <span className="text-pod-gold font-normal italic lowercase font-serif">Western Ghats</span> Cardamom
          </h1>

          <p className="text-xs sm:text-sm text-parchment/80 leading-relaxed max-w-xl font-sans">
            Deep in the evergreen, canopy-covered hills of Vandanmedu and Bodhinayakkanur, generations of planters cultivate the world’s finest green cardamom. Explore our comprehensive guides from seed propagation to the electric atmosphere of the electronic auction.
          </p>

          {/* Altitude strip indicator */}
          <div className="bg-ink/60 border border-leaf/30 p-4 max-w-xl">
            <div className="flex justify-between items-center text-[10px] font-mono text-pod-gold mb-2">
              <span>GROWING BAND LIMITS</span>
              <span>600M — 1500M SEA LEVEL</span>
            </div>
            
            {/* Custom altitude slider visual */}
            <div className="relative h-8 bg-plantation/90 border border-leaf/30 overflow-hidden flex items-center">
              <div className="absolute left-0 right-0 h-px bg-leaf/20"></div>
              
              {/* Sea level (0m) */}
              <div className="absolute left-[5%] text-[8px] font-mono text-parchment/30 flex flex-col items-center">
                <span className="h-1.5 w-px bg-parchment/30"></span>
                <span>0M</span>
              </div>

              {/* Sub-optimal (Below 600m) */}
              <div className="absolute left-[20%] text-[8px] font-mono text-parchment/40">
                <span>TOO WARM</span>
              </div>

              {/* Optimal growing range */}
              <div className="absolute left-[40%] right-[10%] h-full bg-leaf/10 border-x border-pod-gold/30 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-leaf/5 via-leaf/10 to-leaf/5 animate-pulse"></div>
                <span className="text-[9px] uppercase font-mono font-bold text-pod-gold tracking-widest relative z-10">
                  OPTIMAL RANGE
                </span>
              </div>

              {/* 600m mark */}
              <div className="absolute left-[40%] text-[8px] font-mono text-pod-gold flex flex-col items-center">
                <span className="h-2 w-px bg-pod-gold"></span>
                <span className="font-bold">600M</span>
              </div>

              {/* 1500m mark */}
              <div className="absolute right-[10%] text-[8px] font-mono text-pod-gold flex flex-col items-center">
                <span className="h-2 w-px bg-pod-gold"></span>
                <span className="font-bold">1500M</span>
              </div>

              {/* Frost zone (Above 1500m) */}
              <div className="absolute right-[2%] text-[8px] font-mono text-parchment/30">
                <span>FROST</span>
              </div>
            </div>
            <p className="text-[10px] text-parchment/50 mt-1.5 font-sans italic">
              *Elevations below 600m produce poor aroma; above 1500m, frost damages the delicate pseudostems.
            </p>
          </div>

          {/* Quick CTAs */}
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={() => onPageChange("cultivation")}
              className="bg-rust-clay text-parchment hover:bg-rust-clay/95 px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 border border-rust-clay"
              id="hero-cultivation-cta"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Explore Cultivation</span>
            </button>
            <button
              onClick={() => onPageChange("market")}
              className="bg-transparent border border-pod-gold text-pod-gold hover:bg-leaf/20 hover:text-parchment px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-1.5"
              id="hero-market-cta"
            >
              <Landmark className="w-3.5 h-3.5" />
              <span>Auctions & Pricing</span>
            </button>
          </div>
        </div>

        {/* Right Side: Illustrated SVG hillside cross-section */}
        <div className="lg:col-span-5 relative" id="hero-illustration">
          <div className="aspect-square w-full max-w-[380px] mx-auto bg-ink/80 border border-leaf/30 p-3.5 relative overflow-hidden flex flex-col justify-between">
            <div className="text-[10px] font-mono text-pod-gold uppercase tracking-wider flex justify-between items-center border-b border-leaf/20 pb-1.5">
              <span>CANOPY CROSS-SECTION</span>
              <span>SHADE: 50%</span>
            </div>

            {/* Custom SVG Hillside Illustration */}
            <svg
              viewBox="0 0 400 400"
              className="w-full h-auto flex-grow my-2"
              aria-label="Cross-section illustration of a hillside cardamom plantation under forest shade canopy"
              role="img"
            >
              {/* sky / mist gradient */}
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1B3A2B" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#5B8C5A" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="ridge1Grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2E563E" />
                  <stop offset="100%" stopColor="#162E21" />
                </linearGradient>
                <linearGradient id="ridge2Grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4A7550" />
                  <stop offset="100%" stopColor="#1F3C28" />
                </linearGradient>
                <linearGradient id="ridge3Grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5B8C5A" />
                  <stop offset="100%" stopColor="#244528" />
                </linearGradient>
              </defs>

              {/* Sky background */}
              <rect width="400" height="400" fill="url(#skyGrad)" rx="0" />

              {/* Mist clouds behind mountains */}
              <path d="M 0 140 Q 100 120 200 140 T 400 140 L 400 400 L 0 400 Z" fill="#F2EDE1" fillOpacity="0.06" />
              <path d="M 0 160 Q 120 180 240 160 T 400 170 L 400 400 L 0 400 Z" fill="#5B8C5A" fillOpacity="0.1" />

              {/* Ridge 1: Far mountains */}
              <path d="M 0 180 Q 80 140 180 170 T 400 150 L 400 400 L 0 400 Z" fill="url(#ridge1Grad)" />

              {/* Mist layer */}
              <ellipse cx="200" cy="190" rx="180" ry="20" fill="#F2EDE1" fillOpacity="0.1" />

              {/* Ridge 2: Mid-ground hillside terrace */}
              <path d="M 0 240 Q 120 200 250 230 T 400 210 L 400 400 L 0 400 Z" fill="url(#ridge2Grad)" />

              {/* Shade trees (tall forest canopy) */}
              {/* Tree 1 Left */}
              <line x1="70" y1="230" x2="70" y2="100" stroke="#C9A86A" strokeWidth="3" opacity="0.8" />
              <path d="M 35 110 C 20 80, 120 80, 105 110 C 120 120, 20 120, 35 110 Z" fill="#2E563E" opacity="0.9" stroke="#5B8C5A" strokeWidth="1" />
              
              {/* Tree 2 Right */}
              <line x1="330" y1="210" x2="330" y2="80" stroke="#C9A86A" strokeWidth="4" opacity="0.8" />
              <path d="M 290 90 C 270 50, 390 50, 370 90 C 390 105, 270 105, 290 90 Z" fill="#1B3A2B" opacity="0.95" stroke="#5B8C5A" strokeWidth="1" />

              {/* Sun rays filtering through canopy */}
              <polygon points="70,100 130,280 160,280 85,100" fill="#F2EDE1" fillOpacity="0.08" />
              <polygon points="330,80 240,280 270,280 350,80" fill="#F2EDE1" fillOpacity="0.08" />

              {/* Ridge 3: Foreground Cardamom plantation (terraces) */}
              {/* Soil / Terraces */}
              <path d="M 0 310 C 100 290, 200 320, 300 290 C 350 275, 380 280, 400 270 L 400 400 L 0 400 Z" fill="url(#ridge3Grad)" />

              {/* Terraced slope step marks */}
              <path d="M 0 310 L 110 320 L 150 350 L 300 340 L 400 360" stroke="#1B3A2B" strokeWidth="2" fill="none" opacity="0.4" />

              {/* Cardamom Plants (Clumps with large palm-like leaves) */}
              {/* Cardamom clump 1 */}
              <g transform="translate(60, 310) scale(0.7)">
                {/* Rhizome root base */}
                <path d="M -15 10 Q 0 0 15 10" stroke="#C9A86A" strokeWidth="3" fill="none" />
                {/* Leaves */}
                <path d="M 0 0 C -10 -40, -40 -60, -50 -80 C -30 -60, -10 -40, 0 0 Z" fill="#5B8C5A" stroke="#1B3A2B" strokeWidth="1" />
                <path d="M 0 0 C 10 -40, 40 -60, 50 -80 C 30 -60, 10 -40, 0 0 Z" fill="#4A7550" stroke="#1B3A2B" strokeWidth="1" />
                <path d="M 0 0 C -5 -50, -15 -80, -20 -110 C -5 -80, 5 -50, 0 0 Z" fill="#5B8C5A" stroke="#1B3A2B" strokeWidth="1" />
                <path d="M 0 0 C 5 -50, 15 -80, 20 -110 C 5 -80, -5 -50, 0 0 Z" fill="#6DA66B" stroke="#1B3A2B" strokeWidth="1" />
                {/* Creeping panicles with pods at the base */}
                <path d="M -10 5 Q -25 15 -35 10" stroke="#C9A86A" strokeWidth="2" fill="none" />
                <circle cx="-35" cy="10" r="4" fill="#C9A86A" stroke="#1B3A2B" strokeWidth="1" />
                <circle cx="-25" cy="12" r="3.5" fill="#5B8C5A" stroke="#1B3A2B" strokeWidth="1" />
                <circle cx="-18" cy="8" r="4" fill="#C9A86A" stroke="#1B3A2B" strokeWidth="1" />
              </g>

              {/* Cardamom clump 2 */}
              <g transform="translate(220, 320) scale(0.9)">
                <path d="M -15 10 Q 0 0 15 10" stroke="#C9A86A" strokeWidth="3" fill="none" />
                <path d="M 0 0 C -15 -35, -35 -55, -45 -75 C -25 -55, -5 -35, 0 0 Z" fill="#5B8C5A" stroke="#1B3A2B" strokeWidth="1" />
                <path d="M 0 0 C 15 -35, 35 -55, 45 -75 C 25 -55, 5 -35, 0 0 Z" fill="#4A7550" stroke="#1B3A2B" strokeWidth="1" />
                <path d="M 0 0 C -8 -45, -18 -75, -25 -105 C -8 -75, 8 -45, 0 0 Z" fill="#5B8C5A" stroke="#1B3A2B" strokeWidth="1" />
                <path d="M 0 0 C 8 -45, 18 -75, 25 -105 C 8 -75, -8 -45, 0 0 Z" fill="#6DA66B" stroke="#1B3A2B" strokeWidth="1" />
                {/* Panicles creeping */}
                <path d="M 10 5 Q 30 18 45 12" stroke="#C9A86A" strokeWidth="2" fill="none" />
                <circle cx="45" cy="12" r="5" fill="#C9A86A" stroke="#1B3A2B" strokeWidth="1" />
                <circle cx="35" cy="15" r="4.5" fill="#5B8C5A" stroke="#1B3A2B" strokeWidth="1" />
                <circle cx="20" cy="10" r="4.5" fill="#C9A86A" stroke="#1B3A2B" strokeWidth="1" />
              </g>

              {/* Cardamom clump 3 (Foreground Right) */}
              <g transform="translate(340, 340) scale(0.8)">
                <path d="M 0 0 C -12 -40, -32 -60, -42 -85 C -22 -60, -2 -40, 0 0 Z" fill="#2E563E" stroke="#1B3A2B" strokeWidth="1" />
                <path d="M 0 0 C 12 -40, 32 -60, 42 -85 C 22 -60, 2 -40, 0 0 Z" fill="#4A7550" stroke="#1B3A2B" strokeWidth="1" />
                <path d="M 0 0 C -5 -50, -12 -80, -18 -115 C -5 -80, 5 -50, 0 0 Z" fill="#5B8C5A" stroke="#1B3A2B" strokeWidth="1" />
                {/* Creeping panicle */}
                <path d="M -5 5 Q -20 18 -30 15" stroke="#C9A86A" strokeWidth="2" fill="none" />
                <circle cx="-30" cy="15" r="5" fill="#C9A86A" />
              </g>

              {/* Mist sweeping in the valley floor */}
              <path d="M 100 280 Q 200 260 300 280 T 400 280" stroke="#F2EDE1" strokeWidth="15" fill="none" strokeLinecap="round" opacity="0.15" />
              <path d="M 120 350 Q 220 340 320 350" stroke="#F2EDE1" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.1" />

            </svg>

            <div className="flex justify-between items-center text-[10px] font-mono text-parchment/60 border-t border-leaf/20 pt-1.5">
              <span>CARDAMOM RESERVE</span>
              <span>1,250M ELEV.</span>
            </div>
          </div>
        </div>

      </div>

      {/* Intro Stats Strip in High Density Format */}
      <div className="max-w-7xl mx-auto mt-10 border-t border-b border-leaf/30 bg-ink/30" id="hero-stats-strip">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-leaf/20">
          <div className="p-4 text-center">
            <span className="block font-serif text-2xl sm:text-3xl font-bold text-pod-gold">3 – 4</span>
            <span className="block text-[9px] uppercase tracking-[0.15em] text-parchment/70 font-mono mt-0.5">Years to First Crop</span>
          </div>
          <div className="p-4 text-center">
            <span className="block font-serif text-2xl sm:text-3xl font-bold text-pod-gold">2% – 8%</span>
            <span className="block text-[9px] uppercase tracking-[0.15em] text-parchment/70 font-mono mt-0.5">Essential Volatile Oils</span>
          </div>
          <div className="p-4 text-center">
            <span className="block font-serif text-2xl sm:text-3xl font-bold text-pod-gold">600m – 1.5k</span>
            <span className="block text-[9px] uppercase tracking-[0.15em] text-parchment/70 font-mono mt-0.5">Optimal Growth Belt</span>
          </div>
          <div className="p-4 text-center">
            <span className="block font-serif text-2xl sm:text-3xl font-bold text-pod-gold">20 – 25</span>
            <span className="block text-[9px] uppercase tracking-[0.15em] text-parchment/70 font-mono mt-0.5">Day Picking Cycles</span>
          </div>
        </div>
      </div>

    </div>
  );
};

import React, { useState } from "react";
import { Menu, X, Landmark, Compass, CalendarRange, Eye, Layers, ShieldCheck, Mail, Sparkles, HelpCircle } from "lucide-react";
import { ActivePage } from "../types";

interface NavigationProps {
  activePage: ActivePage;
  onPageChange: (page: ActivePage) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activePage, onPageChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { id: ActivePage; label: string; icon: React.ReactNode }[] = [
    { id: "home", label: "Home", icon: <Compass className="w-4 h-4" /> },
    { id: "cultivation", label: "Cultivation", icon: <Layers className="w-4 h-4" /> },
    { id: "harvest", label: "Harvesting", icon: <CalendarRange className="w-4 h-4" /> },
    { id: "varieties", label: "Grades & Varieties", icon: <Eye className="w-4 h-4" /> },
    { id: "market", label: "Market Pricing", icon: <Landmark className="w-4 h-4" /> },
    { id: "health", label: "Health & Uses", icon: <HelpCircle className="w-4 h-4" /> },
    { id: "contribute", label: "Contribute", icon: <Sparkles className="w-4 h-4" /> },
    { id: "contact", label: "Contact", icon: <Mail className="w-4 h-4" /> },
    { id: "admin", label: "Admin Panel", icon: <ShieldCheck className="w-4 h-4" /> }
  ];

  return (
    <>
      {/* Upper bar with Western Ghats atmosphere */}
      <div className="bg-plantation text-parchment/70 text-xs py-2 px-4 flex justify-between items-center border-b border-leaf/20 font-mono tracking-wider">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-pod-gold animate-pulse"></span>
          <span>WESTERN GHATS CARDAMOM BELT</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span>ALTITUDE: 600m - 1500m</span>
          <span>•</span>
          <span>HUMIDITY: 75% - 90%</span>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-plantation text-parchment border-b border-leaf/30 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <button
              onClick={() => onPageChange("home")}
              className="flex items-center gap-2.5 group focus:outline-none focus:ring-1 focus:ring-pod-gold p-1"
              id="nav-logo-btn"
            >
              <div className="w-6.5 h-6.5 bg-pod-gold rounded-full flex items-center justify-center">
                <div className="w-2.5 h-3.5 bg-plantation rounded-full"></div>
              </div>
              <span className="font-serif text-lg font-black tracking-widest text-pod-gold group-hover:text-parchment transition-colors uppercase">
                ELAICHI
              </span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex space-x-0.5" aria-label="Main Navigation">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    onClick={() => onPageChange(item.id)}
                    className={`flex items-center gap-1 px-2.5 py-1 text-xs uppercase tracking-widest font-mono transition-all ${
                      isActive
                        ? "text-pod-gold border-b-2 border-pod-gold"
                        : "text-leaf hover:text-parchment"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Mobile menu button */}
            <div className="flex lg:hidden">
              <button
                id="mobile-menu-btn"
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-parchment hover:text-pod-gold hover:bg-leaf/20 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-pod-gold"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? <X className="h-6 h-6" /> : <Menu className="h-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu, show/hide based on menu state. */}
        {isOpen && (
          <div className="lg:hidden border-t border-leaf/20 bg-plantation/98 backdrop-blur" id="mobile-menu-drawer">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    onClick={() => {
                      onPageChange(item.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium transition-colors ${
                      isActive
                        ? "bg-leaf text-pod-gold border-l-4 border-pod-gold"
                        : "text-parchment/80 hover:text-parchment hover:bg-leaf/30"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export const Footer: React.FC<{ onPageChange: (page: ActivePage) => void }> = ({ onPageChange }) => {
  return (
    <footer className="bg-ink border-t border-leaf/30 mt-20 py-4 px-6 text-[10px] font-mono uppercase tracking-[0.15em] text-leaf" id="footer-container">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2">
          <span className="text-pod-gold font-bold">© 2026 ELAICHI • COOPERATIVE</span>
          <span className="hidden md:inline text-leaf/30">|</span>
          <button onClick={() => onPageChange("cultivation")} className="hover:text-parchment transition-colors cursor-pointer">CULTIVATION</button>
          <button onClick={() => onPageChange("harvest")} className="hover:text-parchment transition-colors cursor-pointer">HARVEST</button>
          <button onClick={() => onPageChange("varieties")} className="hover:text-parchment transition-colors cursor-pointer">GRADES</button>
          <button onClick={() => onPageChange("market")} className="hover:text-parchment transition-colors cursor-pointer">MARKETS</button>
          <button onClick={() => onPageChange("contribute")} className="hover:text-parchment transition-colors cursor-pointer">CONTRIBUTE</button>
          <button onClick={() => onPageChange("admin")} className="hover:text-parchment transition-colors cursor-pointer">ADMIN</button>
        </div>
        <div className="text-pod-gold/80 text-[9px] text-center md:text-right tracking-[0.15em] font-serif italic">
          "GROWN IN MIST, GRADED BY HAND, TRADED ON TRUST"
        </div>
      </div>
    </footer>
  );
};

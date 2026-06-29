import React, { useState } from "react";
import { Sprout, IndianRupee, Send, CheckCircle, Info } from "lucide-react";

interface FormSubmissionsProps {
  onTipSubmitSuccess: () => void;
  onPriceSubmitSuccess: () => void;
}

export const FormSubmissions: React.FC<FormSubmissionsProps> = ({
  onTipSubmitSuccess,
  onPriceSubmitSuccess,
}) => {
  // Farming tip state
  const [tipName, setTipName] = useState("");
  const [tipRegion, setTipRegion] = useState("");
  const [tipTitle, setTipTitle] = useState("");
  const [tipBody, setTipBody] = useState("");
  const [tipCategory, setTipCategory] = useState("cultivation");
  const [tipSuccess, setTipSuccess] = useState(false);
  const [tipError, setTipError] = useState("");
  const [tipSubmitting, setTipSubmitting] = useState(false);

  // Price submission state
  const [priceRegion, setPriceRegion] = useState("");
  const [priceGrade, setPriceGrade] = useState("8mm Bold");
  const [pricePerKg, setPricePerKg] = useState("");
  const [priceDate, setPriceDate] = useState(new Date().toISOString().split("T")[0]);
  const [priceNotes, setPriceNotes] = useState("");
  const [priceSuccess, setPriceSuccess] = useState(false);
  const [priceError, setPriceError] = useState("");
  const [priceSubmitting, setPriceSubmitting] = useState(false);

  // Grades available for choice
  const gradesList = [
    "8mm Bold",
    "Alleppey Green Extra Bold",
    "Alleppey Green",
    "Mixed / Light",
  ];

  const handleTipSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tipRegion || !tipTitle || !tipBody || !tipCategory) {
      setTipError("Please fill out all required fields.");
      return;
    }

    setTipError("");
    setTipSubmitting(true);

    try {
      const response = await fetch("/api/farming_tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contributor_name: tipName,
          region: tipRegion,
          title: tipTitle,
          body: tipBody,
          category: tipCategory,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Failed to submit farming tip.");
      }

      setTipSuccess(true);
      setTipName("");
      setTipRegion("");
      setTipTitle("");
      setTipBody("");
      setTipCategory("cultivation");
      onTipSubmitSuccess();

      // Clear success message after 5s
      setTimeout(() => setTipSuccess(false), 5000);
    } catch (err: any) {
      setTipError(err.message || "Something went wrong.");
    } finally {
      setTipSubmitting(false);
    }
  };

  const handlePriceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!priceRegion || !priceGrade || !pricePerKg || !priceDate) {
      setPriceError("Please fill out all required fields.");
      return;
    }

    const numericPrice = Number(pricePerKg);
    if (isNaN(numericPrice) || numericPrice <= 0) {
      setPriceError("Price must be a positive number.");
      return;
    }

    setPriceError("");
    setPriceSubmitting(true);

    try {
      const response = await fetch("/api/market_prices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          region: priceRegion,
          grade: priceGrade,
          price_per_kg: numericPrice,
          reported_date: priceDate,
          notes: priceNotes,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Failed to submit price report.");
      }

      setPriceSuccess(true);
      setPriceRegion("");
      setPriceGrade("8mm Bold");
      setPricePerKg("");
      setPriceNotes("");
      onPriceSubmitSuccess();

      // Clear success message after 5s
      setTimeout(() => setPriceSuccess(false), 5000);
    } catch (err: any) {
      setPriceError(err.message || "Something went wrong.");
    } finally {
      setPriceSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="submissions-container">
      
      {/* Column 1: Farming Tip Submission Form */}
      <div className="bg-white p-4 sm:p-5 border border-leaf/30 space-y-4">
        <div className="border-b border-leaf/20 pb-3">
          <h3 className="font-serif text-lg font-black text-plantation flex items-center gap-1.5 uppercase">
            <Sprout className="w-5 h-5 text-leaf" />
            <span>Submit a Farming Tip</span>
          </h3>
          <p className="text-[11px] text-ink/60 font-sans mt-0.5">
            Share your experience in shade management, soil health, irrigation, or pest prevention. Help the community grow.
          </p>
        </div>

        {tipSuccess && (
          <div className="bg-leaf/10 border border-leaf/30 text-plantation p-3 text-xs">
            <CheckCircle className="w-4 h-4 text-leaf flex-shrink-0 inline-block mr-1.5 align-middle" />
            <span className="align-middle">Your farming tip has been submitted. It will appear once approved by moderators.</span>
          </div>
        )}

        {tipError && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-3 text-xs">
            {tipError}
          </div>
        )}

        <form onSubmit={handleTipSubmit} className="space-y-3.5 text-xs font-sans">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="tip-name" className="block text-[10px] font-bold uppercase text-ink/75 mb-0.5">
                Your Name <span className="text-ink/30 font-normal">(Optional)</span>
              </label>
              <input
                id="tip-name"
                type="text"
                placeholder="e.g. Joseph Kurian"
                value={tipName}
                onChange={(e) => setTipName(e.target.value)}
                className="w-full bg-parchment/30 border border-leaf/25 px-2.5 py-1.5 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors"
              />
            </div>

            <div>
              <label htmlFor="tip-region" className="block text-[10px] font-bold uppercase text-ink/75 mb-0.5">
                Growing Region <span className="text-rust-clay">*</span>
              </label>
              <input
                id="tip-region"
                type="text"
                required
                placeholder="e.g. Idukki, Wayanad"
                value={tipRegion}
                onChange={(e) => setTipRegion(e.target.value)}
                className="w-full bg-parchment/30 border border-leaf/25 px-2.5 py-1.5 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="tip-category" className="block text-[10px] font-bold uppercase text-ink/75 mb-0.5">
                Topic Category <span className="text-rust-clay">*</span>
              </label>
              <select
                id="tip-category"
                value={tipCategory}
                onChange={(e) => setTipCategory(e.target.value)}
                className="w-full bg-parchment/30 border border-leaf/25 px-2.5 py-1.5 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors cursor-pointer text-xs"
              >
                <option value="cultivation">Cultivation & Planting</option>
                <option value="harvest">Harvesting & Picking</option>
                <option value="pest-management">Pest & Disease Control</option>
                <option value="other">Other Advice</option>
              </select>
            </div>

            <div>
              <label htmlFor="tip-title" className="block text-[10px] font-bold uppercase text-ink/75 mb-0.5">
                Tip Headline <span className="text-rust-clay">*</span>
              </label>
              <input
                id="tip-title"
                type="text"
                required
                placeholder="e.g. Preparing soil pit mix"
                value={tipTitle}
                onChange={(e) => setTipTitle(e.target.value)}
                className="w-full bg-parchment/30 border border-leaf/25 px-2.5 py-1.5 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="tip-body" className="block text-[10px] font-bold uppercase text-ink/75 mb-0.5">
              Your Advice / Tip Details <span className="text-rust-clay">*</span>
            </label>
            <textarea
              id="tip-body"
              required
              rows={4}
              placeholder="Provide a thorough, practical explanation so other planters can follow your advice..."
              value={tipBody}
              onChange={(e) => setTipBody(e.target.value)}
              className="w-full bg-parchment/30 border border-leaf/25 px-2.5 py-2 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors resize-y"
            ></textarea>
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={tipSubmitting}
              className="w-full bg-plantation hover:bg-plantation/95 text-parchment disabled:opacity-50 py-2.5 font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
              id="submit-tip-btn"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{tipSubmitting ? "Submitting Advice..." : "Submit Farming Tip"}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Column 2: Market Price Submission Form */}
      <div className="bg-white p-4 sm:p-5 border border-leaf/30 space-y-4">
        <div className="border-b border-leaf/20 pb-3">
          <h3 className="font-serif text-lg font-black text-plantation flex items-center gap-1.5 uppercase">
            <IndianRupee className="w-5 h-5 text-rust-clay" />
            <span>Report Market Price</span>
          </h3>
          <p className="text-[11px] text-ink/60 font-sans mt-0.5">
            Report auction sales, private dealer rates, or regional market trends. Keeping trading data transparent.
          </p>
        </div>

        {priceSuccess && (
          <div className="bg-leaf/10 border border-leaf/30 text-plantation p-3 text-xs">
            <CheckCircle className="w-4 h-4 text-leaf flex-shrink-0 inline-block mr-1.5 align-middle" />
            <span className="align-middle">Your price report has been submitted for moderator review.</span>
          </div>
        )}

        {priceError && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-3 text-xs">
            {priceError}
          </div>
        )}

        <form onSubmit={handlePriceSubmit} className="space-y-3.5 text-xs font-sans text-ink">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="price-region" className="block text-[10px] font-bold uppercase text-ink/75 mb-0.5">
                Market Center / Region <span className="text-rust-clay">*</span>
              </label>
              <input
                id="price-region"
                type="text"
                required
                placeholder="e.g. Vandanmedu Auction"
                value={priceRegion}
                onChange={(e) => setPriceRegion(e.target.value)}
                className="w-full bg-parchment/30 border border-leaf/25 px-2.5 py-1.5 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors"
              />
            </div>

            <div>
              <label htmlFor="price-grade" className="block text-[10px] font-bold uppercase text-ink/75 mb-0.5">
                Assorted Trade Grade <span className="text-rust-clay">*</span>
              </label>
              <select
                id="price-grade"
                value={priceGrade}
                onChange={(e) => setPriceGrade(e.target.value)}
                className="w-full bg-parchment/30 border border-leaf/25 px-2.5 py-1.5 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors cursor-pointer text-xs"
              >
                {gradesList.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="price-per-kg" className="block text-[10px] font-bold uppercase text-ink/75 mb-0.5">
                Price per kg (₹) <span className="text-rust-clay">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-ink/50 font-bold font-mono text-xs">
                  ₹
                </div>
                <input
                  id="price-per-kg"
                  type="number"
                  required
                  placeholder="e.g. 2450"
                  value={pricePerKg}
                  onChange={(e) => setPricePerKg(e.target.value)}
                  className="w-full bg-parchment/30 border border-leaf/25 pl-6 pr-2.5 py-1.5 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors font-mono text-xs"
                />
              </div>
            </div>

            <div>
              <label htmlFor="price-date" className="block text-[10px] font-bold uppercase text-ink/75 mb-0.5">
                Reported Date <span className="text-rust-clay">*</span>
              </label>
              <input
                id="price-date"
                type="date"
                required
                value={priceDate}
                onChange={(e) => setPriceDate(e.target.value)}
                className="w-full bg-parchment/30 border border-leaf/25 px-2.5 py-1.5 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors font-mono cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label htmlFor="price-notes" className="block text-[10px] font-bold uppercase text-ink/75 mb-0.5">
              Trading Notes / Remarks <span className="text-ink/30 font-normal">(Optional)</span>
            </label>
            <textarea
              id="price-notes"
              rows={2}
              placeholder="e.g. Low arrivals, strong exporter bidding, weather was foggy..."
              value={priceNotes}
              onChange={(e) => setPriceNotes(e.target.value)}
              className="w-full bg-parchment/30 border border-leaf/25 px-2.5 py-1.5 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors resize-y"
            ></textarea>
          </div>

          <div className="bg-parchment/40 border border-leaf/10 p-2.5 flex gap-1.5 items-start text-[10px] text-ink/70">
            <Info className="w-3.5 h-3.5 text-leaf flex-shrink-0 mt-0.5" />
            <span>
              By reporting, you assert that this trade represents a genuine transaction. Prices will be verified against regional auction indexes prior to publication.
            </span>
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={priceSubmitting}
              className="w-full bg-rust-clay hover:bg-rust-clay/95 text-parchment disabled:opacity-50 py-2.5 font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
              id="submit-price-btn"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{priceSubmitting ? "Reporting Price..." : "Submit Price Report"}</span>
            </button>
          </div>
        </form>
      </div>

    </div>
  );
};

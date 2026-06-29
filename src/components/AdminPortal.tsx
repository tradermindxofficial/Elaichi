import React, { useState, useEffect } from "react";
import { FarmingTip, MarketPrice } from "../types";
import { ShieldAlert, CheckCircle, Trash2, KeyRound, ListRestart, HelpCircle } from "lucide-react";

interface AdminPortalProps {
  onDataChanged: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ onDataChanged }) => {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Pending lists
  const [pendingTips, setPendingTips] = useState<FarmingTip[]>([]);
  const [pendingPrices, setPendingPrices] = useState<MarketPrice[]>([]);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;

    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (response.ok) {
        setIsAuthenticated(true);
        // Save token locally
        localStorage.setItem("admin_token", password);
        fetchPendingData(password);
      } else {
        setError("Invalid credentials. Try again.");
      }
    } catch (err) {
      setError("Failed to verify credentials.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword("");
    localStorage.removeItem("admin_token");
    setPendingTips([]);
    setPendingPrices([]);
  };

  const fetchPendingData = async (token: string) => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/pending", {
        headers: {
          Authorization: token,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setPendingTips(data.farming_tips || []);
        setPendingPrices(data.market_prices || []);
      } else {
        setError("Session expired. Please login again.");
        handleLogout();
      }
    } catch (err) {
      setError("Failed to fetch moderation queue.");
    } finally {
      setLoading(false);
    }
  };

  // Check for stored credentials
  useEffect(() => {
    const stored = localStorage.getItem("admin_token");
    if (stored) {
      setPassword(stored);
      setIsAuthenticated(true);
      fetchPendingData(stored);
    }
  }, []);

  const handleApprove = async (id: string, type: "tip" | "price") => {
    const stored = localStorage.getItem("admin_token");
    if (!stored) return;

    try {
      const response = await fetch("/api/admin/approve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: stored,
        },
        body: JSON.stringify({ id, type }),
      });

      if (response.ok) {
        // Refresh lists
        fetchPendingData(stored);
        onDataChanged();
      } else {
        alert("Verification failed. Please re-authenticate.");
      }
    } catch (err) {
      console.error("Error approving item:", err);
    }
  };

  const handleDelete = async (id: string, type: "tip" | "price") => {
    const stored = localStorage.getItem("admin_token");
    if (!stored) return;

    if (!confirm(`Are you sure you want to reject and delete this ${type === "tip" ? "farming tip" : "price report"}?`)) {
      return;
    }

    try {
      const response = await fetch("/api/admin/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: stored,
        },
        body: JSON.stringify({ id, type }),
      });

      if (response.ok) {
        // Refresh lists
        fetchPendingData(stored);
        onDataChanged();
      } else {
        alert("Failed to delete item.");
      }
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  // If not authenticated, render login form
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto bg-white p-5 border border-leaf/30 space-y-5" id="admin-login-box">
        <div className="text-center space-y-1">
          <div className="w-10 h-10 bg-rust-clay/10 text-rust-clay flex items-center justify-center mx-auto border border-rust-clay/15">
            <KeyRound className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-xl font-black text-plantation uppercase tracking-tight">Moderator Gateway</h2>
          <p className="text-[11px] text-ink/60 font-sans">
            To view and approve user-submitted farming tips and auction price reports, input the secret password.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-2.5 text-center text-xs font-mono">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-xs font-sans text-ink">
          <div>
            <label htmlFor="admin-pass" className="block text-[10px] font-bold uppercase text-ink/75 mb-1">
              Secret Passkey
            </label>
            <input
              id="admin-pass"
              type="password"
              required
              placeholder="••••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-parchment/30 border border-leaf/25 px-3 py-2 focus:bg-white focus:outline-none focus:border-rust-clay font-medium text-ink transition-colors font-mono tracking-widest"
            />
            <p className="text-[10px] text-ink/45 mt-1italic">
              Hint: The setup passkey is <span className="font-mono bg-parchment px-1 rounded text-ink/65 font-bold">cardamom2026</span>
            </p>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-plantation hover:bg-plantation/95 text-parchment disabled:opacity-50 py-2.5 font-mono text-xs uppercase tracking-wider transition-all"
            id="admin-login-submit"
          >
            {submitting ? "Authenticating..." : "Enter Portal"}
          </button>
        </form>
      </div>
    );
  }

  // Authenticated state
  return (
    <div className="space-y-8" id="admin-portal-dashboard">
      
      {/* Admin header */}
      <div className="bg-plantation text-parchment p-4 sm:p-5 border border-leaf/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-pod-gold font-mono text-[10px] uppercase tracking-[0.15em]">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>MODERATION PANEL ACTIVE</span>
          </div>
          <h2 className="font-serif text-2xl font-black uppercase">Verification Queue</h2>
          <p className="text-xs text-parchment/70 max-w-xl font-sans">
            Review community contributions. Approved posts will instantly sync to the public guides and price trend line charts.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => fetchPendingData(localStorage.getItem("admin_token") || "")}
            className="bg-leaf/30 hover:bg-leaf/40 border border-leaf/40 text-parchment px-3 py-1.5 text-xs font-mono transition-colors flex items-center gap-1 focus:outline-none cursor-pointer"
          >
            <ListRestart className="w-3.5 h-3.5" />
            <span>REFRESH</span>
          </button>
          <button
            onClick={handleLogout}
            className="bg-rust-clay hover:bg-rust-clay/95 text-parchment px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors focus:outline-none cursor-pointer"
          >
            LOGOUT
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <span className="font-mono text-xs text-ink/40 animate-pulse">Scanning database and rules...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* Section: Pending Farming Tips */}
          <div className="xl:col-span-6 space-y-4">
            <h3 className="font-serif text-md font-black text-plantation border-b border-leaf/20 pb-1.5 flex justify-between items-center uppercase">
              <span>Farming Tips ({pendingTips.length})</span>
              <span className="text-[9px] font-mono font-normal text-ink/40 bg-parchment px-2 py-0.5 border border-leaf/10">
                PENDING APPROVAL
              </span>
            </h3>

            {pendingTips.length === 0 ? (
              <div className="bg-white border border-dashed border-leaf/25 p-6 text-center text-xs font-sans text-ink/50 italic">
                Farming advice queue is clear. No items pending.
              </div>
            ) : (
              <div className="space-y-3">
                {pendingTips.map((tip) => (
                  <div
                    key={tip.id}
                    className="bg-white border border-leaf/25 p-4 space-y-3 hover:border-leaf/35 transition-colors"
                  >
                    <div className="flex justify-between items-start border-b border-leaf/10 pb-2">
                      <div>
                        <span className="text-[9px] bg-leaf/10 text-leaf font-bold font-mono px-2 py-0.5 border border-leaf/15">
                          {tip.category}
                        </span>
                        <h4 className="font-serif text-base font-black text-plantation mt-1">{tip.title}</h4>
                      </div>
                      <span className="text-[9px] text-ink/40 font-mono">
                        {new Date(tip.created_at).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="text-xs text-ink/85 leading-relaxed font-sans">{tip.body}</p>

                    <div className="flex justify-between items-center pt-1 text-xs font-mono">
                      <span className="text-[10px] text-ink/60 italic">
                        By: {tip.contributor_name || "Anonymous"} ({tip.region})
                      </span>
                      
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => handleApprove(tip.id, "tip")}
                          className="bg-leaf hover:bg-leaf/95 text-parchment px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors flex items-center gap-1 focus:outline-none cursor-pointer"
                        >
                          <CheckCircle className="w-3 h-3" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => handleDelete(tip.id, "tip")}
                          className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors flex items-center gap-1 focus:outline-none cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section: Pending Market Prices */}
          <div className="xl:col-span-6 space-y-4">
            <h3 className="font-serif text-md font-black text-plantation border-b border-leaf/20 pb-1.5 flex justify-between items-center uppercase">
              <span>Market Reports ({pendingPrices.length})</span>
              <span className="text-[9px] font-mono font-normal text-ink/40 bg-parchment px-2 py-0.5 border border-leaf/10">
                PENDING VERIFICATION
              </span>
            </h3>

            {pendingPrices.length === 0 ? (
              <div className="bg-white border border-dashed border-leaf/25 p-6 text-center text-xs font-sans text-ink/50 italic">
                Market report queue is clear. No items pending.
              </div>
            ) : (
              <div className="space-y-3">
                {pendingPrices.map((price) => (
                  <div
                    key={price.id}
                    className="bg-white border border-leaf/25 p-4 space-y-3 hover:border-leaf/35 transition-colors"
                  >
                    <div className="flex justify-between items-start border-b border-leaf/10 pb-2">
                      <div>
                        <span className="text-[9px] bg-rust-clay/10 text-rust-clay font-bold font-mono px-2 py-0.5 border border-rust-clay/15">
                          {price.grade}
                        </span>
                        <h4 className="font-serif text-base font-black text-plantation mt-1">{price.region}</h4>
                      </div>
                      <div className="text-right">
                        <span className="block font-mono text-base font-black text-rust-clay">
                          ₹{price.price_per_kg.toLocaleString()}
                        </span>
                        <span className="block text-[8px] text-ink/40 font-mono">per kg</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs font-sans text-ink/75 leading-relaxed bg-parchment/35 p-2.5 border border-leaf/15">
                      <div>
                        <span className="block text-[8px] uppercase font-mono text-ink/40 font-bold">Trading Date</span>
                        <span className="font-semibold">{price.reported_date}</span>
                      </div>
                      <div>
                        <span className="block text-[8px] uppercase font-mono text-ink/40 font-bold">Notes / Remarks</span>
                        <span className="italic">"{price.notes || "None provided"}"</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-1 text-xs font-mono">
                      <span className="text-[9px] text-ink/40">
                        Received: {new Date(price.created_at).toLocaleDateString()}
                      </span>

                      <div className="flex gap-1.5">
                        <button
                          onClick={() => handleApprove(price.id, "price")}
                          className="bg-leaf hover:bg-leaf/95 text-parchment px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors flex items-center gap-1 focus:outline-none cursor-pointer"
                        >
                          <CheckCircle className="w-3 h-3" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => handleDelete(price.id, "price")}
                          className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors flex items-center gap-1 focus:outline-none cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
};

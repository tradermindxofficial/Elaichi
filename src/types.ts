export type ActivePage =
  | "home"
  | "cultivation"
  | "harvest"
  | "varieties"
  | "market"
  | "health"
  | "contribute"
  | "contact"
  | "admin";

export interface FarmingTip {
  id: string;
  created_at: string;
  contributor_name: string;
  region: string;
  title: string;
  body: string;
  category: "cultivation" | "harvest" | "pest-management" | "other";
  approved: boolean;
}

export interface MarketPrice {
  id: string;
  created_at: string;
  region: string;
  grade: string;
  price_per_kg: number;
  reported_date: string;
  notes?: string;
  approved: boolean;
}

export interface EducationTip {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  detailedPoints: string[];
  impactPercentage: string;
  estimatedSavingRupiah: string;
  iconName: string;
  badge: string;
}

export interface RenewableBenefit {
  id: string;
  category: "solar" | "wind";
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  advantages: string[];
  keyMetric: {
    value: string;
    label: string;
  };
  lifespan: string;
  co2Reduction: string;
  roiEstimate: string;
}

export interface Product {
  id: string;
  name: string;
  category: "led" | "smart-home" | "solar-wind";
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  tagline: string;
  features: string[];
  energyEfficiency: string; // e.g. "Hemat 85% Daya", "Standby 0.2W"
  energyRatingBadge: string; // e.g. "A+++ Bintang 5"
  specs: Record<string, string>;
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
  billBefore: string;
  billAfter: string;
  savingPercent: string;
  quote: string;
  implementedTech: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model" | "system";
  content: string;
  timestamp: string;
  suggestedActions?: string[];
}

export interface AuditData {
  currentBill: number;
  estimatedKWh: number;
  totalPotentialMonthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
  co2ReductionKgYear: number;
  treesEquivalent: number;
  actionItems: {
    title: string;
    impact: string;
    description: string;
  }[];
}

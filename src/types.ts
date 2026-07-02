export type PageType = "splash" | "home" | "services" | "portfolio" | "about" | "contact" | "profile" | "sonic" | "ai-lab";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: "creative" | "design" | "marketing" | "ai";
  iconName: string;
  features: string[];
  samplePrompt: string;
  tags: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "video" | "design" | "motion" | "ads" | "branding";
  description: string;
  imageUrl: string;
  metrics?: { label: string; value: string }[];
  tags: string[];
  videoUrl?: string; // Optional mockup url
  liveUrl?: string;  // View Live redirection URL
  breakdown?: {      // Detailed project breakdown
    challenge: string;
    solution: string;
    process: string[];
  };
}

export interface ClientProfile {
  businessName: string;
  industry: string;
  budgetRange: string;
  selectedServices: string[];
  notes?: string;
  roadmap?: GrowthRoadmap;
  strategy?: CreativeStrategy;
}

export interface GrowthRoadmap {
  executiveSummary: string;
  milestones: {
    week: string;
    title: string;
    description: string;
    impact: string;
  }[];
  projectedGrowth: string;
}

export interface CreativeStrategy {
  taglines: string[];
  marketingIdeas: {
    title: string;
    description: string;
  }[];
  designInspiration: string[];
  roadmapSteps: {
    phase: string;
    title: string;
    details: string;
  }[];
}

export type PageRoute =
  | "home"
  | "schemes"
  | "eligibility"
  | "centers"
  | "voice"
  | "posters"
  | "developers";

export type LanguageCode =
  | "kn-IN"
  | "en-IN"
  | "auto"
  | "hi-IN"
  | "ta-IN"
  | "te-IN"
  | "ml-IN"
  | "mr-IN"
  | "bn-IN"
  | "gu-IN"
  | "pa-IN"
  | "or-IN";

export type SchemeLevel = "Karnataka State" | "Central Scheme" | "Joint Scheme";

export type SchemeCategory =
  | "All"
  | "Guarantees"
  | "Farmers"
  | "Women & Child"
  | "Health & Housing"
  | "Students & Youth"
  | "Senior & Workers";

export interface Scheme {
  id: string;
  titleEn: string;
  titleKn: string;
  level: SchemeLevel;
  category: Exclude<SchemeCategory, "All">;
  benefitSummaryEn: string;
  benefitSummaryKn: string;
  benefitAmount: string;
  descriptionEn: string;
  descriptionKn: string;
  eligibilityEn: string[];
  eligibilityKn: string[];
  documentsEn: string[];
  documentsKn: string[];
  applyWhereEn: string;
  applyWhereKn: string;
  portalUrl: string;
  portalLabel: string;
  helpline?: string;
  tags: {
    roles: string[];
    rationCards: string[];
    gender: "any" | "female";
    ageGroups: string[];
    areas: ("rural" | "urban" | "any")[];
  };
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
  language: LanguageCode;
  isTranslated?: boolean;
}

export interface CitizenProfile {
  role: string;
  ageGroup: string;
  rationCard: string;
  gender: string;
  area: string;
}

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
  greeting: string;
  micPrompt: string;
  sampleQuestions: string[];
}

export interface DailyUpdateItem {
  title: string;
  portal: string;
  date: string;
  category: string;
  summary: string;
  url: string;
}

export interface DailyUpdatesResponse {
  date: string;
  updatedAt: string;
  language: string;
  cached?: boolean;
  items: DailyUpdateItem[];
  summary: string;
  sources: Array<{ url: string; title?: string }>;
}


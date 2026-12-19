// Shared content contracts. Pages render these; copy lives in the data files beside this one.

export interface CaseMetric {
  value: string;
  label: string;
}

export interface CaseQuote {
  text: string;
  name: string;
  role: string;
}

export interface CaseImage {
  src: string;
  alt: string;
  caption?: string;
  /** The screen's one-line description from the original case page. */
  description?: string;
  /** Intrinsic size, so the page reserves the space. */
  width?: number;
  height?: number;
}

export interface CaseFact {
  label: string;
  value: string;
}

export interface CaseSection {
  title: string;
  body: string;
}

export interface CaseFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface CaseStudy {
  /** URL segment under /our-work, e.g. 'gichev-trejd' or 'rimaterm'. Must match the existing routes. */
  slug: string;
  client: string;
  /** The project's own name, e.g. 'Warehouse Management System'. */
  title: string;
  /** One sentence for cards and listings. */
  summary: string;
  industry: string;
  kind: 'product' | 'team';
  /** True when the case itself states AI, ML, predictive analytics or automation work. */
  ai: boolean;
  /** Exact phrases from the case that make it an AI story, for badges and the AI page. */
  aiHighlights?: string[];
  logo: string;
  cover: string;
  /** 'type' renders a typographic cover (client logo, tenure in purple, one quiet line) instead of the cover image. */
  coverKind?: 'image' | 'type';
  /** The quiet line under the tenure on a typographic cover. */
  coverLine?: string;
  mockupNote?: string;
  facts: CaseFact[];
  sections: CaseSection[];
  metrics: CaseMetric[];
  features: CaseFeature[];
  stack?: string[];
  images: CaseImage[];
  quotes: CaseQuote[];
  seoTitle: string;
  seoDescription: string;
  /** Optional copy kept from the original case page. */
  heroName?: string;
  tagline?: string;
  storyTitle?: string;
  storyLead?: string;
  featuresTitle?: string;
  screensTitle?: string;
  quotesTitle?: string;
  closeTitle?: string;
  closeAction?: string;
  /** The name and client the old work cards used, when they differ. */
  cardTitle?: string;
  cardClient?: string;
  coverAlt?: string;
  logoWidth?: number;
  logoHeight?: number;
  /** The hero visuals of the original page (wide screen, or a run of phone screens). */
  gallery?: CaseImage[];
}

export interface Capability {
  slug: string;
  title: string;
  /** What it is, one sentence. */
  summary: string;
  /** The problem a client brings. */
  problem: string;
  /** What we build, as concrete parts. */
  build: string[];
  /** Which ResolVR service page it comes from. */
  service: { label: string; route: string };
  /** A real case that shows related work, if any. */
  proof?: { label: string; route: string };
}

export type Faq = { question: string; answer: string };

export type RoofingService = {
  slug: string;
  title: string;
  short: string;
  kicker: string;
  summary: string;
  answer: string;
  signs: string[];
  systems: string[];
  faqs: [string, string][];
};

export type ServiceLocation = {
  slug: string;
  name: string;
  county: string;
  zone: string;
  summary: string;
  context: string[];
  neighborhoods: string[];
  faqs: [string, string][];
};

export type ResourceArticle = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  description: string;
  intro: string;
  sections: [string, string, string[]][];
  faqs: [string, string][];
};

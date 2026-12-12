export const CATEGORIES = ["Web development", "Machine learning", "Data analysis", "Others"] as const;
export type Category = (typeof CATEGORIES)[number];

/** A measured result from before and after the remake. */
export interface Result {
  name: string;
  before: string;
  after: string;
}

export interface Project {
  slug: string;
  title: string;
  /** The first one is the label on the card. */
  categories: Category[];
  /** Address of the running website. Only when it works. */
  demo?: string;
  /** Repository names under the GitHub account, the main one first. */
  repos: string[];
  summary: string;
  /** The most important measured result. */
  highlight?: string;
  /** What exists in the repository today. */
  features: string[];
  stack: string[];
  /** Tutorial the project started from, if any. */
  origin?: string;
  /** "remade" requires results; "planned" means only the original version exists. */
  stage: "planned" | "remade";
  /** `chart` images are shown whole, on white. */
  cover?: { src: string; alt: string; chart?: boolean };
  results: Result[];
  /** Planned work, shown as not done yet. */
  next: string[];
}

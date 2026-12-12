export const CATEGORIES = ["Web development", "Machine learning", "Data analysis", "Others"] as const;
export type Category = (typeof CATEGORIES)[number];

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
  /** What a visitor sees and does on the website. The first paragraph is also on the card. */
  website?: string[];
  /** What exists in the repository today. */
  features: string[];
  stack: string[];
  /** Tutorial the project started from, if any. */
  origin?: string;
  /** `chart` images are shown whole, on white. */
  cover?: { src: string; alt: string; chart?: boolean };
  /** Planned work, shown as not done yet. */
  next?: string[];
}

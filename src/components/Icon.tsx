import { siGithub } from "simple-icons";

const DRAWINGS = {
  home: "M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-6h4v6",
  projects: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  about: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 20c0-4 3.5-5.5 8-5.5s8 1.5 8 5.5",
  contact: "M3 6h18v12H3zM3 7l9 6 9-6",
  website: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14",
  model: "M4 4v16h16M7.5 15l4-5 3 3 5-7",
  data: "M4 4v16h16M8 16v-4M12.5 16V7M17 16v-6",
  next: "M4 12h16M14 6l6 6-6 6",
  back: "M20 12H4M10 6l-6 6 6 6",
  download: "M12 4v11M7 11l5 5 5-5M4 20h16",
  linkedin: "M4 4h16v16H4zM8 11v5M8 7.5v.5M12 16v-5M12 13c0-2.5 4-2.5 4 0v3",
};

export type IconName = keyof typeof DRAWINGS | "github";

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {name === "github" ? <path d={siGithub.path} fill="currentColor" stroke="none" /> : <path d={DRAWINGS[name]} />}
    </svg>
  );
}

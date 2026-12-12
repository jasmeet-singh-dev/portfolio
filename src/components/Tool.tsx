import {
  siClerk,
  siDocker,
  siFastapi,
  siGithubactions,
  siJupyter,
  siMysql,
  siNextdotjs,
  siPandas,
  siPython,
  siReact,
  siReactquery,
  siScikitlearn,
  siSqlite,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVite,
  siVitest,
} from "simple-icons";

const LOGOS: Record<string, { path: string; hex: string }> = {
  Clerk: siClerk,
  Docker: siDocker,
  FastAPI: siFastapi,
  "GitHub Actions": siGithubactions,
  Jupyter: siJupyter,
  MySQL: siMysql,
  "Next.js": siNextdotjs,
  pandas: siPandas,
  Python: siPython,
  React: siReact,
  "TanStack Query": siReactquery,
  "scikit-learn": siScikitlearn,
  SQLite: siSqlite,
  "Tailwind CSS": siTailwindcss,
  "three.js": siThreedotjs,
  TypeScript: siTypescript,
  Vite: siVite,
  Vitest: siVitest,
};
/** Black or nearly black logos take the text colour, so that they can be seen in both themes. */
const DARK = new Set([siPandas, siThreedotjs, siNextdotjs, siSqlite].map((logo) => logo.hex));

/** The name of a tool, with its logo if it has one. */
export function Tool({ name }: { name: string }) {
  const logo = LOGOS[name];
  return (
    <li>
      {logo && (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill={DARK.has(logo.hex) ? "currentColor" : `#${logo.hex}`}>
          <path d={logo.path} />
        </svg>
      )}
      {name}
    </li>
  );
}

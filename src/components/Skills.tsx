import { Tool } from "./Tool";

/** Only tools that a project on this website uses. */
const TOOLS = [
  "Python",
  "pandas",
  "scikit-learn",
  "Jupyter",
  "FastAPI",
  "SQLite",
  "MySQL",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "three.js",
  "Docker",
  "GitHub Actions",
];

export function Skills() {
  return (
    <ul className="skills">
      {TOOLS.map((name) => (
        <Tool key={name} name={name} />
      ))}
    </ul>
  );
}

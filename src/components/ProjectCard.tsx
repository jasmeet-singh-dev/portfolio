import type { Project } from "../data/types";
import { GITHUB } from "../data/projects";
import { Icon } from "./Icon";
import { Tool } from "./Tool";

export function ProjectCard({ project: p }: { project: Project }) {
  const details = `#/projects/${p.slug}`;
  return (
    <li className="card">
      <a className="picture" href={p.demo ?? details} tabIndex={-1} aria-hidden="true">
        {p.cover ? (
          <img src={p.cover.src} alt="" loading="lazy" className={p.cover.chart ? "chart" : undefined} />
        ) : (
          <span>{p.stack[0]}</span>
        )}
      </a>
      <span className={`badge ${p.categories[0]!.toLowerCase().replace(" ", "-")}`}>{p.categories[0]}</span>
      <h3>
        <a href={details}>{p.title}</a>
      </h3>
      <p>{p.summary}</p>
      {p.highlight && <p className="highlight">{p.highlight}</p>}
      <ul className="chips" aria-label="Built with">
        {p.stack.slice(0, 3).map((s) => (
          <Tool key={s} name={s} />
        ))}
      </ul>
      <p className="links">
        {p.demo && (
          <a className="button primary with-icon" href={p.demo}>
            <Icon name="website" />
            Open website<span className="visually-hidden">: {p.title}</span>
          </a>
        )}
        <a className="button with-icon" href={`${GITHUB}/${p.repos[0]}`}>
          <Icon name="github" />
          Code<span className="visually-hidden">: {p.title}</span>
        </a>
        <a className="more" href={details} aria-label={`Details: ${p.title}`}>
          <Icon name="next" />
        </a>
      </p>
    </li>
  );
}

import { Icon } from "../components/Icon";
import { Tool } from "../components/Tool";
import { GITHUB } from "../data/projects";
import type { Project } from "../data/types";

export function ProjectPage({ project: p }: { project: Project }) {
  return (
    <article>
      <a className="with-icon" href="#projects">
        <Icon name="back" />
        All projects
      </a>
      <h1>{p.title}</h1>
      <p className="tagline">{p.summary}</p>
      <ul className="chips" aria-label="Built with">
        {p.stack.map((s) => (
          <Tool key={s} name={s} />
        ))}
      </ul>
      <p className="links">
        {p.demo && (
          <a className="button primary with-icon" href={p.demo}>
            <Icon name="website" />
            Open website
          </a>
        )}
        <a className="button with-icon" href={`${GITHUB}/${p.repos[0]}`}>
          <Icon name="github" />
          View code
        </a>
      </p>
      {p.cover && <img className={p.cover.chart ? "cover chart" : "cover"} src={p.cover.src} alt={p.cover.alt} />}

      <h2>What it does</h2>
      <ul>
        {p.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      {p.origin && <p>{p.origin}</p>}

      {p.results.length > 0 && (
        <>
          <h2>Results of the remake</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">Measure</th>
                <th scope="col">Before</th>
                <th scope="col">After</th>
              </tr>
            </thead>
            <tbody>
              {p.results.map((r) => (
                <tr key={r.name}>
                  <th scope="row">{r.name}</th>
                  <td>{r.before}</td>
                  <td>{r.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {p.next.length > 0 && (
        <>
          <h2>Planned, not built yet</h2>
          <ul>
            {p.next.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </>
      )}

      {p.repos.length > 1 && (
        <>
          <h2>All repositories</h2>
          <ul>
            {p.repos.map((r) => (
              <li key={r}>
                <a className="with-icon" href={`${GITHUB}/${r}`}>
                  <Icon name="github" />
                  {r}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}

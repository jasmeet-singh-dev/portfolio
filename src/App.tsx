import { useEffect, useState, useSyncExternalStore } from "react";

import { Icon } from "./components/Icon";
import { ContactLinks } from "./components/ContactLinks";
import { Logo } from "./components/Logo";
import { ThemeSwitch } from "./components/ThemeSwitch";
import { profile } from "./data/profile";
import { projects } from "./data/projects";
import { parseRoute } from "./lib/route";
import { Home } from "./pages/Home";
import { ProjectPage } from "./pages/ProjectPage";

/** The parts of the home page. Each has an icon of the same name. */
const PLACES = ["home", "projects", "about", "contact"] as const;
type Place = (typeof PLACES)[number];

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function Brand() {
  return (
    <a href="#home" className="brand">
      <Logo />
      {profile.name}
    </a>
  );
}

function Menu({ label, current }: { label: string; current?: Place | undefined }) {
  return (
    <nav aria-label={label}>
      {PLACES.map((p) => (
        <a key={p} className="with-icon" href={`#${p}`} aria-current={p === current ? "location" : undefined}>
          <Icon name={p} />
          {p[0]!.toUpperCase() + p.slice(1)}
        </a>
      ))}
    </nav>
  );
}

/** The part of the home page in the middle of the screen. */
function usePlace(home: boolean): Place | undefined {
  const [place, setPlace] = useState<Place>();
  useEffect(() => {
    if (!home) return;
    const middle = new IntersectionObserver(
      (seen) => {
        const now = seen.find((s) => s.isIntersecting);
        if (now) setPlace(now.target.id as Place);
      },
      { rootMargin: "-45% 0px -50%" },
    );
    for (const p of PLACES) middle.observe(document.getElementById(p)!);
    return () => middle.disconnect();
  }, [home]);
  return home ? place : undefined;
}

export function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  const route = parseRoute(hash);
  const project = route.page === "project" ? projects.find((p) => p.slug === route.slug) : undefined;
  const current = usePlace(route.page === "home");

  useEffect(() => {
    document.title = project
      ? `${project.title} · ${profile.name}`
      : `${profile.name} · ${profile.roles.join(" and ")}`;
    // The browser cannot find a place on the home page while another page is still shown.
    const place = PLACES.find((p) => hash === `#${p}`);
    if (place) document.getElementById(place)!.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash, route.page, project]);

  return (
    <>
      <header>
        <Brand />
        <Menu label="Main" current={current} />
        <ThemeSwitch />
      </header>
      <main>
        {route.page === "home" && <Home />}
        {project && <ProjectPage project={project} />}
        {route.page === "project" && !project && (
          <p>
            This project does not exist. <a href="#projects">See all projects</a>
          </p>
        )}
      </main>
      <footer>
        <Brand />
        <Menu label="Footer" />
        <ContactLinks />
      </footer>
    </>
  );
}

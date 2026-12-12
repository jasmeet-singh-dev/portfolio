import { useState } from "react";

import { ContactLinks } from "../components/ContactLinks";
import { Icon, type IconName } from "../components/Icon";
import { ProjectCard } from "../components/ProjectCard";
import { Scene } from "../components/Scene";
import { Skills } from "../components/Skills";
import { Skyline } from "../components/Skyline";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { CATEGORIES, type Category } from "../data/types";

const CATEGORY_ICONS: Record<Category | "All", IconName> = {
  All: "projects",
  "Web development": "website",
  "Machine learning": "model",
  "Data analysis": "data",
  Others: "code",
};

export function Home() {
  const [category, setCategory] = useState<Category | "All">("All");
  const [first, last] = profile.name.split(" ");
  const shown = projects.filter((p) => category === "All" || p.categories.includes(category));

  return (
    <>
      <section className="hero" id="home" aria-label="Introduction">
        <Scene />
        <div>
          <p className="pill">{profile.roles.join(" • ")}</p>
          <h1>
            {first} <span>{last}</span>
          </h1>
          <p className="tagline">{profile.tagline}</p>
          <p className="muted">{profile.intro}</p>
          <p className="links">
            <a className="button primary with-icon" href="#projects">
              Explore my projects
              <Icon name="next" />
            </a>
            {profile.cv && (
              <a className="button with-icon" href={profile.cv} download>
                <Icon name="download" />
                Download CV
              </a>
            )}
          </p>
          <ContactLinks />
        </div>
        <svg className="horizon" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
          <path className="fill" d="M0 70C300 120 380 10 620 78S980 110 1200 10V120H0z" />
          <path d="M0 70C300 120 380 10 620 78S980 110 1200 10" />
        </svg>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <p className="eyebrow">My work</p>
        <h2 id="projects-title">Featured projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              className="with-icon"
              type="button"
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
            >
              <Icon name={CATEGORY_ICONS[c]} />
              {c}
            </button>
          ))}
        </div>
        <ul className="cards">
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </ul>
      </section>

      <section id="skills" aria-labelledby="skills-title">
        <p className="eyebrow">Skills and tools</p>
        <h2 id="skills-title">What these projects are built with</h2>
        <Skills />
      </section>

      <div className="closing">
        <section id="about" className="panel about" aria-labelledby="about-title">
          <Skyline />
          <div>
            <p className="eyebrow">About me</p>
            <h2 id="about-title">A blend of science and software</h2>
            <p>{profile.about}</p>
          </div>
        </section>
        <section id="contact" className="panel" aria-labelledby="contact-title">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let's connect</h2>
          <p>Have a project in mind, or just want to say hi?</p>
          <p className="links">
            {profile.email ? (
              <a className="button primary with-icon" href={`mailto:${profile.email}`}>
                <Icon name="contact" />
                Write to me
              </a>
            ) : (
              <a className="button primary with-icon" href={profile.linkedin ?? profile.github}>
                <Icon name={profile.linkedin ? "linkedin" : "github"} />
                Find me on {profile.linkedin ? "LinkedIn" : "GitHub"}
              </a>
            )}
          </p>
        </section>
      </div>
    </>
  );
}

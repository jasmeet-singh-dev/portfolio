import { existsSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { projects } from "./data/projects";
import { parseRoute } from "./lib/route";

describe("project data", () => {
  it("has unique slugs", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it.each(projects)("$slug is complete and reachable", (p) => {
    expect(parseRoute(`#/projects/${p.slug}`)).toEqual({ page: "project", slug: p.slug });
    expect(p.repos.length).toBeGreaterThan(0);
    if (p.cover) expect(existsSync(`public/${p.cover.src}`)).toBe(true);
    if (p.stage === "remade") expect(p.results.length).toBeGreaterThan(0);
    if (p.stage !== "planned") {
      expect(p.demo).toMatch(/^https:\/\//);
      expect(p.cover).toBeDefined();
    }
    if (p.stage === "planned") expect(p.results).toEqual([]);
  });
});

it.each(["", "#/", "#about", "#projects", "#/projects/", "#/projects/a/b"])("treats %j as the home page", (hash) => {
  expect(parseRoute(hash)).toEqual({ page: "home" });
});

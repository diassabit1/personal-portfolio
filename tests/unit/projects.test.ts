import { describe, it, expect } from "vitest";
import { filterProjects, projects } from "../../data/projects";
import { httpsUrl, profile } from "../../data/profile";
describe("project catalog", () => {
  it("keeps distinct project names and supplied project metadata", () => {
    expect(projects).toHaveLength(11);
    expect(new Set(projects.map((p) => p.name)).size).toBe(11);
    for (const p of projects) {
      expect(p.description.length).toBeGreaterThan(20);
      expect(p.tags.length).toBeGreaterThan(0);
      if (p.repo) expect(new URL(p.repo).hostname).toBe("github.com");
    }
  });
  it("matches complete technology tags", () => {
    expect(filterProjects("Java").some((p) => p.name === "KinoAlem")).toBe(
      false,
    );
    expect(filterProjects("Python").map((p) => p.name)).toEqual([
      "Personal Finance Tracker",
      "String Algorithms Benchmark",
    ]);
    expect(filterProjects("All")).toHaveLength(11);
  });
  it("only publishes explicit secure web contacts", () => {
    for (const v of [
      undefined,
      "",
      "javascript:alert(1)",
      "http://example.com",
      "https://name:pass@example.com",
    ])
      expect(httpsUrl(v)).toBeUndefined();
    expect(httpsUrl(profile.github)).toContain("github.com/diassabit1");
  });
});

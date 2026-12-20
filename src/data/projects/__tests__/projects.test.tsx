import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import LiveRepoLinks from "@/components/shared/LiveRepoLinks";
import ProjectFeatures from "@/components/work/ProjectFeatures";
import { skillList } from "@/data/skilllist";
import { buildProjectSchema } from "@/lib/metadata/schema";
import { projects } from "../projectData";

const getProject = (slug: string) => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Missing project: ${slug}`);
  return project;
};

describe("projects", () => {
  it("only uses technologies from the skill list", () => {
    const known = Object.values(skillList).flat().map(({ name }) => name);
    const used = projects.flatMap(({ technologies }) => technologies.map(({ name }) => name));

    expect(used.filter((name) => !known.includes(name))).toEqual([]);
  });

  it("hides the Repo button when there is no repo link", () => {
    const { livelink, githublink } = getProject("speak2");
    render(<LiveRepoLinks livelink={livelink} repolink={githublink} />);

    expect(screen.getByRole("link", { name: "Live" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Repo" })).not.toBeInTheDocument();
  });

  it("leaves out the Features section when a project lists none", () => {
    const { container } = render(<ProjectFeatures features={getProject("uli").features} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("describes a private project as an application I contribute to", () => {
    const schema = buildProjectSchema(getProject("speak2"));

    expect(schema["@type"]).toBe("WebApplication");
    expect(schema).toHaveProperty("contributor");
    expect(schema).not.toHaveProperty("author");
    expect(schema).not.toHaveProperty("codeRepository");
  });

  it("describes my own public project as source code I wrote", () => {
    const schema = buildProjectSchema(getProject("dev-diary"));

    expect(schema["@type"]).toBe("SoftwareSourceCode");
    expect(schema).toHaveProperty("author");
    expect(schema.codeRepository).toBe("https://github.com/sumitsute/dev-diary");
  });
});

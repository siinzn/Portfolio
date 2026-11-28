import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import Panel, { PanelTitle } from "../components/Panel";
import ProjectsPanel from "../components/ProjectsPanel";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects | Muhammad Sinan",
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <PageShell>
      <Panel header={<PanelTitle title={`All projects (${projects.length})`} />}>
        <ProjectsPanel projects={projects} />
      </Panel>
    </PageShell>
  );
}

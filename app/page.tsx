import PageShell from "./components/PageShell";
import PortfolioPanel from "./components/PortfolioPanel";
import { getBlogsWithContent } from "@/lib/blog";
import { getFeaturedProjects } from "@/lib/projects";

export default async function Home() {
  const blogs = await getBlogsWithContent();
  const projects = getFeaturedProjects();

  return (
    <PageShell>
      <PortfolioPanel blogs={blogs} projects={projects} />
    </PageShell>
  );
}

import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import Panel, { PanelTitle } from "../components/Panel";
import BlogPanel from "./BlogPanel";
import { getBlogsWithContent } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blogs | Muhammad Sinan",
};

export default async function BlogPage() {
  const blogs = await getBlogsWithContent();

  return (
    <PageShell>
      <Panel header={<PanelTitle title="Personal blogs" />}>
        <BlogPanel blogs={blogs} />
      </Panel>
    </PageShell>
  );
}

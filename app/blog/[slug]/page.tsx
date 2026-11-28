import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import Panel, { PanelTitle } from "../../components/Panel";
import BlogPanel from "../BlogPanel";
import { getBlogsWithContent } from "@/lib/blog";

// Direct links to a post (/blog/<slug>) open the same one-screen blog panel
// with that post already selected.
const BlogPost = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const blogs = await getBlogsWithContent();
  if (!blogs.some((blog) => blog.id === slug)) notFound();

  return (
    <PageShell>
      <Panel header={<PanelTitle title="Personal blogs" />}>
        <BlogPanel blogs={blogs} initialId={slug} />
      </Panel>
    </PageShell>
  );
};

export default BlogPost;

"use client";

import { useState } from "react";
import BlogPanel, { type Blog } from "../blog/BlogPanel";
import type { Project } from "@/types";
import Experience from "./Experience";
import Panel from "./Panel";
import ProjectsPanel from "./ProjectsPanel";

type PanelTab = "Projects" | "Experience" | "Blogs";

const tabs: PanelTab[] = ["Projects", "Experience", "Blogs"];

export default function PortfolioPanel({
  blogs,
  projects,
}: {
  blogs: Blog[];
  projects: Project[];
}) {
  const [activeTab, setActiveTab] = useState<PanelTab>("Projects");

  return (
    <Panel
      header={
        <div className="flex gap-5">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`relative pb-1 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                activeTab === tab
                  ? "text-[#91aa91]"
                  : "text-stone-400 hover:text-stone-200"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute -bottom-[17px] left-0 right-0 h-px bg-[#718b73]" />
              )}
            </button>
          ))}
        </div>
      }
    >
      {activeTab === "Projects" && (
        <ProjectsPanel projects={projects} moreHref="/projects" />
      )}
      {activeTab === "Experience" && <Experience />}
      {activeTab === "Blogs" && <BlogPanel blogs={blogs} />}
    </Panel>
  );
}

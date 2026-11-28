import projectsData from "@/projects.json";
import type { Project } from "@/types";

/** All projects from projects.json (shown on /projects). */
export const getProjects = (): Project[] => projectsData as Project[];

/** Projects with `"featured": true` (shown on the home page). */
export const getFeaturedProjects = (): Project[] =>
  getProjects().filter((project) => project.featured);

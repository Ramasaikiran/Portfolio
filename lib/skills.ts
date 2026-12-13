import { Project } from "@/types";

/** Titles of the projects whose tech stack includes the given skill. */
export function projectsUsing(skill: string, projects: Project[]): string[] {
    return projects.filter((project) => project.techStack.includes(skill)).map((project) => project.title);
}

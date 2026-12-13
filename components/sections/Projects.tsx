import Section from "@/components/ui/Section";
import ProjectRow from "@/components/sections/ProjectRow";
import { PROJECTS } from "@/lib/constants";

export default function Projects() {
    return (
        <Section
            id="projects"
            title="Projects"
            intro="Each one is deployed. Open a case study for the problem and the build."
        >
            <ul>
                {PROJECTS.map((project) => (
                    <ProjectRow key={project.id} project={project} />
                ))}
            </ul>
        </Section>
    );
}

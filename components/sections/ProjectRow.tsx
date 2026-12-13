"use client";

import { useId, useState } from "react";
import { ChevronDown, ExternalLink, Github } from "lucide-react";
import { groupTechStack } from "@/lib/tech-categories";
import { cn } from "@/lib/utils";
import { Project } from "@/types";

const linkStyle =
    "inline-flex items-center gap-2 font-display font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-cobalt";

export default function ProjectRow({ project }: { project: Project }) {
    const [open, setOpen] = useState(false);
    const baseId = useId();
    const panelId = `${baseId}-panel`;
    const buttonId = `${baseId}-button`;
    const stack = groupTechStack(project.techStack);

    return (
        <li className="grid gap-x-10 gap-y-4 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-12">
            <div className="md:col-span-4">
                <h3 className="font-display text-3xl font-bold leading-none tracking-tight sm:text-4xl">
                    {project.title}
                </h3>
                {project.liveUrl && (
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2.5 font-display text-[15px] font-semibold underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-cobalt"
                    >
                        <span className="live-dot" aria-hidden="true" />
                        Open live site
                        <ExternalLink size={15} aria-hidden="true" />
                    </a>
                )}
            </div>

            <div className="md:col-span-8">
                <p className="max-w-[60ch]">{project.description}</p>
                {project.highlight && (
                    <p className="mt-4 border-l-4 border-live pl-3 font-display text-lg font-bold tracking-tight">
                        {project.highlight}
                    </p>
                )}
                <p className="mt-3 font-display text-[15px] font-medium text-moss">
                    {project.techStack.join(", ")}
                </p>

                <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpen((value) => !value)}
                    className="mt-5 inline-flex items-center gap-2 font-display font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-cobalt"
                >
                    {open ? "Hide case study" : "Read case study"}
                    <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={cn("transition-transform duration-300", open && "rotate-180")}
                    />
                </button>

                <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    inert={!open}
                    className={cn(
                        "case-panel grid transition-[grid-template-rows] duration-300 ease-out",
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                >
                    <div className="overflow-hidden">
                        <dl className="max-w-[62ch] space-y-6 pt-6">
                            <div>
                                <dt className="font-display font-bold">The problem</dt>
                                <dd className="mt-1">{project.challenge}</dd>
                            </div>
                            <div>
                                <dt className="font-display font-bold">What I built</dt>
                                <dd className="mt-1">{project.solution}</dd>
                            </div>
                            {project.metrics && project.metrics.length > 0 && (
                                <div>
                                    <dt className="font-display font-bold">Results</dt>
                                    <dd className="mt-1">
                                        <ul>
                                            {project.metrics.map((metric) => (
                                                <li key={metric.label}>
                                                    {metric.label}: <strong className="font-semibold">{metric.value}</strong>
                                                </li>
                                            ))}
                                        </ul>
                                    </dd>
                                </div>
                            )}
                            <div>
                                <dt className="font-display font-bold">Stack</dt>
                                <dd className="mt-1">
                                    <ul className="space-y-0.5">
                                        {stack.map((group) => (
                                            <li key={group.category}>
                                                <span className="text-moss">{group.category}:</span> {group.items.join(", ")}
                                            </li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                        </dl>

                        <div className="flex flex-wrap gap-x-6 gap-y-2 pb-2 pt-6">
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                                    <Github size={18} aria-hidden="true" />
                                    View source
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
}

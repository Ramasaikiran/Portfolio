import Section from "@/components/ui/Section";
import { PROJECTS, SKILLS } from "@/lib/constants";
import { projectsUsing } from "@/lib/skills";

export default function Skills() {
    return (
        <Section id="skills" title="Skills" intro="Where a skill shows up in my projects, it is listed under it.">
            <dl>
                {SKILLS.map((group) => (
                    <div
                        key={group.category}
                        className="grid gap-x-10 gap-y-1 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr]"
                    >
                        <dt className="font-display text-[15px] font-medium text-moss sm:pt-1.5">{group.category}</dt>
                        <dd>
                            <ul className="flex flex-wrap gap-x-8 gap-y-3">
                                {group.skills.map((skill) => {
                                    const usedIn = projectsUsing(skill, PROJECTS);
                                    return (
                                        <li key={skill}>
                                            <span className="font-display text-xl font-semibold tracking-tight">{skill}</span>
                                            {usedIn.length > 0 && (
                                                <span className="block font-display text-[13px] text-moss">
                                                    {usedIn.join(", ")}
                                                </span>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}

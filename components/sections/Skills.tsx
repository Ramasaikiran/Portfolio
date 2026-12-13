import Section from "@/components/ui/Section";
import { SKILLS } from "@/lib/constants";

export default function Skills() {
    return (
        <Section id="skills" title="Skills">
            <dl>
                {SKILLS.map((group) => (
                    <div
                        key={group.category}
                        className="grid gap-x-10 gap-y-1 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr]"
                    >
                        <dt className="font-display text-[15px] font-medium text-moss sm:pt-1.5">{group.category}</dt>
                        <dd>
                            <ul className="flex flex-wrap gap-x-6 gap-y-1 font-display text-xl font-semibold tracking-tight">
                                {group.skills.map((skill) => (
                                    <li key={skill}>{skill}</li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}

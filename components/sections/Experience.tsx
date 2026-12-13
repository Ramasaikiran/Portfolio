import Section from "@/components/ui/Section";
import { EDUCATION, EXPERIENCE } from "@/lib/constants";

const rowStyle = "grid gap-x-10 gap-y-1 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr]";

export default function Experience() {
    return (
        <Section id="experience" title="Experience and education">
            <ol>
                {EXPERIENCE.map((job) => (
                    <li key={job.id} className={rowStyle}>
                        <p className="font-display text-[15px] font-medium text-moss sm:pt-2">{job.duration}</p>
                        <div>
                            <h3 className="font-display text-2xl font-bold tracking-tight">
                                {job.role}, {job.company}
                            </h3>
                            <ul className="mt-3 max-w-[62ch] list-disc space-y-2 pl-5 marker:text-moss">
                                {job.bullets.map((bullet) => (
                                    <li key={bullet}>{bullet}</li>
                                ))}
                            </ul>
                        </div>
                    </li>
                ))}
                <li className={rowStyle}>
                    <p className="font-display text-[15px] font-medium text-moss sm:pt-2">{EDUCATION.period}</p>
                    <div>
                        <h3 className="font-display text-2xl font-bold tracking-tight">{EDUCATION.school}</h3>
                        <p className="mt-2">
                            {EDUCATION.degree}. {EDUCATION.detail}.
                        </p>
                    </div>
                </li>
            </ol>
        </Section>
    );
}

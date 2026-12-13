import { ExternalLink } from "lucide-react";
import Section from "@/components/ui/Section";
import { WRITING } from "@/lib/constants";

export default function Writing() {
    return (
        <Section id="writing" title="Writing" intro="I write about AI and what I build.">
            <ul>
                {WRITING.map((item) => (
                    <li
                        key={item.id}
                        className="grid gap-x-10 gap-y-2 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr]"
                    >
                        <p className="font-display text-[15px] font-medium text-moss sm:pt-2">{item.platform}</p>
                        <div>
                            <h3 className="font-display text-2xl font-bold tracking-tight">{item.title}</h3>
                            <p className="mt-2 max-w-[56ch]">{item.description}</p>
                            <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-2 font-display font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-cobalt"
                            >
                                {item.cta}
                                <ExternalLink size={16} aria-hidden="true" />
                            </a>
                        </div>
                    </li>
                ))}
            </ul>
        </Section>
    );
}

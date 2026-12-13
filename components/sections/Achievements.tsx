import Section from "@/components/ui/Section";
import { ACHIEVEMENTS } from "@/lib/constants";

export default function Achievements() {
    return (
        <Section id="achievements" title="Achievements">
            <ul>
                {ACHIEVEMENTS.map((item) => (
                    <li
                        key={item.id}
                        className="grid gap-x-10 gap-y-1 border-t border-line py-6 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr]"
                    >
                        <p className="font-display text-[15px] font-medium text-moss sm:pt-1.5">{item.date}</p>
                        <div>
                            <h3 className="font-display text-xl font-bold tracking-tight">{item.title}</h3>
                            <p className="text-moss">{item.issuer}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </Section>
    );
}

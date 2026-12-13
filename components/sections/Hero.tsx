import Image from "next/image";
import { Download, Github, Linkedin } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";
import { PERSONAL_INFO, PROJECTS, SOCIAL_LINKS } from "@/lib/constants";
import portrait from "@/public/profile.jpg";

const linkStyle =
    "inline-flex items-center gap-2 font-display font-medium underline decoration-line decoration-2 underline-offset-4 hover:decoration-cobalt";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
    const words = PERSONAL_INFO.name.split(" ");
    const lines = [words.slice(0, 2).join(" "), words.slice(2).join(" ")];
    const github = SOCIAL_LINKS.find((link) => link.icon === "github");
    const linkedin = SOCIAL_LINKS.find((link) => link.icon === "linkedin");
    const live = PROJECTS.filter((project) => project.liveUrl);
    const alt = `Portrait of ${PERSONAL_INFO.name}`;

    return (
        <section id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 md:pb-24 md:pt-20">
            {/* Small portrait on phones so a face sits next to the name above the fold. */}
            <div className="rise mb-6 md:hidden" style={delay(0)}>
                <div className="relative h-24 w-24 overflow-hidden rounded-sm border-2 border-pine bg-line">
                    <Image
                        src={portrait}
                        alt={alt}
                        placeholder="blur"
                        sizes="96px"
                        className="object-cover object-top"
                        fill
                    />
                </div>
            </div>

            <h1 className="font-display text-[clamp(3.25rem,10.5vw,7.75rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
                {lines.map((line, index) => (
                    <span key={line} className="rise block" style={delay(index * 110)}>
                        {line}
                    </span>
                ))}
            </h1>

            <div className="mt-10 grid gap-12 md:grid-cols-12 md:items-start">
                <div className="md:col-span-8">
                    <p
                        className="rise max-w-2xl font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl"
                        style={delay(260)}
                    >
                        {PERSONAL_INFO.tagline}
                    </p>
                    <p className="rise mt-5 max-w-[56ch] text-moss" style={delay(340)}>
                        {PERSONAL_INFO.summary}
                    </p>

                    <div className="rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={delay(420)}>
                        <a
                            href={PERSONAL_INFO.resumeUrl}
                            download="Rama_Sai_Kiran_Medam_Resume.pdf"
                            className={buttonStyles("primary")}
                        >
                            <Download size={18} aria-hidden="true" />
                            Download resume
                        </a>
                        <a href={`mailto:${PERSONAL_INFO.email}`} className={buttonStyles("secondary")}>
                            Email me
                        </a>
                        {github && (
                            <a href={github.url} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                                <Github size={18} aria-hidden="true" />
                                GitHub
                            </a>
                        )}
                        {linkedin && (
                            <a href={linkedin.url} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                                <Linkedin size={18} aria-hidden="true" />
                                LinkedIn
                            </a>
                        )}
                    </div>

                    <div
                        className="rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 font-display text-[15px]"
                        style={delay(500)}
                    >
                        <span className="font-medium text-moss">Live now</span>
                        <ul className="flex flex-wrap gap-x-6 gap-y-2">
                            {live.map((project) => (
                                <li key={project.id}>
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2.5 font-semibold underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-cobalt"
                                    >
                                        <span className="live-dot" aria-hidden="true" />
                                        {project.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="rise hidden md:col-span-4 md:block" style={delay(200)}>
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border-2 border-pine bg-line">
                        <Image
                            src={portrait}
                            alt={alt}
                            placeholder="blur"
                            fill
                            sizes="(min-width: 768px) 30vw, 1px"
                            className="object-cover object-top"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

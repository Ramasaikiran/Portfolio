import { ReactNode } from "react";

interface SectionProps {
    id: string;
    title: string;
    intro?: string;
    children: ReactNode;
}

/**
 * Shared section frame: the heading sits in a left rail that stays in view
 * while its content scrolls, so every section reads as one labelled block.
 */
export default function Section({ id, title, intro, children }: SectionProps) {
    const headingId = `${id}-heading`;

    return (
        <section id={id} aria-labelledby={headingId} className="border-t-2 border-pine">
            <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-12 md:gap-12 md:py-24">
                <header className="md:col-span-3">
                    <div className="md:sticky md:top-24">
                        <h2
                            id={headingId}
                            className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
                        >
                            {title}
                        </h2>
                        {intro && <p className="mt-3 max-w-xs text-moss">{intro}</p>}
                    </div>
                </header>
                <div className="md:col-span-9">{children}</div>
            </div>
        </section>
    );
}

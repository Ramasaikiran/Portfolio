import { SOCIAL_LINKS, PERSONAL_INFO } from "@/lib/constants";

export default function Footer() {
    return (
        <footer className="border-t-2 border-pine">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-base sm:px-8 md:flex-row md:items-center md:justify-between">
                <p>
                    © {new Date().getFullYear()} {PERSONAL_INFO.name}
                </p>
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-display font-medium">
                    {SOCIAL_LINKS.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.url}
                                {...(link.url.startsWith("http")
                                    ? { target: "_blank", rel: "noopener noreferrer" }
                                    : {})}
                                className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-cobalt"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="#top" className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-cobalt">
                            Back to top
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    );
}

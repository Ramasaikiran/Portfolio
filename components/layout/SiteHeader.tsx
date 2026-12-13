"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "@/lib/constants";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

export default function SiteHeader() {
    const [active, setActive] = useState("");
    const [open, setOpen] = useState(false);

    // Highlight the section currently crossing the upper third of the viewport.
    useEffect(() => {
        const sections = NAV_LINKS.map((link) => document.getElementById(link.href.slice(1))).filter(
            (el): el is HTMLElement => el !== null
        );
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) setActive(entry.target.id);
                }
            },
            { rootMargin: "-30% 0px -65% 0px" }
        );
        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    const firstAndLast = `${PERSONAL_INFO.name.split(" ")[0]} ${PERSONAL_INFO.name.split(" ").at(-1)}`;

    return (
        <header role="banner" className="sticky top-0 z-50 border-b border-line bg-fog/90 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
                <a href="#top" className="font-display text-lg font-bold tracking-tight">
                    {firstAndLast}
                </a>

                <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
                    {NAV_LINKS.map((link) => {
                        const isActive = active === link.href.slice(1);
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                aria-current={isActive ? "location" : undefined}
                                className={cn(
                                    "font-display text-[15px] font-medium underline-offset-[10px] decoration-2 hover:underline hover:decoration-line",
                                    isActive && "underline decoration-cobalt hover:decoration-cobalt"
                                )}
                            >
                                {link.label}
                            </a>
                        );
                    })}
                    <a
                        href={PERSONAL_INFO.resumeUrl}
                        download="Rama_Sai_Kiran_Medam_Resume.pdf"
                        className="rounded-sm border-2 border-pine px-4 py-1.5 font-display text-[15px] font-semibold transition-colors hover:bg-pine hover:text-fog"
                    >
                        Resume
                    </a>
                    <ThemeToggle />
                </nav>

                <div className="-mr-2 flex items-center lg:hidden">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setOpen((value) => !value)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? "Close menu" : "Open menu"}
                        className="p-2"
                    >
                        {open ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {open && (
                <nav id="mobile-menu" aria-label="Primary" className="border-t border-line bg-fog lg:hidden">
                    <ul className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="block py-3 font-display text-lg font-medium"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a
                                href={PERSONAL_INFO.resumeUrl}
                                download="Rama_Sai_Kiran_Medam_Resume.pdf"
                                className="block py-3 font-display text-lg font-semibold text-cobalt"
                            >
                                Download resume
                            </a>
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    );
}

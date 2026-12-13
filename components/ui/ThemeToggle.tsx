"use client";

import { Moon, Sun } from "lucide-react";

/** Switches between light and dark. Follows the system until the visitor chooses. */
export default function ThemeToggle() {
    const toggle = () => {
        const root = document.documentElement;
        const current =
            root.dataset.theme ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        const next = current === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
            localStorage.setItem("theme", next);
        } catch {
            // Storage can be blocked. The choice still applies for this visit.
        }
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label="Toggle color theme"
            className="theme-toggle rounded-sm p-2 transition-colors hover:bg-pine/10"
        >
            <Sun className="icon-sun" size={20} aria-hidden="true" />
            <Moon className="icon-moon" size={20} aria-hidden="true" />
        </button>
    );
}

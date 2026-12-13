"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard can be blocked. The mailto link above still works.
        }
    };

    return (
        <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-sm border-2 border-pine px-3 py-1.5 font-display text-sm font-semibold transition-colors hover:bg-pine hover:text-fog"
        >
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? "Copied" : "Copy email"}
            <span className="sr-only" aria-live="polite">
                {copied ? "Email copied to clipboard" : ""}
            </span>
        </button>
    );
}

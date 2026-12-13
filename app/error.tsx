"use client";

import Button from "@/components/ui/Button";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
    return (
        <main className="mx-auto flex min-h-screen max-w-6xl flex-col items-start justify-center gap-6 px-5 sm:px-8">
            <h1 className="font-display text-5xl font-extrabold tracking-tight sm:text-7xl">Something broke</h1>
            <p className="max-w-[50ch]">The page failed to load. Try again. If it keeps happening, email me.</p>
            <Button onClick={reset}>Try again</Button>
        </main>
    );
}

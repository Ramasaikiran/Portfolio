import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";

export default function NotFound() {
    return (
        <main className="mx-auto flex min-h-screen max-w-6xl flex-col items-start justify-center gap-6 px-5 sm:px-8">
            <h1 className="font-display text-6xl font-extrabold tracking-tight sm:text-8xl">Page not found</h1>
            <p className="max-w-[50ch]">That link does not lead anywhere. The portfolio is one page.</p>
            <Link href="/" className={buttonStyles("primary")}>
                Back to the portfolio
            </Link>
        </main>
    );
}

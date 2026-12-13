import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/newsreader";
import "./globals.css";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/constants";
import { SITE_URL } from "@/lib/site";

const pageTitle = `${PERSONAL_INFO.name} | ${PERSONAL_INFO.title}`;

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: pageTitle,
    description: PERSONAL_INFO.bio,
    keywords: [
        "Full-Stack Developer",
        "Software Engineer",
        "AI Engineer",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Spring Boot",
        "Java",
    ],
    authors: [{ name: PERSONAL_INFO.name, url: SITE_URL }],
    creator: PERSONAL_INFO.name,
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: SITE_URL,
        siteName: `${PERSONAL_INFO.name} Portfolio`,
        title: pageTitle,
        description: PERSONAL_INFO.bio,
    },
    twitter: {
        card: "summary_large_image",
        title: pageTitle,
        description: PERSONAL_INFO.bio,
    },
    robots: { index: true, follow: true },
};

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#e6ece8" },
        { media: "(prefers-color-scheme: dark)", color: "#0d1914" },
    ],
};

// Applies a saved theme before first paint so there is no flash. Without a saved choice, CSS follows the system.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL_INFO.name,
    jobTitle: PERSONAL_INFO.title,
    url: SITE_URL,
    email: PERSONAL_INFO.email,
    address: { "@type": "PostalAddress", addressLocality: PERSONAL_INFO.location },
    sameAs: SOCIAL_LINKS.filter((link) => link.url.startsWith("http")).map((link) => link.url),
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body>
                <a href="#main-content" className="skip-to-content">
                    Skip to content
                </a>
                {children}
                <Analytics />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
                    }}
                />
            </body>
        </html>
    );
}

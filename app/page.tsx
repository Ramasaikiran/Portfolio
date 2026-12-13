import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Achievements from "@/components/sections/Achievements";
import Writing from "@/components/sections/Writing";
import Contact from "@/components/sections/Contact";

export default function Home() {
    return (
        <>
            <SiteHeader />
            <main id="main-content">
                <Hero />
                <Projects />
                <Experience />
                <Skills />
                <Achievements />
                <Writing />
                <Contact />
            </main>
            <Footer />
        </>
    );
}

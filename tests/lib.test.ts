import { describe, expect, it } from "vitest";
import { contactFormSchema } from "@/lib/validations";
import { escapeHtml } from "@/lib/html";
import { isRateLimited } from "@/lib/rate-limit";
import { groupTechStack } from "@/lib/tech-categories";
import { projectsUsing } from "@/lib/skills";
import { PROJECTS } from "@/lib/constants";

describe("contactFormSchema", () => {
    it("accepts name and email, message optional", () => {
        expect(contactFormSchema.safeParse({ name: "Asha", email: "asha@example.com" }).success).toBe(true);
        expect(
            contactFormSchema.safeParse({ name: "Asha", email: "asha@example.com", message: "Hello" }).success
        ).toBe(true);
    });

    it("rejects a bad email, a short name and a long message", () => {
        expect(contactFormSchema.safeParse({ name: "Asha", email: "nope" }).success).toBe(false);
        expect(contactFormSchema.safeParse({ name: "A", email: "asha@example.com" }).success).toBe(false);
        expect(
            contactFormSchema.safeParse({ name: "Asha", email: "asha@example.com", message: "x".repeat(2001) }).success
        ).toBe(false);
    });
});

describe("escapeHtml", () => {
    it("escapes markup characters", () => {
        expect(escapeHtml(`<script>alert("x")</script> & 'y'`)).toBe(
            "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;y&#39;"
        );
    });
});

describe("isRateLimited", () => {
    it("blocks after the limit and tracks keys separately", () => {
        const now = 1_000_000;
        for (let i = 0; i < 3; i++) expect(isRateLimited("a", 3, 1000, now)).toBe(false);
        expect(isRateLimited("a", 3, 1000, now)).toBe(true);
        expect(isRateLimited("b", 3, 1000, now)).toBe(false);
    });

    it("allows requests again after the window passes", () => {
        const now = 2_000_000;
        expect(isRateLimited("c", 1, 1000, now)).toBe(false);
        expect(isRateLimited("c", 1, 1000, now + 500)).toBe(true);
        expect(isRateLimited("c", 1, 1000, now + 1500)).toBe(false);
    });
});

describe("groupTechStack", () => {
    it("groups by category in a fixed order", () => {
        expect(groupTechStack(["Supabase", "React", "Node.js"])).toEqual([
            { category: "Frontend", items: ["React"] },
            { category: "Backend", items: ["Node.js"] },
            { category: "Database", items: ["Supabase"] },
        ]);
    });
});

describe("projectsUsing", () => {
    it("lists the projects that use a skill", () => {
        expect(projectsUsing("Razorpay", PROJECTS)).toEqual(["ApplyMate"]);
        expect(projectsUsing("Java", PROJECTS)).toEqual([]);
    });
});

describe("content", () => {
    it("shows the ApplyMate user count", () => {
        expect(PROJECTS.find((project) => project.id === "applymate")?.highlight).toBe("100+ active users");
    });
});

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import Section from "@/components/ui/Section";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import CopyEmail from "@/components/ui/CopyEmail";
import Button from "@/components/ui/Button";
import { contactFormSchema, ContactFormData } from "@/lib/validations";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/constants";

type FormStatus = "idle" | "submitting" | "success" | "error" | "rate-limited";

const linkStyle =
    "font-display font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-cobalt";

export default function Contact() {
    const [status, setStatus] = useState<FormStatus>("idle");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>({ resolver: zodResolver(contactFormSchema) });

    const onSubmit = async (data: ContactFormData) => {
        setStatus("submitting");
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (response.status === 429) {
                setStatus("rate-limited");
                return;
            }
            if (!response.ok) throw new Error(`Request failed: ${response.status}`);
            setStatus("success");
            reset();
        } catch {
            setStatus("error");
        }
    };

    return (
        <Section id="contact" title="Contact">
            <div className="grid gap-12 lg:grid-cols-2">
                <div>
                    <p className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                        Open to full-time software engineering roles.
                    </p>
                    <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
                        <a
                            href={`mailto:${PERSONAL_INFO.email}`}
                            className="break-all font-display text-xl font-semibold text-cobalt underline underline-offset-4 decoration-2"
                        >
                            {PERSONAL_INFO.email}
                        </a>
                        <CopyEmail email={PERSONAL_INFO.email} />
                    </p>
                    <p className="mt-2 text-moss">{PERSONAL_INFO.location}. Open to remote and relocation.</p>
                    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                        {SOCIAL_LINKS.filter((link) => link.icon !== "mail").map((link) => (
                            <li key={link.name}>
                                <a href={link.url} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                    <Input
                        label="Name"
                        autoComplete="name"
                        error={errors.name?.message}
                        {...register("name")}
                    />
                    <Input
                        label="Email"
                        type="email"
                        autoComplete="email"
                        error={errors.email?.message}
                        {...register("email")}
                    />

                    <Textarea
                        label="Message (optional)"
                        placeholder="Role, company, or what you would like to talk about"
                        error={errors.message?.message}
                        {...register("message")}
                    />

                    {/* Honeypot: hidden from people, tempting to bots. */}
                    <div className="absolute -left-[9999px]" aria-hidden="true">
                        <label htmlFor="website">Website</label>
                        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
                    </div>

                    <Button type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
                        <Send size={18} aria-hidden="true" />
                        {status === "submitting" ? "Sending" : "Send message"}
                    </Button>

                    <div aria-live="polite" className="min-h-6">
                        {status === "success" && <p className="font-display font-medium">Sent. I will reply by email.</p>}
                        {status === "rate-limited" && (
                            <p className="font-display font-medium text-danger">
                                Too many messages from this connection. Try again in an hour or email me directly.
                            </p>
                        )}
                        {status === "error" && (
                            <p className="font-display font-medium text-danger">
                                Could not send. Email{" "}
                                <a href={`mailto:${PERSONAL_INFO.email}`} className="underline underline-offset-4">
                                    {PERSONAL_INFO.email}
                                </a>{" "}
                                instead.
                            </p>
                        )}
                    </div>
                </form>
            </div>
        </Section>
    );
}

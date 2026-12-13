import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";

const base =
    "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 font-display text-base font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
    primary: "bg-pine text-fog hover:bg-moss",
    secondary: "border-2 border-pine text-pine hover:bg-pine hover:text-fog",
};

/** Class string so anchors can look like buttons without nesting interactive elements. */
export function buttonStyles(variant: Variant = "primary", className?: string) {
    return cn(base, variants[variant], className);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
}

export default function Button({
    variant = "primary",
    className,
    type = "button",
    ...props
}: ButtonProps) {
    return <button type={type} className={buttonStyles(variant, className)} {...props} />;
}

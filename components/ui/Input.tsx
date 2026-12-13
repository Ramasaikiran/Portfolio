import { InputHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, error, label, id, ...props }, ref) => {
        const autoId = useId();
        const inputId = id ?? autoId;
        const errorId = `${inputId}-error`;

        return (
            <div className="w-full">
                <label htmlFor={inputId} className="mb-1.5 block font-display text-sm font-medium">
                    {label}
                </label>
                <input
                    id={inputId}
                    ref={ref}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                    className={cn(
                        "w-full rounded-sm border-2 border-pine bg-transparent px-4 py-3 text-pine placeholder:text-moss/70",
                        "transition-colors duration-150 focus:bg-white/50",
                        error && "border-red-700",
                        className
                    )}
                    {...props}
                />
                {error && (
                    <p id={errorId} className="mt-1.5 font-display text-sm text-red-800" role="alert">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = "Input";

export default Input;

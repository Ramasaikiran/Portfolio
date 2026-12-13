import { TextareaHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, error, label, id, ...props }, ref) => {
        const autoId = useId();
        const fieldId = id ?? autoId;
        const errorId = `${fieldId}-error`;

        return (
            <div className="w-full">
                <label htmlFor={fieldId} className="mb-1.5 block font-display text-sm font-medium">
                    {label}
                </label>
                <textarea
                    id={fieldId}
                    ref={ref}
                    rows={4}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                    className={cn(
                        "w-full resize-y rounded-sm border-2 border-pine bg-transparent px-4 py-3 text-pine placeholder:text-moss/70",
                        "transition-colors duration-150 focus:bg-pine/5",
                        error && "border-danger",
                        className
                    )}
                    {...props}
                />
                {error && (
                    <p id={errorId} className="mt-1.5 font-display text-sm text-danger" role="alert">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Textarea.displayName = "Textarea";

export default Textarea;

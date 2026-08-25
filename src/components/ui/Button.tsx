import React from "react";
import { twMerge } from "tailwind-merge";
import { ArrowRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "goldOutline" | "outline";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", withArrow = true, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-sans font-semibold uppercase tracking-widest transition-all duration-300 border rounded-sm group overflow-hidden relative";
    
    const variants = {
      primary: "bg-gold text-espresso border-gold hover:bg-gold-bright hover:text-espresso hover:border-gold-bright",
      secondary: "bg-transparent text-espresso border-espresso hover:bg-espresso hover:text-ivory",
      goldOutline: "bg-transparent text-gold border-gold hover:bg-gold hover:text-espresso",
      outline: "bg-transparent text-espresso border-espresso/20 hover:border-gold hover:text-gold",
    };

    const sizes = {
      sm: "px-4 py-2 text-xs",
      md: "px-6 py-3 min-h-[44px] text-sm",
      lg: "px-8 py-4 text-sm",
    };

    return (
      <button
        ref={ref}
        className={twMerge(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <span className="relative z-10 flex items-center">
          {children}
          {withArrow && (
            <ArrowRight 
              size={16} 
              className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
            />
          )}
        </span>
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };

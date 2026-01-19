import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import { cn } from "../../lib/utils"

// ShadCN variants for internal use (Calendar, etc.)
const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground hover:bg-primary/90",
                destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
                secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: "text-primary underline-offset-4 hover:underline",
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-11 rounded-md px-8",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

const Button = React.forwardRef(({ className, variant = 'primary', size, asChild = false, ...props }, ref) => {
    // Custom "Old" Design Styles
    const baseStyles = "relative inline-flex items-center justify-center px-6 py-3 font-bold uppercase tracking-wider transition-all duration-200 clip-corner select-none active:scale-95 text-sm";

    const customVariants = {
        primary: "bg-accent text-black hover:bg-accent/80 hover:shadow-[0_0_20px_rgba(255,107,0,0.4)] border border-transparent",
        secondary: "bg-transparent border border-accent text-accent hover:bg-accent hover:text-white",
        outline: "bg-transparent border border-primary/20 text-primary hover:bg-accent hover:border-accent hover:text-white",
        ghost: "bg-transparent text-primary hover:bg-white/5"
    };

    // If using a custom variant, return the custom design
    if (customVariants[variant]) {
        const Comp = asChild ? Slot : "button"
        return (
            <Comp
                className={cn(baseStyles, customVariants[variant], className)}
                ref={ref}
                {...props}
            />
        )
    }

    // Fallback to ShadCN implementation for other variants (like 'default', 'destructive')
    const Comp = asChild ? Slot : "button"
    return (
        <Comp
            className={cn(buttonVariants({ variant, size, className }))}
            ref={ref}
            {...props} />
    )
})
Button.displayName = "Button"

export { Button, buttonVariants }
export default Button

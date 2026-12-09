import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-700 focus-visible:ring-offset-2 dark:focus-visible:ring-sangue-claro disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-gray-900 text-white hover:bg-gray-700 dark:bg-sangue dakr:hover:bg-sangue-claro",
        outline: "border border-gray-300 bg-transparent hover:bg-gray-200 dark:border-sangue dark:text-neutral-200 dark:hover:bg-sangue/30",  
        ghost: "hover:bg-gray-200 dark:hover:bg-sangue/30",
      },
      size: { default: "h-9 px-4", sm: "h-8 px-3 text-xs" },
    },
  defaultVariants: { variant: "default", size: "default", },
  }
);

export function Button({ className, variant, size, ...props }) {
  return <button className={cn(buttonVariants({ variant, size, className }))} {...props} />;
};
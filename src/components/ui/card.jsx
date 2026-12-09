import { cn } from "@/lib/utils";

export function Card({ className, ...props }) {
  return (
    <div
      className={cn("rounded-xl border border-gray-300 bg-gray-50 shadow-sm dark:border-sangue/60 dark:bg-neutral-950", className)}
      {...props}
    />
  );
}
export function CardContent({ className, ...props }) {
  return <div className={cn("p-4", className)} {...props} />;
}
export function CardFooter({ className, ...props }) {
  return <div className={cn("flex flex-wrap items-center gap-2 p-4 pt-0", className)} {...props} />;
}

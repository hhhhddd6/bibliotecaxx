import { cn } from "@/lib/utils";

export function Input({ className, type =  "text", ...props }) {  
  return (
    <input
      type={type}
      className={cn(
        "h-9 w-full rounded-md border border-gray-300 bg-gray-100 px-3 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-700 dark:border-transparent dark:bg-neutral-800 dark:placeholder:text-neutral-500 dark:focus:ring-sangue-claro",
        className
      )}
      {...props} 
    /> 
  );  
}
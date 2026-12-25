import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50",
  { variants: { variant: {
      default: "bg-primary text-white shadow-sm hover:bg-navy",
      outline: "border border-line bg-white text-navy hover:bg-soft",
      link: "px-0 text-primary underline-offset-4 hover:underline",
  } }, defaultVariants: { variant: "default" } }
);

export function Button({ className, variant, ...props }) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}

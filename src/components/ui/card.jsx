import * as React from "react";
import { cn } from "@/lib/utils";

const make = (name, base, Tag = "div") => {
  const C = React.forwardRef(({ className, ...props }, ref) => <Tag ref={ref} className={cn(base, className)} {...props} />);
  C.displayName = name;
  return C;
};

export const Card = make("Card", "rounded-lg border bg-card text-foreground");
export const CardHeader = make("CardHeader", "flex flex-col gap-1 p-5 pb-2");
export const CardTitle = make("CardTitle", "font-serif text-lg font-semibold leading-snug", "h3");
export const CardDescription = make("CardDescription", "text-sm text-muted-foreground", "p");
export const CardContent = make("CardContent", "p-5 pt-2");
export const CardFooter = make("CardFooter", "flex items-center gap-2 p-5 pt-0");

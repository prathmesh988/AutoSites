import * as React from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function PageContainer({ children, className, ...props }: PageContainerProps) {
  return (
    <div
      className={cn(
        "relative min-h-svh w-full overflow-hidden bg-background text-foreground transition-colors duration-300",
        "flex flex-col items-center px-4 py-12 md:py-24",
        className
      )}
      {...props}
    >
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] dark:bg-[radial-gradient(#ffffff0a_1px,transparent_1px)]" />

      {/* Decorative gradient glowing orb */}
      <div className="absolute top-0 left-1/2 -z-10 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-primary/10 via-primary/5 to-transparent blur-[120px] dark:from-primary/20 dark:via-primary/5" />

      <div className="flex w-full max-w-5xl flex-col items-center gap-12 md:gap-16">
        {children}
      </div>
    </div>
  );
}

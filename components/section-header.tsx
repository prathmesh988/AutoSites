import * as React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle: string;
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center gap-2 max-w-2xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

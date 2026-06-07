import * as React from "react";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <div className="flex flex-col items-center text-center gap-6 max-w-3xl animate-in fade-in slide-in-from-top-4 duration-1000">
      <Badge 
        variant="secondary" 
        className="px-3 py-1 text-xs font-medium tracking-wide bg-primary/5 text-primary border-primary/20 dark:bg-primary/10 dark:text-primary dark:border-primary/30"
      >
        Transform Engine v1.0
      </Badge>
      
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground leading-none">
          Transform Any Website <br className="hidden md:block" />
          Into a Modern Design
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Paste a website URL, choose a design template, and instantly generate a redesigned version powered by AI.
        </p>
      </div>
    </div>
  );
}

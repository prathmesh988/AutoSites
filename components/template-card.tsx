import * as React from "react";
import { Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Template {
  id: string;
  name: string;
  repoName: string;
  imageUrl: string;
  description: string;
  repoUrl: string;
}

interface TemplateCardProps {
  template: Template;
  isSelected: boolean;
  onSelect: () => void;
}

export function TemplateCard({ template, isSelected, onSelect }: TemplateCardProps) {
  return (
    <Card
      onClick={onSelect}
      className={cn(
        "group relative overflow-hidden rounded-[16px] border cursor-pointer transition-all duration-500",
        "bg-card text-card-foreground border-border hover:shadow-md hover:-translate-y-1",
        isSelected
          ? "border-primary shadow-lg ring-2 ring-primary/20 scale-[1.01] bg-primary/[0.01] dark:bg-primary/[0.02]"
          : "hover:border-primary/40"
      )}
    >
      {/* Image Preview Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-muted border-b border-border/80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={template.imageUrl}
          alt={`${template.name} preview`}
          className={cn(
            "size-full object-cover object-top transition-transform duration-700",
            "group-hover:scale-105"
          )}
          loading="lazy"
        />

        {/* Selected Checkmark Overlay */}
        {isSelected && (
          <div className="absolute top-3 right-3 z-10 size-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-md animate-in zoom-in duration-300">
            <Check className="size-4 stroke-[3]" />
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <CardHeader className="p-5 flex flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">
            {template.name}
          </CardTitle>
          <CardDescription className="text-xs font-mono text-muted-foreground">
            {template.repoName}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="px-5 pb-5 pt-0">
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {template.description}
        </p>
      </CardContent>
    </Card>
  );
}

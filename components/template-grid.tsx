import * as React from "react";
import { SectionHeader } from "./section-header";
import { TemplateCard } from "./template-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

interface Template {
  id: string;
  name: string;
  repoName: string;
  imageUrl: string;
  description: string;
  repoUrl: string;
}

interface TemplateGridProps {
  selectedTemplateId: string | null;
  onSelectTemplate: (templateId: string) => void;
}

export function TemplateGrid({ selectedTemplateId, onSelectTemplate }: TemplateGridProps) {
  const [templates, setTemplates] = React.useState<Template[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function loadTemplates() {
      try {
        setIsLoading(true);
        const res = await fetch("/api/templates");
        if (!res.ok) {
          throw new Error("Failed to load design templates");
        }
        const data = await res.json();
        setTemplates(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadTemplates();
  }, []);

  return (
    <div className="w-full flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
      <SectionHeader
        title="Choose Your Design Template"
        subtitle="Select the design style you want the website to be transformed into."
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="overflow-hidden rounded-[16px] border border-border/80">
              <Skeleton className="aspect-video w-full" />
              <div className="p-5 flex flex-col gap-3">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-10 w-full mt-2" />
              </div>
            </Card>
          ))}
        </div>
      ) : error ? (
        <div className="text-center p-8 border border-destructive/20 rounded-xl bg-destructive/5 text-destructive max-w-md mx-auto w-full">
          <p className="font-semibold">Error Loading Templates</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      ) : templates.length === 0 ? (
        <div className="text-center p-12 border border-dashed rounded-xl max-w-md mx-auto w-full">
          <p className="font-semibold text-muted-foreground">No Templates Available</p>
          <p className="text-sm text-muted-foreground/80 mt-1">Please check back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              isSelected={selectedTemplateId === template.id}
              onSelect={() => onSelectTemplate(template.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Laptop, Sparkles, RefreshCw } from "lucide-react";
import { PageContainer } from "@/components/page-container";
import { HeroSection } from "@/components/hero-section";
import { WebsiteUrlInput } from "@/components/website-url-input";
import { TemplateGrid } from "@/components/template-grid";
import { LoadingState } from "@/components/loading-state";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Page() {
  const { setTheme, theme } = useTheme();
  const [url, setUrl] = React.useState("");
  const [selectedTemplateId, setSelectedTemplateId] = React.useState<string | null>(null);
  const [isTransforming, setIsTransforming] = React.useState(false);
  const [selectedTemplateName, setSelectedTemplateName] = React.useState("");

  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplateId(templateId);
    // Determine friendly name
    const friendlyName = templateId
      .replace(/^template-/, "")
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
    setSelectedTemplateName(friendlyName);
  };

  const handleStartTransform = () => {
    if (url && selectedTemplateId) {
      setIsTransforming(true);
    }
  };

  return (
    <PageContainer>
      {/* Top right floating navigation / actions */}
      <div className="absolute top-6 right-6 flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full border border-border/50 bg-background/50 hover:bg-accent cursor-pointer"
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-[12px]">
            <DropdownMenuItem onClick={() => setTheme("light")} className="cursor-pointer gap-2">
              <Sun className="size-4" />
              <span>Light</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")} className="cursor-pointer gap-2">
              <Moon className="size-4" />
              <span>Dark</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")} className="cursor-pointer gap-2">
              <Laptop className="size-4" />
              <span>System</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Hero Section */}
      <HeroSection />

      {/* Transform Input Composer (ChatGPT Style URL entry) */}
      <div className="w-full flex flex-col items-center gap-4">
        <WebsiteUrlInput
          url={url}
          onChange={setUrl}
          onSubmit={handleStartTransform}
          isDisabled={!url || !selectedTemplateId}
          isLoading={isTransforming}
        />
        
        {/* Selected Template Badge Info */}
        {selectedTemplateId && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-primary/[0.03] dark:bg-primary/[0.06] border border-primary/10 px-4 py-1.5 rounded-full animate-in fade-in zoom-in duration-300">
            <Sparkles className="size-4 text-primary shrink-0 animate-pulse" />
            <span>
              Target Design Style: <strong className="text-foreground">{selectedTemplateName}</strong>
            </span>
          </div>
        )}
      </div>

      {/* Templates Gallery Section */}
      <TemplateGrid
        selectedTemplateId={selectedTemplateId}
        onSelectTemplate={handleSelectTemplate}
      />

      {/* Transformation Progress Dialog */}
      <LoadingState
        isOpen={isTransforming}
        onClose={() => setIsTransforming(false)}
        targetUrl={url}
        templateName={selectedTemplateName}
      />
    </PageContainer>
  );
}

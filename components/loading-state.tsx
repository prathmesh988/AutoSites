"use client";

import * as React from "react";
import { CheckCircle2, Terminal, Loader2, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

interface LoadingStateProps {
  isOpen: boolean;
  onClose: () => void;
  targetUrl: string;
  templateName: string;
}

const STEPS = [
  { message: "Establishing connection to target website...", duration: 800 },
  { message: "Downloading HTML DOM tree and styling structures...", duration: 1200 },
  { message: "Extracting asset links, fonts, and images...", duration: 1000 },
  { message: "Running layout analysis engine...", duration: 1400 },
  { message: "Mapping source components to target template design system...", duration: 1600 },
  { message: "Generating updated responsive CSS utility tokens (Tailwind v4)...", duration: 1200 },
  { message: "Re-rendering layout structure using next-gen React components...", duration: 1500 },
  { message: "Optimizing media resources & compiling bundle...", duration: 1000 },
  { message: "Platform deployment validation successfully passed.", duration: 800 }
];

export function LoadingState({ isOpen, onClose, targetUrl, templateName }: LoadingStateProps) {
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0);
  const [logs, setLogs] = React.useState<string[]>([]);
  const [progress, setProgress] = React.useState(0);
  const [isCompleted, setIsCompleted] = React.useState(false);
  const logsEndRef = React.useRef<HTMLDivElement>(null);

  // Initialize and run logs simulation
  React.useEffect(() => {
    if (!isOpen) {
      setCurrentStepIndex(0);
      setLogs([]);
      setProgress(0);
      setIsCompleted(false);
      return;
    }

    let isMounted = true;
    let stepIndex = 0;
    
    // Add initial log
    const timestamp = new Date().toLocaleTimeString();
    setLogs([`[${timestamp}] [INFO] Starting transformation: ${targetUrl} -> ${templateName}`]);

    async function runSimulation() {
      while (stepIndex < STEPS.length && isMounted) {
        const step = STEPS[stepIndex];
        
        // Wait duration of current step
        await new Promise((resolve) => setTimeout(resolve, step.duration));
        if (!isMounted) return;

        const time = new Date().toLocaleTimeString();
        setLogs((prev) => [
          ...prev, 
          `[${time}] [SUCCESS] ${step.message}`
        ]);
        
        stepIndex++;
        setCurrentStepIndex(stepIndex);
        setProgress(Math.floor((stepIndex / STEPS.length) * 100));
      }

      if (isMounted) {
        const time = new Date().toLocaleTimeString();
        setLogs((prev) => [
          ...prev, 
          `[${time}] [COMPLETE] Transformation complete. Site is ready!`
        ]);
        setProgress(100);
        setIsCompleted(true);
      }
    }

    runSimulation();

    return () => {
      isMounted = false;
    };
  }, [isOpen, targetUrl, templateName]);

  // Autoscroll logs to bottom
  React.useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open && isCompleted) onClose(); }}>
      <DialogContent className="max-w-xl p-6 rounded-[20px] bg-background border-border/80 shadow-2xl overflow-hidden">
        <DialogHeader className="gap-1.5 text-left">
          <DialogTitle className="text-xl font-bold tracking-tight flex items-center gap-2">
            {isCompleted ? (
              <span className="text-emerald-500 flex items-center gap-2">
                <CheckCircle2 className="size-5 shrink-0" />
                Transformation Complete
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Loader2 className="size-5 animate-spin text-primary shrink-0" />
                Transforming Website
              </span>
            )}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
            {isCompleted 
              ? `Your website has been successfully transformed into the ${templateName} style.`
              : `Applying AI transformation system to ${targetUrl} using ${templateName} template.`
            }
          </DialogDescription>
        </DialogHeader>

        {/* Custom Progress Bar */}
        <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden my-3">
          <div 
            className="bg-primary h-full rounded-full transition-all duration-300 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Console Log Area */}
        <div className="flex flex-col gap-2 rounded-lg bg-zinc-950 p-4 border border-zinc-800 text-zinc-300 font-mono text-xs shadow-inner">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-1 text-zinc-500">
            <div className="flex items-center gap-1.5">
              <Terminal className="size-3.5" />
              <span>TRANSFORMER LOGS</span>
            </div>
            <span>{progress}%</span>
          </div>

          <ScrollArea className="h-48 pr-3">
            <div className="flex flex-col gap-1">
              {logs.map((log, index) => {
                let colorClass = "text-zinc-400";
                if (log.includes("[SUCCESS]")) colorClass = "text-emerald-400";
                if (log.includes("[COMPLETE]")) colorClass = "text-cyan-400 font-semibold";
                if (log.includes("[INFO]")) colorClass = "text-zinc-500";
                
                return (
                  <div key={index} className={colorClass}>
                    {log}
                  </div>
                );
              })}
              <div ref={logsEndRef} />
            </div>
          </ScrollArea>
        </div>

        {/* Post-Completion Demo View */}
        {isCompleted && (
          <div className="mt-4 p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-center flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
              Transform successfully applied to: <span className="font-mono underline">{targetUrl}</span>
            </p>
            <div className="flex items-center justify-center gap-3">
              <Button 
                onClick={onClose} 
                variant="outline"
                className="rounded-full px-5 hover:bg-emerald-500/10 cursor-pointer"
              >
                Close Preview
              </Button>
              <Button 
                asChild
                className="rounded-full px-5 bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
              >
                <a href={targetUrl} target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center gap-1.5">
                    View Demo Live
                    <ExternalLink className="size-3.5" />
                  </span>
                </a>
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

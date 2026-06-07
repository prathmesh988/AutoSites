import * as React from "react";
import { ArrowUp, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface GenerateButtonProps {
  isDisabled: boolean;
  isLoading: boolean;
  onClick: () => void;
}

export function GenerateButton({ isDisabled, isLoading, onClick }: GenerateButtonProps) {
  return (
    <Button
      type="submit"
      size="icon"
      onClick={onClick}
      disabled={isDisabled || isLoading}
      className={cn(
        "rounded-full transition-all duration-300 size-10 flex items-center justify-center cursor-pointer shrink-0",
        "bg-primary hover:bg-primary/95 text-primary-foreground focus:ring-2 focus:ring-ring focus:ring-offset-2",
        "disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed disabled:shadow-none",
        "shadow-sm active:scale-95"
      )}
      aria-label="Transform website"
    >
      {isLoading ? (
        <Loader2 className="animate-spin text-inherit" />
      ) : (
        <ArrowUp className="text-inherit" />
      )}
    </Button>
  );
}

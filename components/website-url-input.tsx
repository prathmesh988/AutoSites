import * as React from "react";
import { Globe, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { GenerateButton } from "./generate-button";
import { cn } from "@/lib/utils";

interface WebsiteUrlInputProps {
  url: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isDisabled: boolean;
  isLoading: boolean;
}

export function WebsiteUrlInput({
  url,
  onChange,
  onSubmit,
  isDisabled,
  isLoading
}: WebsiteUrlInputProps) {
  const [isValid, setIsValid] = React.useState(true);
  const [isFocused, setIsFocused] = React.useState(false);

  const validateUrl = (value: string) => {
    if (!value) {
      setIsValid(true);
      return;
    }
    // Simple robust URL validation regex
    const urlPattern = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/;
    setIsValid(urlPattern.test(value));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onChange(value);
    validateUrl(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url && isValid && !isDisabled && !isLoading) {
      onSubmit();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-100"
    >
      <div
        className={cn(
          "relative flex items-center gap-3 px-4 py-2.5 rounded-[24px] border transition-all duration-300",
          "bg-background/60 backdrop-blur-xl border-border shadow-lg shadow-black/5 dark:bg-card/40 dark:shadow-none",
          isFocused && "border-primary ring-2 ring-primary/10 shadow-xl",
          !isValid && url && "border-destructive/50 ring-destructive/10"
        )}
      >
        <Globe
          className={cn(
            "size-5 text-muted-foreground transition-colors shrink-0",
            isFocused && "text-primary",
            !isValid && url && "text-destructive"
          )}
        />

        <Input
          type="text"
          value={url}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="https://example.com"
          disabled={isLoading}
          className="border-none focus-visible:border-none focus-visible:ring-0 focus:outline-none focus:ring-0 py-2 text-base md:text-lg w-full bg-transparent placeholder:text-muted-foreground/60 focus-visible:border-b-transparent"
        />

        <GenerateButton
          isDisabled={isDisabled || !isValid || !url}
          isLoading={isLoading}
          onClick={() => {}}
        />
      </div>

      {/* Error Feedback */}
      {!isValid && url && (
        <div className="flex items-center gap-1.5 px-4 text-xs text-destructive animate-in fade-in duration-200">
          <AlertCircle className="size-3.5" />
          <span>Please enter a valid website URL (e.g., https://example.com)</span>
        </div>
      )}
    </form>
  );
}

import * as React from "react";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { Button } from "../ui/button";

function Textarea({
  className,
  showIcon = false,
  showButton = false,
  onButtonClick,
  ...props
}) {
  return (
    <div className="relative w-full">
      <textarea
        data-slot="textarea"
        className={cn(
          "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-12 w-full rounded-md border bg-transparent",
          showIcon ? "px-10 py-2" : "px-3 py-2", // more padding only if icon
          "text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        {...props}
      />

      {showIcon && (
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5 pointer-events-none" />
      )}

      {showButton && (
        <Button onClick={onButtonClick} className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded">
          Add
        </Button>
      )}
    </div>
  );
}

export { Textarea };

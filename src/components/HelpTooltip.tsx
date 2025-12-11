import { useState } from "react";
import { HelpCircle, X } from "lucide-react";

interface HelpTooltipProps {
  content: string;
}

export function HelpTooltip({ content }: HelpTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-muted text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors ml-1"
        aria-label="More info"
      >
        <HelpCircle size={12} />
      </button>
      
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Tooltip */}
          <div className="absolute z-50 left-0 top-full mt-2 w-64 p-3 bg-background border border-border rounded-lg shadow-lg">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X size={14} />
            </button>
            <p className="text-sm text-foreground pr-4">{content}</p>
          </div>
        </>
      )}
    </div>
  );
}

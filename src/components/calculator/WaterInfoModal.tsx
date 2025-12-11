import { X } from "lucide-react";

interface WaterInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WaterInfoModal({ isOpen, onClose }: WaterInfoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-background rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-border">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            How Much Water Should I Add?
          </h2>

          <div className="space-y-4 text-foreground">
            <p>A simple rule: match your vial size.</p>
            
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span><strong>5 mg vial</strong> → add 0.5 ml water</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span><strong>10 mg vial</strong> → add 1 ml water</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span><strong>20 mg vial</strong> → add 2 ml water</span>
              </li>
            </ul>

            <p className="text-muted-foreground">
              You don't have to do it this way, but it makes the math easier.
            </p>

            <div className="pt-2">
              <h3 className="font-semibold mb-2">Why does this matter?</h3>
              <p className="text-muted-foreground">
                Think of it like mixing juice concentrate. The more water you add, the weaker the mixture. A weaker mixture means you'll need to pull more liquid into your syringe to get the same dose.
              </p>
            </div>

            <div className="bg-accent rounded-lg p-4 space-y-2">
              <p className="font-medium">Less water = stronger = smaller injection</p>
              <p className="font-medium">More water = weaker = larger injection</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

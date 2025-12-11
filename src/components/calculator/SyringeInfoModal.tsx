import { X } from "lucide-react";

interface SyringeInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SyringeInfoModal({ isOpen, onClose }: SyringeInfoModalProps) {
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
            How Do I Know What Syringe I Have?
          </h2>

          <div className="space-y-4 text-foreground">
            <p>Look at the highest number printed on your syringe.</p>
            
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span><strong>30 units</strong> → 0.3 ml syringe</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span><strong>50 units</strong> → 0.5 ml syringe</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span><strong>100 units</strong> → 1.0 ml syringe</span>
              </li>
            </ul>

            <p className="text-muted-foreground">
              The 0.5 ml syringe is most commonly used for peptide research.
            </p>

            <p className="text-muted-foreground">
              Always verify by checking the syringe packaging or label.
            </p>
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

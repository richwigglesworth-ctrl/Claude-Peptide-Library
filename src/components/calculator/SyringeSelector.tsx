interface SyringeSelectorProps {
  selected: number;
  onSelect: (value: number) => void;
}

const syringes = [
  { value: 0.3, label: "0.3 ml" },
  { value: 0.5, label: "0.5 ml" },
  { value: 1.0, label: "1.0 ml" },
];

export function SyringeSelector({ selected, onSelect }: SyringeSelectorProps) {
  return (
    <div className="space-y-3">
      {syringes.map((syringe) => (
        <button
          key={syringe.value}
          onClick={() => onSelect(syringe.value)}
          className={`w-full p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 ${
            selected === syringe.value
              ? "border-primary bg-accent"
              : "border-border bg-card hover:border-muted-foreground/30"
          }`}
        >
          {/* Syringe placeholder visual */}
          <div className="w-20 h-10 bg-muted rounded flex items-center justify-center">
            <div 
              className={`h-3 rounded-full ${
                selected === syringe.value ? "bg-primary/40" : "bg-muted-foreground/20"
              }`}
              style={{ width: `${40 + syringe.value * 30}px` }}
            />
          </div>
          <span className={`text-lg font-medium ${
            selected === syringe.value ? "text-primary" : "text-foreground"
          }`}>
            {syringe.label}
          </span>
        </button>
      ))}
    </div>
  );
}

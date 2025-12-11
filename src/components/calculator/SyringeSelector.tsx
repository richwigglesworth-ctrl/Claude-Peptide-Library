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
    <div className="space-y-2">
      {syringes.map((syringe) => (
        <button
          key={syringe.value}
          onClick={() => onSelect(syringe.value)}
          className={`w-full p-3 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 ${
            selected === syringe.value
              ? "border-primary bg-accent"
              : "border-border bg-card hover:border-muted-foreground/30"
          }`}
        >
          {/* Syringe placeholder visual */}
          <div className="w-14 h-8 bg-muted rounded flex items-center justify-center flex-shrink-0">
            <div 
              className={`h-2.5 rounded-full ${
                selected === syringe.value ? "bg-primary/40" : "bg-muted-foreground/20"
              }`}
              style={{ width: `${30 + syringe.value * 20}px` }}
            />
          </div>
          <span className={`text-base font-medium ${
            selected === syringe.value ? "text-primary" : "text-foreground"
          }`}>
            {syringe.label}
          </span>
        </button>
      ))}
    </div>
  );
}

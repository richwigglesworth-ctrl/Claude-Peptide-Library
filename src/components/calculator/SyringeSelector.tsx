interface SyringeSelectorProps {
  selected: number;
  onSelect: (value: number) => void;
}

const syringes = [
  { value: 0.3, label: "0.3 ml", image: "/images/syringe-0.3ml.png" },
  { value: 0.5, label: "0.5 ml", image: "/images/syringe-0.5ml.png" },
  { value: 1.0, label: "1.0 ml", image: "/images/syringe-1.0ml.png" },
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
          {/* Syringe image */}
          <div className="w-14 h-10 flex items-center justify-center flex-shrink-0">
            <img 
              src={syringe.image} 
              alt={`${syringe.label} syringe`}
              className="w-full h-full object-contain"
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

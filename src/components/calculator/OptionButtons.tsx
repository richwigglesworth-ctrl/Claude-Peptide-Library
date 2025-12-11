interface Option {
  label: string;
  value: number | "custom";
}

interface OptionButtonsProps {
  options: Option[];
  selected: number | "custom";
  onSelect: (value: number | "custom") => void;
}

export function OptionButtons({ options, selected, onSelect }: OptionButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.label}
          onClick={() => onSelect(option.value)}
          className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all duration-200 ${
            selected === option.value
              ? "border-primary bg-accent text-primary"
              : "border-border bg-card text-foreground hover:border-muted-foreground/30"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

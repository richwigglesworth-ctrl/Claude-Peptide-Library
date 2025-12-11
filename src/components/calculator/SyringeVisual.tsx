interface SyringeVisualProps {
  syringeSize: number;
  units: number;
}

export function SyringeVisual({ syringeSize, units }: SyringeVisualProps) {
  const maxUnits = syringeSize * 100;
  const tickInterval = 5;
  const ticks: number[] = [];
  
  for (let i = 0; i <= maxUnits; i += tickInterval) {
    ticks.push(i);
  }

  const fillPercentage = Math.min((units / maxUnits) * 100, 100);

  return (
    <div className="space-y-2">
      {/* Syringe visual */}
      <div className="relative h-10 bg-muted rounded-full overflow-hidden border border-border">
        <div 
          className="absolute left-0 top-0 bottom-0 bg-primary/30 transition-all duration-300"
          style={{ width: `${fillPercentage}%` }}
        />
        {/* Tick marks */}
        <div className="absolute inset-0 flex">
          {ticks.map((tick, index) => (
            <div
              key={tick}
              className="flex-1 border-r border-border/50 last:border-r-0"
            />
          ))}
        </div>
      </div>
      
      {/* Scale numbers */}
      <div className="flex justify-between text-xs text-muted-foreground px-1">
        {ticks.filter((_, i) => i % 2 === 0 || ticks.length <= 10).map((tick) => (
          <span key={tick} className="w-6 text-center first:text-left last:text-right">
            {tick}
          </span>
        ))}
      </div>
    </div>
  );
}

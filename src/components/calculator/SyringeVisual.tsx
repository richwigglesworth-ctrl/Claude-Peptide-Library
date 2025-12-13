interface SyringeVisualProps {
  syringeSize: number;
  units: number;
}

export function SyringeVisual({ syringeSize, units }: SyringeVisualProps) {
  const maxUnits = syringeSize * 100;
  const fillPercentage = Math.min((units / maxUnits) * 100, 100);

  // Generate all tick marks
  const ticks: number[] = [];
  for (let i = 0; i <= maxUnits; i++) {
    ticks.push(i);
  }

  // Numbers to display (0, 5, 10, 15, 20, etc)
  const labeledTicks = ticks.filter(t => t % 5 === 0);

  return (
    <div className="space-y-1">
      {/* Syringe body */}
      <div className="relative bg-secondary rounded-lg border border-border overflow-hidden" style={{ height: '60px' }}>
        {/* Blue fill */}
        <div 
          className="absolute left-0 top-0 bottom-0 bg-primary/25 transition-all duration-300"
          style={{ width: `${fillPercentage}%` }}
        />
        
        {/* Tick marks container */}
        <div className="absolute inset-0 flex items-end">
          {ticks.map((tick) => {
            const position = (tick / maxUnits) * 100;
            const isMajor = tick % 5 === 0;
            const isLabeled = tick % 10 === 0;
            
            return (
              <div
                key={tick}
                className="absolute bottom-0"
                style={{ left: `${position}%` }}
              >
                <div 
                  className={`w-px ${
                    isLabeled 
                      ? 'h-5 bg-foreground' 
                      : isMajor 
                        ? 'h-3.5 bg-foreground/80' 
                        : 'h-2 bg-foreground/30'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Draw point indicator */}
        <div 
          className="absolute top-0 bottom-0 flex flex-col items-center justify-between transition-all duration-300"
          style={{ left: `${fillPercentage}%`, transform: 'translateX(-50%)' }}
        >
          {/* Top triangle marker */}
          <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-primary" />
          {/* Vertical line */}
          <div className="flex-1 w-0.5 bg-primary" />
          {/* Bottom triangle marker */}
          <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-primary" />
        </div>
      </div>
      
      {/* Scale numbers */}
      <div className="relative h-5">
        {labeledTicks.map((tick) => {
          const position = (tick / maxUnits) * 100;
          // For 1.0ml syringe, hide every-5 labels on mobile (show only 0, 10, 20, etc.)
          const isEveryTen = tick % 10 === 0;
          const hideOnMobile = syringeSize === 1.0 && !isEveryTen;
          
          return (
            <span 
              key={tick} 
              className={`absolute text-xs text-muted-foreground transform -translate-x-1/2 ${
                hideOnMobile ? 'hidden md:inline' : ''
              }`}
              style={{ left: `${position}%` }}
            >
              {tick}
            </span>
          );
        })}
      </div>
    </div>
  );
}

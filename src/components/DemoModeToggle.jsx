import { useState, useEffect } from "react";
import { Play, Square } from "lucide-react";

export default function DemoModeToggle() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    window.__AURORA_DEMO_MODE = active;
    window.dispatchEvent(new CustomEvent("aurora-demo-mode", { detail: active }));
  }, [active]);

  return (
    <button
      onClick={() => setActive(!active)}
      className={`
        w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all
        ${active
          ? "bg-primary/15 text-primary border border-primary/30"
          : "bg-muted/50 text-muted-foreground hover:bg-muted border border-transparent"
        }
      `}
    >
      {active ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
      <span>{active ? "Stop Demo" : "Demo Mode"}</span>
      {active && (
        <span className="ml-auto w-2 h-2 rounded-full bg-primary animate-pulse" />
      )}
    </button>
  );
}
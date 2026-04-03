import { motion } from "framer-motion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function KPICard({ label, value, subValue, icon: Icon, color = "cyan", trend }) {
  const colorMap = {
    cyan: { bg: "bg-cyan-500/10", text: "text-cyan-400", border: "border-cyan-500/30", glow: "glow-cyan" },
    green: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/30", glow: "glow-green" },
    purple: { bg: "bg-violet-500/10", text: "text-violet-400", border: "border-violet-500/30", glow: "glow-purple" },
    amber: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/30", glow: "glow-amber" },
    red: { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/30", glow: "" },
  };

  const c = colorMap[color] || colorMap.cyan;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`relative overflow-hidden rounded-xl border ${c.border} bg-card p-5 ${c.glow}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
          <p className="mt-2 text-2xl font-bold text-foreground">{value}</p>
          {subValue && <p className={`mt-1 text-xs ${c.text}`}>{subValue}</p>}
        </div>
        <div className={`w-10 h-10 rounded-lg ${c.bg} flex items-center justify-center`}>
          {Icon && <Icon className={`w-5 h-5 ${c.text}`} />}
        </div>
      </div>
      {trend && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="mt-3 flex items-center gap-1.5 cursor-default w-fit">
                <span className={`text-xs font-medium ${trend > 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}%
                </span>
                <span className="text-xs text-muted-foreground">vs last month</span>
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>{trend > 0 ? "Increased" : "Decreased"} by {Math.abs(trend)}% compared to last month</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {/* Gradient overlay */}
      <div className={`absolute top-0 right-0 w-32 h-32 ${c.bg} rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50`} />
    </motion.div>
  );
}
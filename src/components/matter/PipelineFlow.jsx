import { motion } from "framer-motion";
import { Inbox, Copy, Brain, Shield, GitBranch, CheckCircle } from "lucide-react";

const stages = [
  { key: "Collection", icon: Inbox, color: "cyan" },
  { key: "Deduplication", icon: Copy, color: "purple" },
  { key: "AI Classification", icon: Brain, color: "amber" },
  { key: "Privilege Detection", icon: Shield, color: "red" },
  { key: "Review Routing", icon: GitBranch, color: "green" },
  { key: "Complete", icon: CheckCircle, color: "cyan" },
];

const colorClasses = {
  cyan: { bg: "bg-cyan-500/20", text: "text-cyan-400", ring: "ring-cyan-500/30", line: "bg-cyan-500" },
  purple: { bg: "bg-violet-500/20", text: "text-violet-400", ring: "ring-violet-500/30", line: "bg-violet-500" },
  amber: { bg: "bg-amber-500/20", text: "text-amber-400", ring: "ring-amber-500/30", line: "bg-amber-500" },
  red: { bg: "bg-red-500/20", text: "text-red-400", ring: "ring-red-500/30", line: "bg-red-500" },
  green: { bg: "bg-emerald-500/20", text: "text-emerald-400", ring: "ring-emerald-500/30", line: "bg-emerald-500" },
};

export default function PipelineFlow({ currentStage }) {
  const currentIdx = stages.findIndex((s) => s.key === currentStage);

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="text-sm font-semibold text-foreground mb-6">Data Processing Pipeline</h3>
      <div className="flex items-center gap-0 overflow-x-auto pb-2">
        {stages.map((stage, i) => {
          const Icon = stage.icon;
          const c = colorClasses[stage.color];
          const isActive = i === currentIdx;
          const isCompleted = i < currentIdx;
          const isPending = i > currentIdx;

          return (
            <div key={stage.key} className="flex items-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center min-w-[100px]"
              >
                <div className={`
                  w-12 h-12 rounded-xl flex items-center justify-center ring-2 transition-all
                  ${isActive ? `${c.bg} ${c.ring} ring-offset-2 ring-offset-background` : ""}
                  ${isCompleted ? `${c.bg} ${c.ring}` : ""}
                  ${isPending ? "bg-muted/50 ring-border" : ""}
                `}>
                  <Icon className={`w-5 h-5 ${isPending ? "text-muted-foreground/50" : c.text}`} />
                </div>
                <span className={`mt-2 text-[10px] font-medium text-center leading-tight ${isPending ? "text-muted-foreground/50" : "text-foreground/80"}`}>
                  {stage.key}
                </span>
                {isActive && (
                  <span className={`mt-1 text-[9px] font-medium ${c.text} animate-pulse`}>ACTIVE</span>
                )}
              </motion.div>
              {i < stages.length - 1 && (
                <div className="w-8 h-[2px] mx-1 relative">
                  <div className="absolute inset-0 bg-border rounded-full" />
                  {i < currentIdx && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: i * 0.15, duration: 0.4 }}
                      className={`absolute inset-0 ${c.line} rounded-full origin-left`}
                    />
                  )}
                  {i === currentIdx && (
                    <div className={`absolute inset-0 ${c.line} rounded-full animate-flow-pulse origin-left`} />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
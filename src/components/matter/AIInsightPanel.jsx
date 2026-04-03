import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  FileText,
  Activity,
} from "lucide-react";

export default function AIInsightPanel({ analysis }) {
  const [expandExplain, setExpandExplain] = useState(false);

  if (!analysis) return null;

  const riskColor =
    analysis.risk_score >= 75
      ? "red"
      : analysis.risk_score >= 50
      ? "amber"
      : "green";

  const riskColorMap = {
    red: {
      text: "text-red-400",
      bg: "bg-red-500/10",
      ring: "ring-red-500/30",
      bar: "bg-red-500",
    },
    amber: {
      text: "text-amber-400",
      bg: "bg-amber-500/10",
      ring: "ring-amber-500/30",
      bar: "bg-amber-500",
    },
    green: {
      text: "text-emerald-400",
      bg: "bg-emerald-500/10",
      ring: "ring-emerald-500/30",
      bar: "bg-emerald-500",
    },
  };

  const rc = riskColorMap[riskColor];

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-violet-500/15 flex items-center justify-center">
          <Brain className="w-4 h-4 text-violet-400" />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">
            AI Case Intelligence
          </h3>

          {/* 🔥 CLEANED + UPGRADED */}
          <p className="text-xs text-muted-foreground">
            Powered by enterprise legal AI
          </p>
        </div>

        <span className={`ml-auto text-xs font-medium ${rc.text}`}>
          {analysis.confidence}% confidence
        </span>
      </div>

      <div className="p-5 space-y-5">
        {/* Risk Score */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-medium">
              Risk Score
            </span>
            <span className={`text-lg font-bold font-mono ${rc.text}`}>
              {analysis.risk_score}
            </span>
          </div>

          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${analysis.risk_score}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full ${rc.bar} rounded-full`}
            />
          </div>
        </div>

        {/* Key Issues */}
        <div>
          <h4 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
            <AlertTriangle className="w-3 h-3" /> Key Issues Detected
          </h4>

          <div className="space-y-1.5">
            {analysis.issues?.map((issue, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                className="flex items-start gap-2 text-xs text-foreground/80"
              >
                <span
                  className={`mt-1 w-1 h-1 rounded-full ${rc.bar} flex-shrink-0`}
                />
                {issue}
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Summary */}
        <div className="bg-muted/30 rounded-lg p-4 border border-border/50">
          <h4 className="text-xs font-medium text-foreground/90 mb-2 flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-primary" /> AI Summary
          </h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {analysis.ai_summary}
          </p>
        </div>

        {/* Recommended Actions */}
        <div>
          <h4 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
            <Lightbulb className="w-3 h-3" /> Recommended Actions
          </h4>

          <div className="space-y-2">
            {analysis.recommended_actions?.map((action, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs">
                <span className="text-primary font-mono font-medium mt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-foreground/80">{action}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Explain Decision */}
        <button
          onClick={() => setExpandExplain(!expandExplain)}
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-muted/50 border border-border/50 text-xs font-medium text-foreground/80 hover:bg-muted transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <FileText className="w-3 h-3" /> Explain Decision
          </span>

          {expandExplain ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>

        <AnimatePresence>
          {expandExplain && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-3 pt-1">
                <div>
                  <h5 className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1.5">
                    Key Signals
                  </h5>

                  {analysis.signals?.map((signal, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-xs text-foreground/70 mb-1"
                    >
                      <span className="text-primary mt-0.5">→</span>
                      {signal}
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-[10px] text-muted-foreground bg-muted/30 p-2 rounded-md">
                  <span>Model:</span>
                  <span className="font-mono text-foreground/70">
                    {analysis.model}
                  </span>
                  <span className="mx-1">•</span>
                  <span>
                    {analysis.documents_analyzed?.toLocaleString()} docs analyzed
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
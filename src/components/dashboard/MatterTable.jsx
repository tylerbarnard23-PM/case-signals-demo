import { useNavigate } from "react-router-dom";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import RiskBadge from "./RiskBadge";
import StatusBadge from "./StatusBadge";

export default function MatterTable({ matters }) {
  const navigate = useNavigate();

  if (!matters || matters.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground text-sm">
        No active matters
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            {[
              { label: "Matter", tip: "Matter name and type" },
              { label: "Risk", tip: "AI-assessed risk level" },
              { label: "Jurisdiction", tip: "Legal jurisdiction" },
              { label: "Data Volume", tip: "Total data ingested in terabytes" },
              { label: "Status", tip: "Current pipeline status" },
              { label: "AI Flagged", tip: "Documents flagged by AI for human review" },
              { label: "", tip: null },
            ].map((h) => (
              <TooltipProvider key={h.label}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-default">{h.label}</th>
                  </TooltipTrigger>
                  {h.tip && <TooltipContent><p>{h.tip}</p></TooltipContent>}
                </Tooltip>
              </TooltipProvider>
            ))}
          </tr>
        </thead>
        <tbody>
          {matters.map((matter, i) => (
            <motion.tr
              key={matter.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => navigate(`/matter/${matter.id}`)}
              className="border-b border-border/50 hover:bg-muted/30 cursor-pointer transition-colors group"
            >
              <td className="py-3.5 px-4">
                <div>
                  <p className="text-sm font-medium text-foreground">{matter.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{matter.matter_type || "Litigation"}</p>
                </div>
              </td>
              <td className="py-3.5 px-4"><RiskBadge level={matter.risk_level} /></td>
              <td className="py-3.5 px-4">
                <span className="text-sm text-foreground/80">{matter.jurisdiction}</span>
              </td>
              <td className="py-3.5 px-4">
                <span className="text-sm font-mono text-foreground/80">{matter.data_volume_tb?.toFixed(1) || "0.0"} TB</span>
              </td>
              <td className="py-3.5 px-4"><StatusBadge status={matter.status} /></td>
              <td className="py-3.5 px-4">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="text-sm font-mono text-cyan-400 cursor-default">{matter.ai_flagged_docs?.toLocaleString() || "0"}</span>
                    </TooltipTrigger>
                    <TooltipContent><p>Documents flagged by AI requiring human review</p></TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </td>
              <td className="py-3.5 px-4">
                <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
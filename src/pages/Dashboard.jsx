import { useState, useEffect } from "react";
import { Briefcase, Database, Brain, FileWarning } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import KPICard from "../components/dashboard/KPICard";
import MatterTable from "../components/dashboard/MatterTable";
import { motion } from "framer-motion";

// ✅ IMPORT SHARED DATA
import { matters as demoMatters } from "@/data/demoData";

export default function Dashboard() {
  const [matters, setMatters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMatters();
  }, []);

  const loadMatters = () => {
    try {
      // ✅ SORT FROM SHARED DATA
      const sorted = [...demoMatters].sort(
        (a, b) => new Date(b.created_date) - new Date(a.created_date)
      );

      setMatters(sorted);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const totalData = matters.reduce((s, m) => s + (m.data_volume_tb || 0), 0);
  const totalFlagged = matters.reduce((s, m) => s + (m.ai_flagged_docs || 0), 0);
  const totalSavings = matters.reduce(
    (s, m) => s + ((m.review_cost_manual || 0) - (m.review_cost_ai || 0)),
    0
  );

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Global Matter Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time oversight across all active legal matters
          </p>
        </div>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                All Systems Operational
              </span>
            </TooltipTrigger>
            <TooltipContent>
              <p>
                All pipeline services, AI models, and data ingestion systems are running normally
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label="Active Matters"
          value={matters.length}
          subValue={`${matters.filter((m) => m.risk_level === "Critical").length} critical`}
          icon={Briefcase}
          color="cyan"
          trend={12}
        />

        <KPICard
          label="Data Processed"
          value={`${totalData.toFixed(1)} TB`}
          subValue={`${matters.filter((m) => m.status === "Ingesting").length} ingesting`}
          icon={Database}
          color="purple"
          trend={24}
        />

        <KPICard
          label="Est. Cost Savings"
          value={`$${(totalSavings / 1000000).toFixed(1)}M`}
          subValue="AI vs manual review"
          icon={Brain}
          color="green"
          trend={38}
        />

        <KPICard
          label="AI Flagged Docs"
          value={totalFlagged.toLocaleString()}
          subValue="Require human review"
          icon={FileWarning}
          color="amber"
          trend={-5}
        />
      </div>

      {/* TABLE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl border border-border bg-card overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-border">
          <h2 className="text-sm font-semibold text-foreground">
            Active Matters
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {matters.length} matters across all jurisdictions
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-6 h-6 border-2 border-muted border-t-primary rounded-full animate-spin" />
          </div>
        ) : (
          <MatterTable matters={matters} />
        )}
      </motion.div>
    </div>
  );
}
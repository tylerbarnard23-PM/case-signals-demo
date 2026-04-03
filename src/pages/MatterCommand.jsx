import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, RefreshCw, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import PipelineFlow from "../components/matter/PipelineFlow";
import AIInsightPanel from "../components/matter/AIInsightPanel";
import DataSourcesPanel from "../components/matter/DataSourcesPanel";
import RiskBadge from "../components/dashboard/RiskBadge";
import StatusBadge from "../components/dashboard/StatusBadge";
import { matters as demoMatters } from "@/data/demoData";

function buildAnalysis(matter) {
  const analysisMap = {
    "matter-1": {
      risk_score: 91,
      confidence: 88,
      issues: [
        "Potential insider trading language exposure",
        "High-value communications involving key custodians",
        "Possible off-book compensation references",
      ],
      ai_summary:
        "The matter presents elevated regulatory and litigation exposure driven by insider trading indicators, executive communications, and compensation-related side agreements.",
      recommended_actions: [
        "Escalate to senior legal review immediately",
        "Preserve executive and trading desk communications",
        "Expand custodian scope to include compensation records",
      ],
      signals: [
        "Repeated reference to restricted trading windows",
        "Document overlap between HR, legal, and trading personnel",
        "High concentration of sensitive terms in executive emails",
      ],
      model: "legal-review-llm-v2.1",
      documents_analyzed: 3847,
      manual_cost: 4200000,
      ai_cost: 1200000,
      cost_savings_estimate: 3000000,
    },
    "matter-2": {
      risk_score: 86,
      confidence: 84,
      issues: [
        "Cross-border transfer compliance gaps",
        "Potential GDPR Article 46 deficiencies",
        "Weak documentation for remediation controls",
      ],
      ai_summary:
        "The matter indicates substantial compliance exposure tied to cross-border EU-to-US data transfers and incomplete remediation evidence.",
      recommended_actions: [
        "Prioritize privacy counsel review",
        "Validate transfer mechanisms and SCC coverage",
        "Audit remediation timeline against incident chronology",
      ],
      signals: [
        "Data transfer assessment predates breach response",
        "Compliance exceptions appear insufficiently documented",
        "Privacy office materials indicate unresolved gaps",
      ],
      model: "legal-review-llm-v2.1",
      documents_analyzed: 2156,
      manual_cost: 2800000,
      ai_cost: 900000,
      cost_savings_estimate: 1900000,
    },
    "matter-3": {
      risk_score: 78,
      confidence: 81,
      issues: [
        "Potential antitrust coordination signals",
        "Pricing alignment language across regions",
        "Sensitive competitor benchmarking materials",
      ],
      ai_summary:
        "The matter shows elevated antitrust risk based on pricing coordination patterns, internal competitive positioning notes, and concentrated overlap in pricing strategy materials.",
      recommended_actions: [
        "Conduct targeted antitrust privilege review",
        "Expand review to strategy and pricing workstreams",
        "Prepare outside counsel escalation package",
      ],
      signals: [
        "Shared terminology across pricing documents",
        "Board materials reference competitor moves directly",
        "Spreadsheet evidence may support coordination theory",
      ],
      model: "legal-review-llm-v2.1",
      documents_analyzed: 5230,
      manual_cost: 5100000,
      ai_cost: 1700000,
      cost_savings_estimate: 3400000,
    },
    "matter-4": {
      risk_score: 58,
      confidence: 76,
      issues: [
        "Incomplete regional filing coverage",
        "Inconsistent documentation of local obligations",
        "Moderate operational compliance risk",
      ],
      ai_summary:
        "The matter reflects moderate regulatory exposure centered on process consistency, filing completeness, and local compliance documentation across APAC jurisdictions.",
      recommended_actions: [
        "Validate filing calendar against local requirements",
        "Confirm evidence retention for regulator-facing materials",
        "Standardize regional compliance checklists",
      ],
      signals: [
        "Checklist artifacts suggest process fragmentation",
        "Lower document severity but recurring control gaps",
        "No immediate crisis indicators detected",
      ],
      model: "legal-review-llm-v2.1",
      documents_analyzed: 1204,
      manual_cost: 1300000,
      ai_cost: 400000,
      cost_savings_estimate: 900000,
    },
  };

  return analysisMap[matter.id] || null;
}

export default function MatterCommand() {
  const { id } = useParams();
  const [matter, setMatter] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    loadMatter();
  }, [id]);

  const loadMatter = () => {
    const found = demoMatters.find((m) => m.id === id) || null;
    setMatter(found);
    setAnalysis(found ? buildAnalysis(found) : null);
    setLoading(false);
  };

  const runAnalysis = async () => {
    if (!matter) return;
    setAnalyzing(true);

    setTimeout(() => {
      setAnalysis(buildAnalysis(matter));
      setAnalyzing(false);
    }, 800);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-muted border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!matter) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Matter not found</p>
        <Link to="/" className="text-primary text-sm mt-2 inline-block">
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-xl font-bold text-foreground truncate">{matter.name}</h1>
            <RiskBadge level={matter.risk_level} />
            <StatusBadge status={matter.status} />
          </div>

          <div className="flex items-center gap-4 mt-1.5 text-xs text-muted-foreground">
            <span>{matter.jurisdiction}</span>
            <span>•</span>
            <span>{matter.matter_type || "Litigation"}</span>
            <span>•</span>
            <span className="font-mono">{matter.data_volume_tb?.toFixed(1)} TB</span>
            {matter.lead_attorney && (
              <>
                <span>•</span>
                <span>Lead: {matter.lead_attorney}</span>
              </>
            )}
          </div>
        </div>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                onClick={runAnalysis}
                disabled={analyzing}
                className="border-border text-foreground/80 hover:bg-muted"
              >
                <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${analyzing ? "animate-spin" : ""}`} />
                {analyzing ? "Analyzing..." : "Re-Analyze"}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Re-run AI analysis to refresh risk scores and insights</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <PipelineFlow currentStage={matter.pipeline_stage || "AI Classification"} />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {analyzing ? (
            <div className="rounded-xl border border-border bg-card p-12 flex flex-col items-center justify-center">
              <div className="w-8 h-8 border-2 border-muted border-t-primary rounded-full animate-spin" />
              <p className="text-sm text-muted-foreground mt-4">Running AI analysis...</p>
            </div>
          ) : (
            <AIInsightPanel analysis={analysis} />
          )}
        </div>

        <div className="space-y-6">
          <DataSourcesPanel sources={matter.data_sources} />

          {analysis && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-sm font-semibold text-foreground">Cost Comparison</h3>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="w-3.5 h-3.5 text-muted-foreground cursor-default" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Estimated review costs: traditional manual review vs AI-assisted review</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Manual Review</span>
                    <span className="text-red-400 font-mono">${(analysis.manual_cost / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-red-500/70 rounded-full" style={{ width: "100%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">AI-Assisted</span>
                    <span className="text-emerald-400 font-mono">${(analysis.ai_cost / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500/70 rounded-full"
                      style={{ width: `${(analysis.ai_cost / analysis.manual_cost) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-border/50 flex justify-between text-xs">
                  <span className="text-muted-foreground">Estimated Savings</span>
                  <span className="text-emerald-400 font-semibold font-mono">
                    ${(analysis.cost_savings_estimate / 1000).toFixed(0)}K
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from "react";
import { matters } from "@/data/demoData";
import { RefreshCw, FileText, AlertTriangle, Lightbulb } from "lucide-react";

export default function ExecutiveSummary() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    generateSummary();
  }, []);

  const generateSummary = () => {
    const totalMatters = matters.length;
    const critical = matters.filter((m) => m.risk_level === "Critical").length;
    const high = matters.filter((m) => m.risk_level === "High").length;
    const totalData = matters.reduce((s, m) => s + (m.data_volume_tb || 0), 0);
    const ingesting = matters.filter((m) => m.status === "Ingesting").length;
    const review = matters.filter((m) => m.status === "Review").length;
    const processing = matters.filter((m) => m.status === "Processing").length;
    const totalSavings = matters.reduce(
      (s, m) => s + ((m.review_cost_manual || 0) - (m.review_cost_ai || 0)),
      0
    );
    const jurisdictions = [...new Set(matters.map((m) => m.jurisdiction))].length;

    setSummary({
      generatedAt: new Date().toLocaleString(),
      whatsHappening: [
        `${totalMatters} active legal matters currently being managed across ${jurisdictions} jurisdictions.`,
        `${critical} matters classified as Critical risk, ${high} as High risk — requiring immediate attention.`,
        `${totalData.toFixed(1)} TB of data currently being processed across all matters.`,
        `${ingesting} matters actively ingesting new data.`,
        `${review} matters currently in active review phase.`,
      ],
      whyItMatters: [
        `Critical-risk matters represent significant exposure. ${critical} matters require executive-level oversight.`,
        `AI-assisted review has identified potential cost savings of $${(totalSavings / 1000000).toFixed(1)}M across the portfolio.`,
        `Cross-matter pattern analysis has detected recurring risk indicators that may indicate systemic issues requiring coordinated response.`,
        `Regulatory compliance deadlines approaching for EU-jurisdictional matters under GDPR data handling requirements.`,
      ],
      recommendedActions: [
        "Schedule executive briefing on critical-risk matters within 48 hours.",
        "Authorize AI-assisted review for remaining matters to realize projected cost savings.",
        "Initiate cross-matter privilege review to ensure consistency across related investigations.",
        "Coordinate with outside counsel on unified litigation strategy for overlapping matters.",
        "Brief the board audit committee on portfolio risk posture and mitigation actions taken.",
      ],
      stats: [
        {
          label: "Active Matters",
          value: totalMatters,
        },
        {
          label: "Data Volume",
          value: `${totalData.toFixed(1)} TB`,
        },
        {
          label: "Critical Risk",
          value: critical,
        },
        {
          label: "Est. Savings",
          value: `$${(totalSavings / 1000000).toFixed(1)}M`,
        },
      ],
      processingCount: processing,
    });
  };

  if (!summary) return null;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Executive Summary
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Boardroom-ready briefing on portfolio status
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-4">
            <FileText className="w-3.5 h-3.5" />
            <span>Generated: {summary.generatedAt}</span>
          </div>
        </div>

        <button
          onClick={generateSummary}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-card text-sm text-foreground hover:bg-muted/30 transition"
        >
          <RefreshCw className="w-4 h-4" />
          Regenerate
        </button>
      </div>

      <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 overflow-hidden">
        <div className="px-5 py-4 border-b border-cyan-500/10 flex items-center gap-3">
          <FileText className="w-5 h-5 text-cyan-400" />
          <h2 className="text-sm font-semibold text-foreground">What's Happening</h2>
        </div>
        <div className="p-5 space-y-4">
          {summary.whatsHappening.map((item, idx) => (
            <div key={idx} className="flex gap-3 text-sm text-foreground/90">
              <span className="text-cyan-400 mt-0.5">•</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 overflow-hidden">
        <div className="px-5 py-4 border-b border-amber-500/10 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2 className="text-sm font-semibold text-foreground">Why It Matters</h2>
        </div>
        <div className="p-5 space-y-4">
          {summary.whyItMatters.map((item, idx) => (
            <div key={idx} className="flex gap-3 text-sm text-foreground/90">
              <span className="text-amber-400 mt-0.5">•</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 overflow-hidden">
        <div className="px-5 py-4 border-b border-emerald-500/10 flex items-center gap-3">
          <Lightbulb className="w-5 h-5 text-emerald-400" />
          <h2 className="text-sm font-semibold text-foreground">Recommended Actions</h2>
        </div>
        <div className="p-5 space-y-5">
          {summary.recommendedActions.map((item, idx) => (
            <div key={idx} className="flex gap-4 text-sm text-foreground/95">
              <span className="text-emerald-400 font-semibold w-6 shrink-0">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summary.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-card px-6 py-5 text-center"
          >
            <div className="text-3xl font-bold text-foreground">{stat.value}</div>
            <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
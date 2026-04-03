import { useState, useEffect } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { AlertTriangle } from "lucide-react";

const RISK_COLORS = { Low: "#10b981", Medium: "#06b6d4", High: "#f59e0b", Critical: "#ef4444" };

// SAME DATA MODEL AS DASHBOARD
const demoMatters = [
  { id: "matter-1", risk_level: "Critical", jurisdiction: "US", data_volume_tb: 4.7, key_issues: ["Insider trading"] },
  { id: "matter-2", risk_level: "Critical", jurisdiction: "EU", data_volume_tb: 3.2, key_issues: ["GDPR breach"] },
  { id: "matter-3", risk_level: "High", jurisdiction: "US", data_volume_tb: 8.1, key_issues: ["Price fixing"] },
  { id: "matter-4", risk_level: "Medium", jurisdiction: "APAC", data_volume_tb: 1.8, key_issues: ["Regulatory compliance"] },
  { id: "matter-5", risk_level: "High", jurisdiction: "UK", data_volume_tb: 2.9, key_issues: ["Sanctions exposure"] },
  { id: "matter-6", risk_level: "Medium", jurisdiction: "US", data_volume_tb: 2.4, key_issues: ["Wage dispute"] },
  { id: "matter-7", risk_level: "Low", jurisdiction: "Global", data_volume_tb: 1.5, key_issues: ["Due diligence"] },
  { id: "matter-8", risk_level: "High", jurisdiction: "LATAM", data_volume_tb: 3.3, key_issues: ["Procurement fraud"] },
];

export default function Analytics() {
  const [matters, setMatters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // simulate load
    setTimeout(() => {
      setMatters(demoMatters);
      setLoading(false);
    }, 300);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-muted border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  // Risk distribution
  const riskDist = ["Low", "Medium", "High", "Critical"].map((level) => ({
    name: level,
    value: matters.filter((m) => m.risk_level === level).length,
    color: RISK_COLORS[level],
  }));

  // Jurisdiction breakdown
  const jurisdictions = [...new Set(matters.map((m) => m.jurisdiction))].map((j) => ({
    name: j,
    count: matters.filter((m) => m.jurisdiction === j).length,
  }));

  // Cost trend
  const costTrend = [
    { month: "Jan", manual: 2400, ai: 920 },
    { month: "Feb", manual: 2800, ai: 1050 },
    { month: "Mar", manual: 3200, ai: 1100 },
    { month: "Apr", manual: 2900, ai: 980 },
    { month: "May", manual: 3500, ai: 1200 },
    { month: "Jun", manual: 3800, ai: 1300 },
  ];

  // Top issues
  const allIssues = matters.flatMap((m) => m.key_issues || []);
  const issueCount = {};
  allIssues.forEach((i) => (issueCount[i] = (issueCount[i] || 0) + 1));
  const topIssues = Object.entries(issueCount).map(([name, count]) => ({ name, count }));

  const criticalMatters = matters.filter(
    (m) => m.risk_level === "Critical" || m.risk_level === "High"
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Cross-Matter Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Portfolio-level insights across all active matters
        </p>
      </div>

      {/* ALERT */}
      {criticalMatters.length >= 2 && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <p className="text-xs text-amber-200">
            <span className="font-semibold">Pattern Detected:</span> Similar risk patterns identified across {criticalMatters.length} high-risk matters.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* PIE */}
        <div className="rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Risk Distribution</h3>
          <div className="h-[220px]">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={riskDist} dataKey="value" innerRadius={50}>
                  {riskDist.map((r, i) => <Cell key={i} fill={r.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* BAR */}
        <div className="rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Jurisdiction Breakdown</h3>
          <div className="h-[250px]">
            <ResponsiveContainer>
              <BarChart data={jurisdictions}>
                <XAxis dataKey="name" />
                <YAxis />
                <Bar dataKey="count" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AREA */}
        <div className="rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Cost Trends</h3>
          <div className="h-[230px]">
            <ResponsiveContainer>
              <AreaChart data={costTrend}>
                <XAxis dataKey="month" />
                <YAxis />
                <Area dataKey="manual" stroke="#ef4444" fillOpacity={0.2} />
                <Area dataKey="ai" stroke="#10b981" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ISSUES */}
        <div className="rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Top Legal Issues</h3>
          {topIssues.map((i, idx) => (
            <div key={idx} className="flex justify-between text-xs mb-2">
              <span>{i.name}</span>
              <span>{i.count} matters</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
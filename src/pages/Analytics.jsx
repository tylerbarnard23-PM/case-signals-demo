import { useState, useEffect } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { AlertTriangle } from "lucide-react";
import { matters as demoMatters } from "@/data/demoData";

const RISK_COLORS = {
  Low: "#10b981",
  Medium: "#06b6d4",
  High: "#f59e0b",
  Critical: "#ef4444",
};

export default function Analytics() {
  const [matters, setMatters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMatters(demoMatters);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-muted border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const riskDist = ["Low", "Medium", "High", "Critical"].map((level) => ({
    name: level,
    value: matters.filter((m) => m.risk_level === level).length,
    color: RISK_COLORS[level],
  }));

  const jurisdictions = [...new Set(matters.map((m) => m.jurisdiction))].map((j) => ({
    name: j,
    count: matters.filter((m) => m.jurisdiction === j).length,
  }));

  const costTrend = [
    { month: "Jan", manual: 2400, ai: 920 },
    { month: "Feb", manual: 2800, ai: 1050 },
    { month: "Mar", manual: 3200, ai: 1100 },
    { month: "Apr", manual: 2900, ai: 980 },
    { month: "May", manual: 3500, ai: 1200 },
    { month: "Jun", manual: 3800, ai: 1300 },
  ];

  const allIssues = matters.flatMap((m) => m.key_issues || []);
  const issueCount = {};
  allIssues.forEach((i) => {
    issueCount[i] = (issueCount[i] || 0) + 1;
  });

  const topIssues = Object.entries(issueCount).map(([name, count]) => ({
    name,
    count,
  }));

  const criticalMatters = matters.filter(
    (m) => m.risk_level === "Critical" || m.risk_level === "High"
  );

  const customTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;

    return (
      <div className="bg-card border border-border rounded-lg px-3 py-2 text-xs shadow-xl">
        <p className="text-foreground font-medium mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }} className="flex justify-between gap-4">
            <span>{p.name}</span>
            <span className="font-mono">
              {typeof p.value === "number" ? `${p.value}` : p.value}
            </span>
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Cross-Matter Analytics
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Portfolio-level insights across all active matters
        </p>
      </div>

      {criticalMatters.length >= 2 && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <p className="text-xs text-amber-200">
            <span className="font-semibold">Pattern Detected:</span> Similar risk patterns
            identified across {criticalMatters.length} high-risk matters.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-sm font-semibold text-foreground">Risk Distribution</h3>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="cursor-pointer text-muted-foreground text-xs border border-border rounded-full w-4 h-4 flex items-center justify-center">
                    ?
                  </span>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p className="text-xs">
                    Distribution of active matters by current risk classification.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={riskDist} dataKey="value" innerRadius={50} outerRadius={95}>
                  {riskDist.map((r, i) => (
                    <Cell key={i} fill={r.color} />
                  ))}
                </Pie>
                <RechartsTooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    return (
                      <div className="bg-card border border-border rounded-lg px-3 py-2 text-xs shadow-xl">
                        <p
                          style={{ color: payload[0].payload.color }}
                          className="font-medium"
                        >
                          {payload[0].name}: {payload[0].value} matters
                        </p>
                      </div>
                    );
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex justify-center gap-4 mt-2 flex-wrap">
            {riskDist.map((r) => (
              <div key={r.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: r.color }} />
                {r.name} ({r.value})
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-sm font-semibold text-foreground">Jurisdiction Breakdown</h3>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="cursor-pointer text-muted-foreground text-xs border border-border rounded-full w-4 h-4 flex items-center justify-center">
                    ?
                  </span>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p className="text-xs">
                    Count of active matters by jurisdiction.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={jurisdictions}>
                <XAxis dataKey="name" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <RechartsTooltip content={customTooltip} />
                <Bar dataKey="count" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-foreground">
                Cost Trends: Manual vs AI-Assisted
              </h2>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="cursor-pointer text-muted-foreground text-xs border border-border rounded-full w-4 h-4 flex items-center justify-center">
                      ?
                    </span>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <p className="text-xs">
                      Compares monthly legal review costs between manual workflows and
                      AI-assisted review. The gap represents efficiency gains and cost
                      savings achieved through automation.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <p className="text-xs text-muted-foreground mt-1">
              Monthly review costs ($K)
            </p>
          </div>

          <div className="h-[230px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={costTrend}>
                <defs>
                  <linearGradient id="gradManual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradAI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <RechartsTooltip
                  content={({ active, payload, label }) => {
                    if (!active || !payload?.length) return null;
                    return (
                      <div className="bg-card border border-border rounded-lg px-3 py-2 text-xs shadow-xl">
                        <p className="text-foreground font-medium mb-1">{label}</p>
                        {payload.map((p, i) => (
                          <p key={i} style={{ color: p.color }} className="flex justify-between gap-4">
                            <span>{p.name}</span>
                            <span className="font-mono">${p.value}K</span>
                          </p>
                        ))}
                      </div>
                    );
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="manual"
                  name="Manual"
                  stroke="#ef4444"
                  fill="url(#gradManual)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="ai"
                  name="AI-Assisted"
                  stroke="#10b981"
                  fill="url(#gradAI)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-sm font-semibold text-foreground">Top Legal Issues Across Portfolio</h3>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="cursor-pointer text-muted-foreground text-xs border border-border rounded-full w-4 h-4 flex items-center justify-center">
                    ?
                  </span>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p className="text-xs">
                    Most common issue categories appearing across active matters.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          {topIssues.map((i, idx) => (
            <div key={idx} className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-foreground">{i.name}</span>
                <span className="text-muted-foreground">{i.count} matters</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-cyan-400 rounded-full"
                  style={{ width: `${(i.count / topIssues[0].count) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default function RiskBadge({ level }) {
  const config = {
    Critical: { bg: "bg-red-500/15", text: "text-red-400", dot: "bg-red-400" },
    High: { bg: "bg-amber-500/15", text: "text-amber-400", dot: "bg-amber-400" },
    Medium: { bg: "bg-cyan-500/15", text: "text-cyan-400", dot: "bg-cyan-400" },
    Low: { bg: "bg-emerald-500/15", text: "text-emerald-400", dot: "bg-emerald-400" },
  };
  const c = config[level] || config.Medium;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${c.bg} ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {level}
    </span>
  );
}
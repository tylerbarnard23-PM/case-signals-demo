export default function StatusBadge({ status }) {
  const config = {
    Ingesting: { bg: "bg-violet-500/15", text: "text-violet-400", animate: true },
    Processing: { bg: "bg-cyan-500/15", text: "text-cyan-400", animate: true },
    Review: { bg: "bg-amber-500/15", text: "text-amber-400", animate: false },
    Completed: { bg: "bg-emerald-500/15", text: "text-emerald-400", animate: false },
  };
  const c = config[status] || config.Processing;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${c.bg} ${c.text}`}>
      {c.animate && <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />}
      {status}
    </span>
  );
}
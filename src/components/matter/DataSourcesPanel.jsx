import { motion } from "framer-motion";
import { Mail, MessageSquare, HardDrive, Cloud, Database, Folder } from "lucide-react";

const sourceConfig = {
  "Email": { icon: Mail, color: "text-cyan-400", bg: "bg-cyan-500/10", count: "12,847" },
  "Slack": { icon: MessageSquare, color: "text-violet-400", bg: "bg-violet-500/10", count: "8,231" },
  "File Shares": { icon: Folder, color: "text-amber-400", bg: "bg-amber-500/10", count: "3,412" },
  "Cloud Drives": { icon: Cloud, color: "text-emerald-400", bg: "bg-emerald-500/10", count: "5,891" },
  "Databases": { icon: Database, color: "text-red-400", bg: "bg-red-500/10", count: "1,203" },
  "Local Storage": { icon: HardDrive, color: "text-blue-400", bg: "bg-blue-500/10", count: "2,156" },
};

export default function DataSourcesPanel({ sources }) {
  const displaySources = sources?.length ? sources : Object.keys(sourceConfig).slice(0, 4);

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground mb-4">Data Ingestion Sources</h3>
      <div className="grid grid-cols-2 gap-3">
        {displaySources.map((source, i) => {
          const cfg = sourceConfig[source] || { icon: Database, color: "text-muted-foreground", bg: "bg-muted", count: "0" };
          const Icon = cfg.icon;
          return (
            <motion.div
              key={source}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              className={`flex items-center gap-3 p-3 rounded-lg ${cfg.bg} border border-border/30`}
            >
              <Icon className={`w-4 h-4 ${cfg.color} flex-shrink-0`} />
              <div>
                <p className="text-xs font-medium text-foreground">{source}</p>
                <p className={`text-[10px] font-mono ${cfg.color}`}>{cfg.count} items</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
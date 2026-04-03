import { useState } from "react";
import { motion } from "framer-motion";
import { Server, Cloud, ArrowRightLeft, CheckCircle, Circle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const platforms = [
  { name: "Relativity", status: "connected", docs: "1.2M", type: "Review Platform" },
  { name: "Reveal-Brainspace", status: "connected", docs: "845K", type: "Review Platform" },
  { name: "Everlaw", status: "available", docs: "—", type: "Review Platform" },
  { name: "Nuix", status: "available", docs: "—", type: "Review Platform" },
  { name: "Internal Review Platform", status: "connected", docs: "2.1M", type: "Review Platform" },
];

const clouds = [
  { name: "AWS", region: "us-east-1, eu-west-1", status: "active", storage: "4.2 TB" },
  { name: "Azure", region: "eastus2, westeurope", status: "active", storage: "2.8 TB" },
  { name: "GCP", region: "us-central1", status: "standby", storage: "0.5 TB" },
  { name: "Private Cloud", region: "On-Premises DC", status: "active", storage: "1.1 TB" },
];

export default function PlatformFlexibility() {
  const [routeTarget, setRouteTarget] = useState("Relativity");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Platform Flexibility</h1>
        <p className="text-sm text-muted-foreground mt-1">
          No vendor lock-in. Route data anywhere.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 px-5 py-4 rounded-xl bg-primary/5 border border-primary/15"
      >
        <Zap className="w-5 h-5 text-primary flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-foreground">Case Signals is platform-agnostic</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Route legal review workflows across any connected platform or cloud environment.
            Maintain full control of your data, infrastructure, and deployment strategy.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-border bg-card"
        >
          <div className="px-5 py-4 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Server className="w-4 h-4 text-primary" />
              Connected Review Platforms
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {platforms.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/30"
              >
                {p.status === "connected" ? (
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                )}

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{p.name}</p>
                  <p className="text-[10px] text-muted-foreground">{p.type}</p>
                </div>

                <span
                  className={`text-xs font-mono ${
                    p.status === "connected" ? "text-emerald-400" : "text-muted-foreground"
                  }`}
                >
                  {p.docs}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-border bg-card"
        >
          <div className="px-5 py-4 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Cloud className="w-4 h-4 text-primary" />
              Cloud Environments
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {clouds.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/30"
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    c.status === "active" ? "bg-emerald-400" : "bg-muted-foreground"
                  }`}
                />

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{c.name}</p>
                  <p className="text-[10px] text-muted-foreground">{c.region}</p>
                </div>

                <div className="text-right">
                  <p className="text-xs font-mono text-foreground/80">{c.storage}</p>
                  <p
                    className={`text-[10px] ${
                      c.status === "active" ? "text-emerald-400" : "text-muted-foreground"
                    }`}
                  >
                    {c.status}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl border border-border bg-card p-5"
      >
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <ArrowRightLeft className="w-4 h-4 text-primary" />
          Route Review to Different Platform
        </h3>

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
          <div className="flex-1 space-y-2">
            <label className="text-xs text-muted-foreground">Target Review Platform</label>
            <Select value={routeTarget} onValueChange={setRouteTarget}>
              <SelectTrigger className="bg-muted/30 border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {platforms.map((p) => (
                  <SelectItem key={p.name} value={p.name}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <ArrowRightLeft className="w-3.5 h-3.5 mr-1.5" />
            Route Selected Matters
          </Button>
        </div>

        <p className="text-[10px] text-muted-foreground mt-3">
          Routing transfers pending review documents to the selected platform while maintaining
          chain-of-custody records and workflow continuity.
        </p>
      </motion.div>
    </div>
  );
}
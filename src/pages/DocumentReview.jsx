import { useState, useEffect } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import DocumentCard from "../components/documents/DocumentCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileSearch } from "lucide-react";

// ✅ IMPORT DEMO DATA
import { documents as demoDocuments, matters } from "@/data/demoData";

export default function DocumentReview() {
  const [documents, setDocuments] = useState([]);
  const [selectedMatter, setSelectedMatter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setDocuments(demoDocuments);
    setLoading(false);
  }, []);

  const handleUpdate = (updated) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === updated.id ? updated : d))
    );
  };

  const filtered = documents.filter((d) => {
    if (selectedMatter !== "all" && d.matter_id !== selectedMatter) return false;
    if (tagFilter !== "all" && d.ai_tag !== tagFilter) return false;
    return true;
  });

  const aiAgreement = documents.filter(
    (d) =>
      d.human_tag &&
      d.human_tag !== "Untagged" &&
      d.ai_tag === d.human_tag
  ).length;

  const humanTagged = documents.filter(
    (d) => d.human_tag && d.human_tag !== "Untagged"
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Document Review
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          AI-assisted document triage and classification
        </p>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-4 text-xs">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="px-3 py-2 rounded-lg bg-card border border-border">
                Total Documents: {documents.length}
              </div>
            </TooltipTrigger>
            <TooltipContent>All documents</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <div className="px-3 py-2 rounded-lg bg-card border border-border">
          Human Reviewed: {humanTagged}
        </div>

        <div className="px-3 py-2 rounded-lg bg-card border border-border text-emerald-400">
          AI Agreement:{" "}
          {humanTagged > 0
            ? `${Math.round((aiAgreement / humanTagged) * 100)}%`
            : "N/A"}
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <Select value={selectedMatter} onValueChange={setSelectedMatter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="All Matters" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Matters</SelectItem>
            {matters.map((m) => (
              <SelectItem key={m.id} value={m.id}>
                {m.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={tagFilter} onValueChange={setTagFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="All Tags" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All AI Tags</SelectItem>
            {[
              "Relevant",
              "Privileged",
              "Hot Document",
              "Not Relevant",
              "Needs Review",
            ].map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-20">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <FileSearch className="w-10 h-10 mx-auto mb-3 opacity-40" />
          No documents found
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((doc) => (
            <DocumentCard
              key={doc.id}
              doc={doc}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
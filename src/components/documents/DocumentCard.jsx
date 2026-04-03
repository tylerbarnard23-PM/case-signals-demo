import { FileText, FileSpreadsheet, Mail, BookOpen } from "lucide-react";

const TAGS = ["Relevant", "Privileged", "Hot Document", "Not Relevant", "Needs Review"];

const tagStyles = {
  Relevant: "bg-cyan-500/15 text-cyan-300 border-cyan-500/20",
  Privileged: "bg-violet-500/15 text-violet-300 border-violet-500/20",
  "Hot Document": "bg-red-500/15 text-red-300 border-red-500/20",
  "Not Relevant": "bg-slate-500/15 text-slate-300 border-slate-500/20",
  "Needs Review": "bg-amber-500/15 text-amber-300 border-amber-500/20",
  Untagged: "bg-slate-500/15 text-slate-400 border-slate-500/20",
};

function getDocIcon(type) {
  switch ((type || "").toLowerCase()) {
    case "spreadsheet":
      return FileSpreadsheet;
    case "email":
      return Mail;
    case "memo":
      return BookOpen;
    default:
      return FileText;
  }
}

export default function DocumentCard({ doc, onUpdate }) {
  const Icon = getDocIcon(doc.type);

  const handleTagClick = (tag) => {
    onUpdate?.({
      ...doc,
      human_tag: tag,
    });
  };

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="p-5 space-y-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-muted-foreground" />
          </div>

          <div className="min-w-0">
            <h3 className="text-xl font-semibold text-foreground leading-tight">
              {doc.title}
            </h3>
            <div className="mt-1 text-sm text-muted-foreground flex flex-wrap gap-x-3 gap-y-1">
              <span>{doc.type}</span>
              <span>•</span>
              <span>From: {doc.source}</span>
              <span>•</span>
              <span>{doc.date}</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-muted/20 border border-border p-4 text-muted-foreground text-[15px] leading-8">
          {doc.content}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="text-violet-300">⌘</span>

          <span
            className={`px-3 py-1 rounded-full border text-sm font-medium ${
              tagStyles[doc.ai_tag] || tagStyles.Untagged
            }`}
          >
            {doc.ai_tag}
          </span>

          <span className="text-muted-foreground">{doc.ai_confidence}%</span>

          <span className="text-muted-foreground">Human:</span>

          <span
            className={`px-3 py-1 rounded-full border text-sm font-medium ${
              tagStyles[doc.human_tag || "Untagged"] || tagStyles.Untagged
            }`}
          >
            {doc.human_tag || "Untagged"}
          </span>
        </div>

        <div className="text-cyan-100/80 italic text-sm leading-7">
          AI: "{doc.ai_summary || doc.content}"
        </div>
      </div>

      <div className="px-5 py-4 border-t border-border flex flex-wrap gap-2">
        {TAGS.map((tag) => {
          const isSelected = doc.human_tag === tag;

          return (
            <button
              key={tag}
              type="button"
              onClick={() => handleTagClick(tag)}
              className={`px-4 py-2 rounded-xl border text-sm transition ${
                isSelected
                  ? `${tagStyles[tag]} border-current`
                  : "border-border text-muted-foreground hover:text-foreground hover:bg-muted/30"
              }`}
            >
              {isSelected ? "✓ " : ""}
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}
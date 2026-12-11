import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function AiDisclaimer({ className }: { className?: string }) {
  return (
    <div
      role="note"
      className={cn(
        "flex gap-2.5 rounded-lg bg-warning-soft px-3 py-2.5 text-xs leading-relaxed text-warning",
        className,
      )}
    >
      <ShieldAlert className="mt-0.5 size-4 shrink-0" />
      <p>
        <strong className="font-semibold">Responsible AI notice:</strong> This content is
        AI-generated and may be inaccurate, incomplete or biased. Review, fact-check and edit it
        before sending or acting on it. Don't enter confidential, personal or sensitive company
        information. You remain responsible for the final result.
      </p>
    </div>
  );
}

import { useState, type FormEvent, type ReactNode } from "react";
import {
  Check,
  Copy,
  Eye,
  FlaskConical,
  Loader2,
  Pencil,
  RefreshCw,
  Sparkles,
  Square,
  Trash2,
  Wand2,
} from "lucide-react";
import { toast } from "sonner";
import { AiDisclaimer } from "@/components/ai-disclaimer";
import { Markdown } from "@/components/markdown";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAiStream } from "@/hooks/use-ai-stream";
import type { AssistRequest } from "@/lib/assist-schema";
import type { ToolInfo } from "@/lib/tools";

export function PageHeader({ tool }: { tool: ToolInfo }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
        <tool.icon className="size-5" />
      </span>
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">{tool.title}</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">{tool.description}</p>
      </div>
    </div>
  );
}

export function PromptDesign({ tool }: { tool: ToolInfo }) {
  return (
    <details className="group rounded-lg border bg-muted/40 text-sm">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2.5 font-medium text-muted-foreground hover:text-foreground">
        <FlaskConical className="size-4" />
        How the prompt for this tool is designed
        <span className="ml-auto text-xs group-open:hidden">Show</span>
        <span className="ml-auto hidden text-xs group-open:inline">Hide</span>
      </summary>
      <dl className="space-y-2 border-t px-3 py-3">
        {tool.promptDesign.map((p) => (
          <div key={p.label} className="grid gap-0.5 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-3">
            <dt className="font-semibold text-foreground">{p.label}</dt>
            <dd className="text-muted-foreground">{p.detail}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

export function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={htmlFor} className="text-sm font-semibold">
          {label}
        </label>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

export function ToolWorkspace({
  tool,
  children,
  canSubmit,
  getPayload,
  onExample,
  submitLabel,
  defaultMode = "preview",
}: {
  tool: ToolInfo;
  children: ReactNode;
  canSubmit: boolean;
  getPayload: () => AssistRequest;
  onExample: () => void;
  submitLabel: string;
  defaultMode?: "preview" | "edit";
}) {
  const { status, error, run, stop, reset } = useAiStream();
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"preview" | "edit">(defaultMode);
  const [copied, setCopied] = useState(false);
  const streaming = status === "streaming";

  const generate = () => {
    setOutput("");
    setMode(defaultMode);
    void run(getPayload(), setOutput);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (canSubmit && !streaming) generate();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Couldn't copy. Select the text and copy it manually.");
    }
  };

  const clear = () => {
    reset();
    setOutput("");
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-5 p-4 sm:p-6 lg:p-8">
      <PageHeader tool={tool} />

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section aria-label="Input" className="rounded-xl border bg-card shadow-card">
          <div className="flex items-center justify-between gap-2 border-b px-4 py-3 sm:px-5">
            <h2 className="text-sm font-bold tracking-wide uppercase text-muted-foreground">Input</h2>
            <Button type="button" variant="ghost" size="sm" onClick={onExample}>
              <Wand2 /> Try an example
            </Button>
          </div>
          <form onSubmit={onSubmit} className="space-y-4 p-4 sm:p-5">
            {children}
            <Button type="submit" size="lg" className="w-full" disabled={!canSubmit || streaming}>
              {streaming ? <Loader2 className="animate-spin" /> : <Sparkles />}
              {streaming ? "Generating…" : submitLabel}
            </Button>
            <PromptDesign tool={tool} />
          </form>
        </section>

        <section aria-label="Output" className="rounded-xl border bg-card shadow-card">
          <div className="flex min-h-13 flex-wrap items-center justify-between gap-2 border-b px-4 py-2 sm:px-5">
            <h2 className="text-sm font-bold tracking-wide uppercase text-muted-foreground">
              AI output
            </h2>
            <div className="flex flex-wrap items-center gap-1">
              {streaming && (
                <Button type="button" variant="outline" size="sm" onClick={stop}>
                  <Square /> Stop
                </Button>
              )}
              {!streaming && output && (
                <>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setMode(mode === "edit" ? "preview" : "edit")}
                  >
                    {mode === "edit" ? <Eye /> : <Pencil />}
                    {mode === "edit" ? "Preview" : "Edit"}
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={copy}>
                    {copied ? <Check /> : <Copy />} Copy
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={generate}
                    disabled={!canSubmit}
                  >
                    <RefreshCw /> Regenerate
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={clear} aria-label="Clear output">
                    <Trash2 />
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="space-y-4 p-4 sm:p-5">
            {error && (
              <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive">
                {error}
              </div>
            )}

            {!output && !streaming && !error && (
              <div className="flex min-h-64 flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 text-center">
                <tool.icon className="size-8 text-muted-foreground/50" />
                <p className="text-sm font-medium">Your result will appear here</p>
                <p className="max-w-xs text-xs text-muted-foreground">
                  Fill in the input and generate. You can edit the result afterwards.
                </p>
              </div>
            )}

            {!output && streaming && (
              <div className="flex min-h-64 items-center justify-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" /> Thinking…
              </div>
            )}

            {output &&
              (mode === "edit" && !streaming ? (
                <Textarea
                  aria-label="Edit AI output"
                  value={output}
                  onChange={(e) => setOutput(e.target.value)}
                  className="min-h-[32rem] text-sm leading-relaxed"
                />
              ) : mode === "edit" ? (
                <pre className="min-h-64 font-sans text-sm leading-relaxed whitespace-pre-wrap">{output}</pre>
              ) : (
                <div className="min-h-64">
                  <Markdown>{output}</Markdown>
                </div>
              ))}

            <AiDisclaimer />
          </div>
        </section>
      </div>
    </div>
  );
}

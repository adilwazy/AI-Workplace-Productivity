import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, Check, Copy, Loader2, Pencil, RotateCcw, Sparkles, Square } from "lucide-react";
import { toast } from "sonner";
import { Markdown } from "@/components/markdown";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAiStream } from "@/hooks/use-ai-stream";
import { getTool, pageHead } from "@/lib/tools";
import { cn } from "@/lib/utils";

const tool = getTool("chat");

export const Route = createFileRoute("/chat")({
  head: () => pageHead(tool.title, tool.description),
  component: ChatPage,
});

type Message = { id: number; role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "How do I give constructive feedback to a colleague who misses deadlines?",
  "Write an agenda for a 30-minute project kickoff meeting",
  "Help me say no to extra work without sounding unhelpful",
  "Explain OKRs with a simple example for a sales team",
];

function ChatPage() {
  const { status, error, run, stop, reset } = useAiStream();
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const nextId = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);
  const streaming = status === "streaming";

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, status]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || streaming) return;
    setEditingId(null);
    const userMsg: Message = { id: nextId.current++, role: "user", content };
    const replyId = nextId.current++;
    const history = [...messages.filter((m) => m.content.trim()), userMsg];
    setMessages([...history, { id: replyId, role: "assistant", content: "" }]);
    setDraft("");
    const result = await run(
      { tool: "chat", messages: history.slice(-40).map(({ role, content: c }) => ({ role, content: c })) },
      (t) => setMessages((prev) => prev.map((m) => (m.id === replyId ? { ...m, content: t } : m))),
    );
    if (!result.text) setMessages((prev) => prev.filter((m) => m.id !== replyId));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void send(draft);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send(draft);
    }
  };

  const copy = async (m: Message) => {
    try {
      await navigator.clipboard.writeText(m.content);
      setCopiedId(m.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      toast.error("Couldn't copy. Select the text and copy it manually.");
    }
  };

  const newChat = () => {
    reset();
    setMessages([]);
    setEditingId(null);
  };

  return (
    <div className="mx-auto flex h-[calc(100svh-3.5rem)] w-full max-w-3xl flex-col px-4 sm:px-6">
      <div className="flex items-center justify-between gap-3 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <tool.icon className="size-5" />
          </span>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold tracking-tight">{tool.title}</h1>
            <p className="truncate text-xs text-muted-foreground">{tool.description}</p>
          </div>
        </div>
        {messages.length > 0 && (
          <Button variant="outline" size="sm" onClick={newChat} className="shrink-0">
            <RotateCcw /> New chat
          </Button>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto" aria-live="polite">
        {messages.length === 0 ? (
          <div className="flex min-h-full flex-col items-center justify-center py-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-primary-glow text-primary-foreground">
              <Sparkles className="size-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold tracking-tight">How can I help at work today?</h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Ask about writing, planning, communication or problem solving — or start with one of
              these.
            </p>
            <div className="mt-6 grid w-full gap-2 sm:grid-cols-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void send(s)}
                  className="cursor-pointer rounded-xl border bg-card p-3 text-left text-sm transition-colors hover:border-primary/40 hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <ul className="space-y-4 pb-4">
            {messages.map((m, i) => {
              const isLast = i === messages.length - 1;
              const busy = streaming && isLast;
              return (
                <li key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                  {m.role === "user" ? (
                    <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm whitespace-pre-wrap text-primary-foreground [overflow-wrap:anywhere]">
                      {m.content}
                    </div>
                  ) : (
                    <div className="w-full min-w-0 sm:max-w-[92%]">
                      <div className="rounded-2xl rounded-bl-md border bg-card px-4 py-3 shadow-card">
                        {!m.content ? (
                          <span className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Loader2 className="size-4 animate-spin" /> Thinking…
                          </span>
                        ) : editingId === m.id ? (
                          <Textarea
                            aria-label="Edit reply"
                            value={m.content}
                            onChange={(e) =>
                              setMessages((prev) =>
                                prev.map((x) => (x.id === m.id ? { ...x, content: e.target.value } : x)),
                              )
                            }
                            className="min-h-48 font-mono text-sm"
                          />
                        ) : (
                          <Markdown>{m.content}</Markdown>
                        )}
                      </div>
                      {m.content && !busy && (
                        <div className="mt-1 flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-muted-foreground" onClick={() => void copy(m)}>
                            {copiedId === m.id ? <Check /> : <Copy />} Copy
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2 text-xs text-muted-foreground"
                            onClick={() => setEditingId(editingId === m.id ? null : m.id)}
                          >
                            {editingId === m.id ? <Check /> : <Pencil />}
                            {editingId === m.id ? "Done" : "Edit"}
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {error && (
          <div role="alert" className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive">
            {error}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="pt-2 pb-3">
        <form
          onSubmit={onSubmit}
          className="flex items-end gap-2 rounded-2xl border bg-card p-2 shadow-card focus-within:ring-2 focus-within:ring-ring"
        >
          <Textarea
            aria-label="Message"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask the assistant anything about work…"
            rows={1}
            maxLength={8000}
            className="max-h-40 min-h-10 flex-1 resize-none border-0 bg-transparent shadow-none [field-sizing:content] focus-visible:ring-0"
          />
          {streaming ? (
            <Button type="button" size="icon" variant="outline" onClick={stop} aria-label="Stop" className="shrink-0 rounded-xl">
              <Square />
            </Button>
          ) : (
            <Button type="submit" size="icon" disabled={!draft.trim()} aria-label="Send" className="shrink-0 rounded-xl">
              <ArrowUp />
            </Button>
          )}
        </form>
        <p className="mt-2 text-center text-[11px] leading-snug text-muted-foreground">
          <strong className="font-semibold">Responsible AI notice:</strong> answers are AI-generated
          and can be wrong. Check important facts and don't share confidential or personal data.
        </p>
      </div>
    </div>
  );
}

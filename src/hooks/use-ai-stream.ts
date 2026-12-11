import { useCallback, useEffect, useRef, useState } from "react";
import { STREAM_ERROR_MARK, type AssistRequest } from "@/lib/assist-schema";

export type StreamStatus = "idle" | "streaming" | "done" | "error";

const GENERIC = "Something went wrong while contacting the assistant. Please try again.";

class AssistError extends Error {}

export function useAiStream() {
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const run = useCallback(async (payload: AssistRequest, onText: (text: string) => void) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setStatus("streaming");
    setError(null);
    let visible = "";
    try {
      const res = await fetch("/api/assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        let message = GENERIC;
        try {
          const json = (await res.json()) as { error?: string };
          if (json.error) message = json.error;
        } catch {
          // keep the generic message
        }
        throw new AssistError(message);
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        full += decoder.decode(value, { stream: true });
        const mark = full.indexOf(STREAM_ERROR_MARK);
        visible = mark >= 0 ? full.slice(0, mark) : full;
        onText(visible);
      }
      const mark = full.indexOf(STREAM_ERROR_MARK);
      if (mark >= 0) throw new AssistError(full.slice(mark + 1) || GENERIC);
      if (!visible.trim()) throw new AssistError("The assistant returned an empty answer. Please try again.");
      setStatus("done");
      return { ok: true, text: visible };
    } catch (err) {
      if (controller.signal.aborted) {
        setStatus(visible ? "done" : "idle");
        return { ok: Boolean(visible), text: visible };
      }
      setError(err instanceof AssistError ? err.message : GENERIC);
      setStatus("error");
      return { ok: false, text: visible };
    }
  }, []);

  const stop = useCallback(() => abortRef.current?.abort(), []);
  const reset = useCallback(() => {
    abortRef.current?.abort();
    setStatus("idle");
    setError(null);
  }, []);

  return { status, error, run, stop, reset };
}

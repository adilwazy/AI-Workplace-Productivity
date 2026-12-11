import { createFileRoute } from "@tanstack/react-router";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { STREAM_ERROR_MARK, assistSchema } from "@/lib/assist-schema";
import { buildPrompt } from "@/lib/prompts.server";

function friendlyError(error: unknown): string {
  if (error instanceof GatewayError) {
    console.error("AI request failed", JSON.stringify(error.toJSON()));
    if (error.code === "payment_required")
      return "The AI credits for this workspace have run out. Add credits, then try again.";
    if (error.code === "rate_limited")
      return "The assistant is handling a lot of requests. Please wait a moment and try again.";
    if (error.code === "cancelled") return "The request was stopped.";
  } else {
    console.error("AI request failed", error);
  }
  return "The assistant couldn't finish this request. Please try again.";
}

export const Route = createFileRoute("/api/assist")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "The request could not be read." }, { status: 400 });
        }
        const parsed = assistSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json(
            { error: "Some of the input is missing or too long. Please check it and try again." },
            { status: 400 },
          );
        }

        const prompt = buildPrompt(parsed.data);
        let events;
        try {
          events = await streamResponse(
            {
              model: "openai/gpt-6-astra",
              instructions: prompt.instructions,
              input: prompt.input,
            },
            { signal: request.signal },
          );
        } catch (error) {
          const status = error instanceof GatewayError ? (error.httpStatus ?? 502) : 500;
          return Response.json({ error: friendlyError(error) }, { status });
        }

        const encoder = new TextEncoder();
        const stream = new ReadableStream<Uint8Array>({
          async start(controller) {
            try {
              for await (const event of events) {
                if (event.type === "response.output_text.delta") {
                  controller.enqueue(encoder.encode(event.delta));
                }
              }
            } catch (error) {
              if (!request.signal.aborted) {
                controller.enqueue(encoder.encode(STREAM_ERROR_MARK + friendlyError(error)));
              }
            } finally {
              try {
                controller.close();
              } catch {
                // already closed by a disconnect
              }
            }
          },
        });

        return new Response(stream, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Accel-Buffering": "no",
          },
        });
      },
    },
  },
});

import { z } from "zod";

const short = (max: number) => z.string().trim().max(max);

export const assistSchema = z.discriminatedUnion("tool", [
  z.object({
    tool: z.literal("email"),
    purpose: short(2000).min(3),
    recipient: short(200),
    sender: short(200),
    tone: z.enum(["formal", "friendly", "persuasive"]),
    length: z.enum(["short", "medium", "detailed"]),
    keyPoints: short(4000),
  }),
  z.object({
    tool: z.literal("meeting"),
    notes: short(30000).min(20),
    focus: short(500),
  }),
  z.object({
    tool: z.literal("planner"),
    tasks: short(8000).min(3),
    horizon: z.enum(["daily", "weekly"]),
    workStart: short(10),
    workEnd: short(10),
    constraints: short(2000),
    today: short(60),
  }),
  z.object({
    tool: z.literal("research"),
    topic: short(500),
    source: short(30000),
    depth: z.enum(["brief", "standard", "deep"]),
    audience: short(200),
  }),
  z.object({
    tool: z.literal("chat"),
    messages: z
      .array(
        z.object({
          role: z.enum(["user", "assistant"]),
          content: z.string().max(12000),
        }),
      )
      .min(1)
      .max(60),
  }),
]);

export type AssistRequest = z.infer<typeof assistSchema>;

/** Separates streamed text from a trailing error message. */
export const STREAM_ERROR_MARK = "\u001e";

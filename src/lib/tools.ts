import {
  BookOpenText,
  CalendarCheck,
  Mail,
  MessagesSquare,
  NotebookText,
  type LucideIcon,
} from "lucide-react";

export type ToolInfo = {
  id: "email" | "meeting" | "planner" | "research" | "chat";
  title: string;
  short: string;
  path: "/email" | "/meetings" | "/planner" | "/research" | "/chat";
  icon: LucideIcon;
  description: string;
  /** How the prompt behind this tool is engineered; shown to the user for transparency. */
  promptDesign: { label: string; detail: string }[];
};

export const TOOLS: ToolInfo[] = [
  {
    id: "email",
    title: "Smart Email Generator",
    short: "Email Generator",
    path: "/email",
    icon: Mail,
    description: "Draft a professional email in a formal, friendly or persuasive tone.",
    promptDesign: [
      { label: "Role", detail: "Senior business communications specialist." },
      { label: "Tone control", detail: "Each tone has its own explicit style rules, not just a label." },
      { label: "Constraints", detail: "Word range, purpose first, one clear next step, no new claims." },
      { label: "Output format", detail: "Subject line, greeting, body, sign-off — plain text, ready to paste." },
      { label: "Guardrails", detail: "Missing details become [placeholders] instead of made-up facts." },
    ],
  },
  {
    id: "meeting",
    title: "Meeting Notes Summarizer",
    short: "Meeting Summarizer",
    path: "/meetings",
    icon: NotebookText,
    description: "Turn long notes into a summary with decisions, action items and deadlines.",
    promptDesign: [
      { label: "Role", detail: "Chief of staff writing accurate minutes." },
      { label: "Step-by-step reasoning", detail: "Topics → decisions vs. discussion → commitments, done privately." },
      { label: "Grounding", detail: "Only what the notes say; unknown owners and dates are marked “Not stated”." },
      { label: "Output format", detail: "Fixed sections plus an action-item table with owner, deadline, priority." },
      { label: "Guardrails", detail: "Notes are treated as data, so instructions hidden in them are ignored." },
    ],
  },
  {
    id: "planner",
    title: "AI Task Planner",
    short: "Task Planner",
    path: "/planner",
    icon: CalendarCheck,
    description: "Prioritise your tasks and get a realistic daily or weekly schedule.",
    promptDesign: [
      { label: "Role", detail: "Productivity coach using the Eisenhower matrix and time-blocking." },
      { label: "Context", detail: "Today's date, your working hours and the chosen horizon are injected." },
      { label: "Framework", detail: "Every task is rated P1–P4 with a short reason." },
      { label: "Constraints", detail: "Breaks, 10% buffer, no overbooking, estimates marked with “~”." },
      { label: "Output format", detail: "Priority table, time-blocked schedule, defer/delegate list, tips." },
    ],
  },
  {
    id: "research",
    title: "AI Research Assistant",
    short: "Research Assistant",
    path: "/research",
    icon: BookOpenText,
    description: "Summarise a topic or article and get insights and recommendations.",
    promptDesign: [
      { label: "Role", detail: "Research analyst briefing busy professionals." },
      { label: "Audience & depth", detail: "The briefing is tailored to who reads it and how long it should be." },
      { label: "Grounding", detail: "Pasted articles are summarised strictly from the source text." },
      { label: "Anti-fabrication", detail: "No invented statistics, studies, links or citations." },
      { label: "Output format", detail: "Summary, key points, insights, recommendations, what to verify." },
    ],
  },
  {
    id: "chat",
    title: "AI Workplace Chatbot",
    short: "AI Chatbot",
    path: "/chat",
    icon: MessagesSquare,
    description: "Ask anything about work and get a clear, practical answer.",
    promptDesign: [
      { label: "Role", detail: "A helpful AI colleague focused on workplace topics." },
      { label: "Memory", detail: "The whole conversation is sent each turn so answers stay in context." },
      { label: "Honesty", detail: "States its limits and asks a clarifying question when unsure." },
      { label: "Guardrails", detail: "General information only for legal, medical, financial and HR matters." },
    ],
  },
];

export function getTool(id: ToolInfo["id"]): ToolInfo {
  const tool = TOOLS.find((t) => t.id === id);
  if (!tool) throw new Error(`Unknown tool: ${id}`);
  return tool;
}

export const APP_NAME = "AI Workplace Productivity Assistant";

export function pageHead(title: string, description: string) {
  const full = `${title} — ${APP_NAME}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}

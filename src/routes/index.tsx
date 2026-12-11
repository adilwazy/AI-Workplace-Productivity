import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, FileCheck2, Lock, PencilLine, Scale, Send, Sparkles } from "lucide-react";
import { AiDisclaimer } from "@/components/ai-disclaimer";
import { TOOLS, pageHead } from "@/lib/tools";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Dashboard",
      "One workspace for the routine parts of your job: emails, meeting minutes, schedules, research briefings and an AI assistant.",
    ),
  component: Index,
});

const STEPS = [
  { icon: PencilLine, title: "Describe the task", text: "Fill in a short, guided form — no prompt writing needed." },
  { icon: Sparkles, title: "AI drafts it", text: "A structured prompt turns your input into a consistent, well-formatted result." },
  { icon: Send, title: "Review, edit, use", text: "Every result is editable. You check it, adjust it and stay in control." },
];

const PRINCIPLES = [
  { icon: Eye, title: "Transparent", text: "Every tool shows how its prompt is designed, and all AI content is labelled." },
  { icon: FileCheck2, title: "Human in the loop", text: "Nothing is sent or scheduled for you. You review and edit every output." },
  { icon: Lock, title: "Privacy first", text: "Don't enter confidential or personal data. Nothing you type is saved by this app." },
  { icon: Scale, title: "Honest and fair", text: "The AI is told not to invent facts and to keep language inclusive and respectful." },
];

function Index() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 p-4 sm:p-6 lg:p-8">
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-primary to-primary-glow p-6 text-primary-foreground shadow-card sm:p-10">
        <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-semibold">
          <Sparkles className="size-3.5" /> Five AI tools, one workspace
        </p>
        <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
          Get the routine work done in minutes, not hours.
        </h1>
        <p className="mt-3 max-w-xl text-sm text-primary-foreground/85 sm:text-base">
          Draft emails, turn meeting notes into action items, plan your week, brief yourself on any
          topic, or just ask the assistant.
        </p>
        <Link
          to="/chat"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-4 py-2.5 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
        >
          Ask the assistant <ArrowRight className="size-4" />
        </Link>
      </section>

      <section aria-labelledby="tools-heading" className="space-y-4">
        <h2 id="tools-heading" className="text-lg font-bold tracking-tight">
          What would you like to do?
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.id}
              to={tool.path}
              className="group flex flex-col rounded-xl border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <tool.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-bold">{tool.title}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{tool.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Open tool
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="how-heading" className="space-y-4">
        <h2 id="how-heading" className="text-lg font-bold tracking-tight">
          How it works
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-3 rounded-xl border bg-card p-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="flex items-center gap-1.5 font-semibold">
                  <step.icon className="size-4 text-primary" /> {step.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="rai-heading" className="space-y-4 rounded-2xl border bg-card p-5 shadow-card sm:p-7">
        <div>
          <h2 id="rai-heading" className="text-lg font-bold tracking-tight">
            Responsible AI
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            This assistant supports your judgement — it doesn't replace it.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p) => (
            <div key={p.title}>
              <p.icon className="size-5 text-primary" />
              <h3 className="mt-2 text-sm font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
        <AiDisclaimer />
      </section>
    </div>
  );
}

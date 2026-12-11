import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Segmented } from "@/components/segmented";
import { Field, ToolWorkspace } from "@/components/tool-workspace";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getTool, pageHead } from "@/lib/tools";

const tool = getTool("research");

export const Route = createFileRoute("/research")({
  head: () => pageHead(tool.title, tool.description),
  component: ResearchPage,
});

type Depth = "brief" | "standard" | "deep";

function ResearchPage() {
  const [topic, setTopic] = useState("");
  const [source, setSource] = useState("");
  const [audience, setAudience] = useState("");
  const [depth, setDepth] = useState<Depth>("standard");

  return (
    <ToolWorkspace
      tool={tool}
      submitLabel="Research this"
      canSubmit={topic.trim().length >= 3 || source.trim().length >= 50}
      getPayload={() => ({ tool: "research", topic, source, audience, depth })}
      onExample={() => {
        setTopic("Should a 40-person company move to a four-day work week?");
        setSource("");
        setAudience("HR manager preparing a proposal for the leadership team");
        setDepth("standard");
      }}
    >
      <Field label="Topic or question" htmlFor="topic">
        <Input
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. Benefits and risks of remote onboarding"
          maxLength={500}
        />
      </Field>
      <Field label="Article or text to summarise" htmlFor="source" hint="Optional">
        <Textarea
          id="source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          placeholder="Paste an article, report or document. Leave empty to research the topic only."
          className="min-h-40"
          maxLength={30000}
        />
      </Field>
      <Field label="Who is it for?" htmlFor="audience" hint="Optional">
        <Input
          id="audience"
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          placeholder="e.g. Sales team, senior leadership, new starters"
          maxLength={200}
        />
      </Field>
      <Field label="Depth">
        <Segmented
          label="Depth"
          value={depth}
          onChange={setDepth}
          options={[
            { value: "brief", label: "Brief" },
            { value: "standard", label: "Standard" },
            { value: "deep", label: "In-depth" },
          ]}
        />
      </Field>
    </ToolWorkspace>
  );
}

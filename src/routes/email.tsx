import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Segmented } from "@/components/segmented";
import { Field, ToolWorkspace } from "@/components/tool-workspace";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getTool, pageHead } from "@/lib/tools";

const tool = getTool("email");

export const Route = createFileRoute("/email")({
  head: () => pageHead(tool.title, tool.description),
  component: EmailPage,
});

type Tone = "formal" | "friendly" | "persuasive";
type Length = "short" | "medium" | "detailed";

function EmailPage() {
  const [purpose, setPurpose] = useState("");
  const [recipient, setRecipient] = useState("");
  const [sender, setSender] = useState("");
  const [keyPoints, setKeyPoints] = useState("");
  const [tone, setTone] = useState<Tone>("formal");
  const [length, setLength] = useState<Length>("medium");

  return (
    <ToolWorkspace
      tool={tool}
      defaultMode="edit"
      submitLabel="Generate email"
      canSubmit={purpose.trim().length >= 3}
      getPayload={() => ({ tool: "email", purpose, recipient, sender, keyPoints, tone, length })}
      onExample={() => {
        setPurpose("Ask a client to approve a two-week extension to the website redesign project");
        setRecipient("Thandi Mokoena, Marketing Director at Greenleaf Foods");
        setSender("Alex Naidoo, Project Manager");
        setKeyPoints(
          "- Original deadline: 30 January\n- New proposed deadline: 13 February\n- Reason: extra accessibility testing requested by their team\n- No change to the budget\n- Need approval by Friday",
        );
        setTone("persuasive");
        setLength("medium");
      }}
    >
      <Field label="What is the email about?" htmlFor="purpose">
        <Textarea
          id="purpose"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="e.g. Follow up on last week's proposal and ask for a decision"
          rows={3}
          maxLength={2000}
          required
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="To" htmlFor="recipient" hint="Optional">
          <Input
            id="recipient"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Name and role"
            maxLength={200}
          />
        </Field>
        <Field label="From" htmlFor="sender" hint="Optional">
          <Input
            id="sender"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder="Your name and role"
            maxLength={200}
          />
        </Field>
      </div>
      <Field label="Key points to include" htmlFor="points" hint="Optional">
        <Textarea
          id="points"
          value={keyPoints}
          onChange={(e) => setKeyPoints(e.target.value)}
          placeholder="One point per line: dates, amounts, requests…"
          rows={4}
          maxLength={4000}
        />
      </Field>
      <Field label="Tone">
        <Segmented
          label="Tone"
          value={tone}
          onChange={setTone}
          options={[
            { value: "formal", label: "Formal" },
            { value: "friendly", label: "Friendly" },
            { value: "persuasive", label: "Persuasive" },
          ]}
        />
      </Field>
      <Field label="Length">
        <Segmented
          label="Length"
          value={length}
          onChange={setLength}
          options={[
            { value: "short", label: "Short" },
            { value: "medium", label: "Medium" },
            { value: "detailed", label: "Detailed" },
          ]}
        />
      </Field>
    </ToolWorkspace>
  );
}

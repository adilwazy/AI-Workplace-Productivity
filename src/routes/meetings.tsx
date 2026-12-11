import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Field, ToolWorkspace } from "@/components/tool-workspace";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getTool, pageHead } from "@/lib/tools";

const tool = getTool("meeting");

export const Route = createFileRoute("/meetings")({
  head: () => pageHead(tool.title, tool.description),
  component: MeetingsPage,
});

const EXAMPLE = `Q1 product launch sync — Tuesday 14 Jan
Attendees: Sipho (Product), Lerato (Marketing), Dan (Engineering), Aisha (Support)

Sipho opened by saying the launch date is still 3 March but beta feedback is mixed. Dan said the login bug is fixed, but the export feature is slow with large files and needs about two more weeks. Long discussion on whether to ship without export. Lerato worried because export is in all the marketing copy. Agreed in the end: ship on 3 March WITH export, but limit it to files under 50MB at launch.

Lerato needs final screenshots for the landing page — Dan will send them by 24 Jan. Lerato to update the launch copy to mention the 50MB limit, due 31 Jan. Aisha asked who is writing the help-centre articles; nobody was sure. Aisha said she can do it if she gets a product walkthrough — Sipho will book that this week.

Budget: Lerato asked for an extra R40k for paid social. Sipho said he needs to check with finance, no decision yet.

Pricing was mentioned briefly — Sipho thinks we should revisit the Pro tier price, but we ran out of time. Next sync is 28 Jan.`;

function MeetingsPage() {
  const [notes, setNotes] = useState("");
  const [focus, setFocus] = useState("");

  return (
    <ToolWorkspace
      tool={tool}
      submitLabel="Summarise notes"
      canSubmit={notes.trim().length >= 20}
      getPayload={() => ({ tool: "meeting", notes, focus })}
      onExample={() => {
        setNotes(EXAMPLE);
        setFocus("");
      }}
    >
      <Field label="Meeting notes or transcript" htmlFor="notes" hint={`${notes.length.toLocaleString()} / 30,000`}>
        <Textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Paste your raw notes or transcript here…"
          className="min-h-72"
          maxLength={30000}
          required
        />
      </Field>
      <Field label="Anything to focus on?" htmlFor="focus" hint="Optional">
        <Input
          id="focus"
          value={focus}
          onChange={(e) => setFocus(e.target.value)}
          placeholder="e.g. Only what the marketing team needs to do"
          maxLength={500}
        />
      </Field>
    </ToolWorkspace>
  );
}

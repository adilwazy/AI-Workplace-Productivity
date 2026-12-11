import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Segmented } from "@/components/segmented";
import { Field, ToolWorkspace } from "@/components/tool-workspace";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getTool, pageHead } from "@/lib/tools";

const tool = getTool("planner");

export const Route = createFileRoute("/planner")({
  head: () => pageHead(tool.title, tool.description),
  component: PlannerPage,
});

type Horizon = "daily" | "weekly";

function PlannerPage() {
  const [tasks, setTasks] = useState("");
  const [horizon, setHorizon] = useState<Horizon>("daily");
  const [workStart, setWorkStart] = useState("09:00");
  const [workEnd, setWorkEnd] = useState("17:00");
  const [constraints, setConstraints] = useState("");

  return (
    <ToolWorkspace
      tool={tool}
      submitLabel={horizon === "daily" ? "Plan my day" : "Plan my week"}
      canSubmit={tasks.trim().length >= 3}
      getPayload={() => ({
        tool: "planner",
        tasks,
        horizon,
        workStart,
        workEnd,
        constraints,
        today: new Date().toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      })}
      onExample={() => {
        setTasks(
          "Finish Q1 budget report — due tomorrow 12:00, about 3 hours\nPrepare slides for Thursday client pitch\nReply to 15 customer emails\nReview Thabo's pull request (30 min)\nBook flights for the Cape Town conference\n1:1 with manager\nUpdate team wiki onboarding page\nInterview candidate for analyst role (1 hour)",
        );
        setHorizon("daily");
        setWorkStart("08:30");
        setWorkEnd("17:00");
        setConstraints("Team stand-up 09:30–09:45. 1:1 with manager is fixed at 14:00. I focus best in the morning.");
      }}
    >
      <Field label="Your tasks" htmlFor="tasks" hint="One per line">
        <Textarea
          id="tasks"
          value={tasks}
          onChange={(e) => setTasks(e.target.value)}
          placeholder={"Add deadlines or durations if you know them, e.g.\nSend invoice to client — due today\nDraft project plan (2 hours)"}
          className="min-h-48"
          maxLength={8000}
          required
        />
      </Field>
      <Field label="Plan for">
        <Segmented
          label="Plan for"
          value={horizon}
          onChange={setHorizon}
          options={[
            { value: "daily", label: "Today" },
            { value: "weekly", label: "This week" },
          ]}
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Work starts" htmlFor="start">
          <Input id="start" type="time" value={workStart} onChange={(e) => setWorkStart(e.target.value)} />
        </Field>
        <Field label="Work ends" htmlFor="end">
          <Input id="end" type="time" value={workEnd} onChange={(e) => setWorkEnd(e.target.value)} />
        </Field>
      </div>
      <Field label="Fixed meetings or preferences" htmlFor="constraints" hint="Optional">
        <Textarea
          id="constraints"
          value={constraints}
          onChange={(e) => setConstraints(e.target.value)}
          placeholder="e.g. Stand-up at 09:30, no meetings on Friday afternoon"
          rows={3}
          maxLength={2000}
        />
      </Field>
    </ToolWorkspace>
  );
}

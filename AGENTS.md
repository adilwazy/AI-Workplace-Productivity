<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All AI calls go through the single streaming route `src/routes/api/assist.ts`; it returns plain text, with a trailing `STREAM_ERROR_MARK` + message on mid-stream failure. Why: one place for validation, model choice and error wording.
- Prompts live only in `src/lib/prompts.server.ts` and follow Role → Context → Task → Rules → Output format → Responsible use, with user text wrapped in tags. Why: the browser sends form fields, never prompt text, so prompts can't be tampered with.
- Request shapes are defined once in `src/lib/assist-schema.ts` (zod) and shared by client and server. Why: keeps limits and types in sync.
- The form tools render through `ToolWorkspace` (`src/components/tool-workspace.tsx`); tool names, paths and prompt-design notes come from `src/lib/tools.ts`. Why: sidebar, dashboard and pages stay consistent.
- Every screen that shows AI output must show the Responsible AI notice. Why: project requirement.
- The app has exactly three tools (email, planner, research), no chat or meeting tool and no sign-in; `/api/assist` accepts only single-shot form requests. Why: the user narrowed the scope.
- Colours come only from the tokens in `src/styles.css` (white surfaces, one brand hue for buttons and selected tabs). Why: the look is a user requirement and must change in one place.

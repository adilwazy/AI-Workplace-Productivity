# AI Workplace Productivity 

AI Workplace Productivity Assistant
A modern, responsive web application that helps professionals save time and organise workplace activities using AI.
The application focuses on exactly three core tools:
Smart Email Generator
AI Task Planner / Scheduler
AI Research Assistant
Important scope note: Meeting Notes Summarizer and AI Chatbot Interface are not part of this version. The application must not include additional productivity tools beyond the three listed above.
1. Project Overview
The AI Workplace Productivity Assistant provides a simple workspace where users can enter information, choose options, and receive AI-generated content. It is designed for professionals who want help writing emails, planning tasks, and researching topics.
Main objectives
Generate clear, professional emails in different tones.
Organise tasks into practical daily or weekly schedules.
Summarise research topics or supplied articles and provide useful insights.
Present AI-generated results in an interface that is easy to understand and edit.
2. Core Features
2.1 Smart Email Generator
Purpose: Help users create professional emails quickly.
Requirements: - Accept an email subject, recipient or audience, and key points. - Support three writing tones: - Formal - Friendly - Persuasive - Generate a clear email with a subject line and message body. - Allow users to edit the generated email. - Provide a copy option so users can copy the final text.
Example use: A professional enters the purpose of an email and selects "Formal". The application generates a suitable business email that the user can review and edit.
2.2 AI Task Planner / Scheduler
Purpose: Help users organise work and prioritise tasks.
Requirements: - Allow users to enter tasks and, where available, deadlines and estimated durations. - Generate a daily or weekly schedule. - Prioritise tasks using factors such as urgency, importance, and deadlines. - Present the schedule in an easy-to-read format. - Allow users to edit the suggested plan.
Example use: A user enters several work tasks and their deadlines. The application suggests an organised schedule, placing high-priority tasks appropriately.
2.3 AI Research Assistant
Purpose: Help users understand information and explore topics.
Requirements: - Accept a research topic, question, or pasted article. - Generate a concise summary. - Identify important points and useful insights. - Provide recommendations or suggested next steps where appropriate. - Clearly distinguish information supplied by the user from AI-generated analysis.
Example use: A user pastes an article or enters a topic. The application produces a summary, key insights, and recommendations for further consideration.
3. User Interface and Design Requirements
The interface should look like a clean, professional SaaS dashboard.
Visual design
Page background: White.
Primary accent colour: Magenta-purple.
Buttons and active tabs: Magenta-purple, with readable contrasting text.
Cards and content areas: White or very light neutral backgrounds.
Typography: Clear, modern, and easy to read.
Layout: Spacious, consistent, and uncluttered.
Use the magenta-purple accent consistently for primary buttons, selected navigation items, highlights, and interactive controls. Maintain accessible colour contrast for text and controls.
Dashboard layout
The application should include:
A dashboard header with the application name.
A sidebar for navigation.
A main content area that displays the selected tool.
Input sections for user instructions and information.
Output sections for AI-generated responses.
Clear loading, success, and error states.
Sidebar navigation
The sidebar should contain only these three tool links:
Smart Email Generator
AI Task Planner
AI Research Assistant
A Dashboard link may be included to return to the overview. Do not add navigation items for meeting notes, a chatbot, or other tools.
Responsive design
The application must work on desktop, tablet, and mobile screens.
On desktop, show the sidebar beside the main content.
On smaller screens, collapse the sidebar into a mobile-friendly menu.
Keep forms, buttons, and output areas usable without horizontal scrolling.
Ensure text and controls remain readable on mobile devices.
4. Login and User Access
Do not require user registration or login.
Users should be able to open the application and use its tools directly.
Do not display sign-in, sign-up, or account-required screens.
Do not make access to the three tools dependent on an account.
If a backend AI service requires a secret API key, keep that key on the server and out of browser code. Do not ask users to enter a private service key into the public interface.
5. AI Prompt Engineering
Use structured prompts so that each tool produces relevant, consistent, and useful results.
Smart Email Generator prompt template
You are a professional workplace communication assistant.

Write an email using the information below.

Purpose: {email_purpose}
Recipient or audience: {recipient}
Key points: {key_points}
Tone: {tone}

Requirements:
- Include a suitable subject line.
- Use clear, professional language.
- Match the selected tone.
- Do not invent facts, dates, promises, or commitments.
- Keep the message focused and easy to understand.
- Return an editable email draft.
AI Task Planner prompt template
You are a workplace productivity and planning assistant.

Create a {planning_period} schedule using the tasks below.

Tasks: {tasks}
Deadlines: {deadlines}
Estimated durations: {durations}
Other constraints: {constraints}

Requirements:
- Prioritise tasks by urgency, importance, and deadlines.
- Create a realistic and practical schedule.
- Identify tasks that may need more information.
- Do not invent deadlines or task details.
- Explain the prioritisation briefly.
- Present the result in an organised format that the user can edit.
AI Research Assistant prompt template
You are a careful research assistant.

Research topic or question: {topic}
User-provided article or information: {source_text}

Requirements:
- Summarise the supplied information or explain the topic clearly.
- Identify the main ideas and useful insights.
- Provide practical recommendations where appropriate.
- Separate established information from interpretation.
- Do not invent facts, quotations, statistics, or sources.
- State when information is uncertain or cannot be verified.
- Suggest what the user could investigate next.
6. Suggested Project Structure
The following is an example structure. Adapt file names to the framework selected for implementation.
ai-workplace-productivity-assistant/
│
├── README.md
├── package.json
├── .env.example
├── .gitignore
│
├── public/
│   └── assets/
│
└── src/
    ├── components/
    │   ├── DashboardLayout
    │   ├── Sidebar
    │   ├── Header
    │   ├── InputSection
    │   └── OutputSection
    │
    ├── pages/
    │   ├── Dashboard
    │   ├── EmailGenerator
    │   ├── TaskPlanner
    │   └── ResearchAssistant
    │
    ├── services/
    │   └── aiService
    │
    ├── styles/
    │   └── global
    │
    └── main
7. Functional Requirements
Users can open and use the application without logging in.
The dashboard provides navigation to the three core tools.
Each tool accepts relevant user input.
Each tool sends a structured prompt to the AI service.
AI responses appear in a clearly labelled output area.
Users can edit generated content before using it.
Users can copy generated content where appropriate.
The interface provides feedback while a response is being generated.
Errors are explained in plain language, with an option to try again.
The layout adapts to desktop and mobile screen sizes.
8. Responsible AI Disclaimer
Display the following disclaimer in the application, for example in the footer or near AI-generated results:
Responsible AI Notice: AI-generated content may be incomplete, inaccurate, or out of date. Review and verify important information before relying on it or sharing it. Do not submit confidential, sensitive, or personal information unless the application is approved to process it. The user is responsible for reviewing and approving generated emails, schedules, summaries, insights, and recommendations.
The application should also: - Avoid presenting generated content as guaranteed fact. - Make it clear when content has been generated by AI. - Encourage users to verify important claims and research findings. - Avoid requesting unnecessary personal or confidential information. - Handle errors and unavailable AI services safely.
9. Assessment Criteria
The project should demonstrate the following:
Assessment area                     How the application addresses it
Relevance of the problem            Supports common workplace needs: communication, planning, and research.
Prompt engineering                  Uses structured prompts with clear roles, inputs, and output requirements.
Functionality                       Provides three distinct tools with input and editable output sections.
Innovation and creativity           Combines three useful AI productivity tools in one dashboard.
Responsible AI                      Includes a disclaimer, encourages verification, and avoids unsupported claims.
User experience                     Uses a clean white interface, magenta-purple controls, responsive layout, and no-login access.
10. Acceptance Checklist
[ ]
The application is named AI Workplace Productivity Assistant.
[ ]
Only the three specified tools are included.
[ ]
Smart Email Generator supports Formal, Friendly, and Persuasive tones.
[ ]
AI Task Planner generates daily and weekly schedules.
[ ]
AI Task Planner prioritises tasks.
[ ]
AI Research Assistant summarises topics or articles.
[ ]
Research outputs include insights and recommendations where appropriate.
[ ]
The application does not require login or registration.
[ ]
The page background is white.
[ ]
Buttons and active tabs use magenta-purple.
[ ]
The dashboard includes sidebar navigation.
[ ]
The design is responsive on desktop and mobile.
[ ]
Each tool has input and output sections.
[ ]
AI-generated outputs can be edited.
[ ]
A Responsible AI disclaimer is visible.
11. Final Project Description
The AI Workplace Productivity Assistant is a responsive, no-login web application designed to improve workplace productivity through three AI-powered tools: a Smart Email Generator, an AI Task Planner / Scheduler, and an AI Research Assistant. It combines structured prompt engineering with an intuitive dashboard, editable AI outputs, and responsible AI guidance. Its white interface and magenta-purple controls create a consistent, professional user experience across desktop and mobile devices.

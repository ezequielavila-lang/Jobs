# Chill Zone

A planner for students balancing school, work, deadlines, and time to reset.

## Pages

- **Home** — weekly overview, next tasks, Chill Dude, a mood check-in, dark theme toggle, and a Bubble Garden game promo with sharing.
- **Planner** — browse weeks, add or edit tasks, set priorities, and filter by category or status. Add repeating weekly work shifts, include a travel buffer, and see heads-up warnings when school deadlines land on busy shift days.
- **Reset room** — focus timer, guided breathing, Bubble Garden, and a synthesized comedy soundboard, with bonus stars, streak points, and animated pop effects.
- **Toolkit** — planning prompts, copyable scripts, and saveable stress-relief links from the NHS, CDC, and NIMH.
- **Sources & Proof** — survey findings, research links, and a before/after pilot log for tracking task time, missed deadlines, overwhelm, and usefulness. Pilot results are self-reported and are not proof that the app caused a change.
- **Portfolio** — a student-named case study covering the project challenge, product features, design process, and evidence.

## Keyboard shortcuts

- Press **N** outside a text field to add a task.
- Press **/** outside a text field on the Planner to focus task search.

The Bubble Garden share button works on a published site. Local preview links are device-only, so the app asks you to publish before sharing them.

## Preview in VS Code

The easiest preview is the built-in Node server. Open a terminal in this folder and run:

```powershell
npm start
```

Then open `http://127.0.0.1:3000/index.html`. The server uses only Node and does not require Python or extra packages.

This project is set up for Microsoft's **Live Preview** extension (`ms-vscode.live-server`). Open this folder as your VS Code workspace so Live Preview can serve the images, styles, and scripts from the project root.

To start the persistent preview server with request logging:

1. Press **Ctrl+Shift+P** to open the Command Palette.
2. Run **Live Preview: Start Server Logging**. Or choose **Tasks: Run Task**, then **Live Preview: Start Server Logging**.
3. The preview opens at `index.html`. Changes refresh automatically.
4. To stop the server, run **Live Preview: Stop Server** from the Command Palette.

The workspace task is also in `.vscode/tasks.json`; Live Preview's task type starts the persistent server and logs requests in the integrated terminal. The project settings select `index.html` as the preview page.

## Publish online

This project deploys automatically to GitHub Pages whenever changes are pushed to `main`.

1. Push this project to GitHub.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push another commit or run **Deploy Chill Zone to GitHub Pages** from the Actions tab.

GitHub will publish the site at `https://ezequielavila-lang.github.io/Jobs/`.

## Files

Keep `app.css`, `app.js`, and `frenchie-sidekick.png` beside the HTML pages. Tasks, check-ins, shifts, pilot entries, game records, saved resources, and your theme preference save in the browser on that device. The Planner can export tasks and shifts to a JSON backup and restore them later. The Home page includes a weekly review of completed tasks, open tasks, school tasks, and recurring shifts.

Chill Dude can summarize deadlines, split tasks by school/work/life, estimate planned time, suggest a starting order, and add tasks from messages such as “remind me to email my teacher Friday.” It uses built-in rules and your saved planner data; it is not connected to an online AI service.

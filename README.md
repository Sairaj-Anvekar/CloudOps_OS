# CloudOps OS

Personal, local-first project tracker for cloud engineering and DevOps.

## Run locally

Use Node.js 22.15 or newer. From this directory run `npm ci` once, then `npm run dev`. Open [localhost:5173](http://localhost:5173) in the same browser profile each time. If the port is already in use by this project, reuse the existing server.

## Track a project

1. Choose a starter lab, create a project manually, or paste an assignment using **Import JSON**. **Copy JSON schema** gives you the assignment format for your mentor.
2. Use **Checklist** for requirements, verification and cleanup. Completing the first item starts the project. Set its status to **Completed** yourself.
3. Log study sessions from the project or dashboard. The weekly goal uses Monday through Sunday in local time. Edit sessions from the dashboard.
4. Write notes and reflections, then copy your mentor report. Review notes and outputs for private information before sharing a report or exported README. Mentor feedback stays out of both.
5. Open **Topics** to browse folders and write Markdown notes. Download individual files or the whole tree as a ZIP.

## Data and privacy

Data lives in localStorage on the current browser profile, hostname and port. There is no account or cloud sync. The portfolio is a local preview. Avoid recording secrets, credentials or private keys.

Use **Backup & restore** to download a private JSON file before clearing browser data, changing devices or restoring an older backup. Version 3 includes projects, snippets, profile, sessions, goal, topic files and any previously saved skill ratings and mentor notes. Version 2 backups leave learning records unchanged. Legacy project arrays replace projects only.

## Checks

- `npm test` runs the local date, progress and backup tests.
- `npm run lint` runs ESLint.
- `npm run build` checks TypeScript and creates the production build in `dist`.

# Task Management System

A React task management app developed as a frontend assignment. It allows users to maintain a personal task list directly in their browser.

## Features

- Create, edit and delete tasks
- Toggle task completion and filter all, active or completed tasks
- View total and completed task counts
- Switch between dark and light themes
- Persist tasks and theme preferences in browser local storage

## Tech stack

React 19, JavaScript, Vite, CSS and localStorage. No backend or account is required.

## Run locally (macOS)

```bash
git clone https://github.com/koushnaik/SIPASSIGNMENT.git
cd SIPASSIGNMENT
npm ci
npm run dev
```

Open the local Vite URL. Run `npm run build` for the production bundle, `npm run preview` to inspect it and `npm run lint` for lint checks.

## Structure

- `src/App.jsx` — task state, filtering, persistence and application layout
- `src/components/` — task input, list, filters and theme switch
- `src/index.css`, `src/App.css` — styling

Data is stored per browser; clearing website storage deletes saved tasks.

[Portfolio](https://koushnaik.github.io/Portfolio/)

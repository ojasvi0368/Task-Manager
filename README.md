# Plankboard – Task Manager

A kanban-style task board built with **React + Vite**. Tasks are saved in your browser (localStorage).

**Features:** add tasks with priority and due date · move between To do / In progress / Done · double-click a title to edit · search and priority filter · progress bar · overdue highlight · responsive layout.

**Concepts practised:** components and props, `useState`, `useMemo`, custom hook (`useLocalStorage`), controlled forms, lists and keys, lifting state up.

## Run locally
```bash
npm install
npm run dev
```

## Deploy (pick one)
- **Netlify (drag and drop):** run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop
- **Netlify / Vercel (Git):** push to GitHub, import the repo. Settings are already in `netlify.toml` / `vercel.json`.
- **GitHub Pages:** `npm run build`, then publish the `dist` folder (the build uses relative paths, so it works under any sub-path).

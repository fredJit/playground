# Frontend Playground

A small workspace for experimenting with plain HTML, CSS, JavaScript, and TypeScript, plus standalone React and Vue apps. Each example is an independent Vite app, so you can work in the framework you want without changing the others.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Get started

```bash
npm install
npm run dev
```

The default command starts the plain HTML/CSS/TypeScript playground. Vite prints a local URL in the terminal.

## Choose an app

Run one of these from the repository root:

```bash
npm run dev:vanilla  # Plain HTML, CSS, and TypeScript
npm run dev:react    # React + TypeScript
npm run dev:vue      # Vue + TypeScript
```

Stop a server with `Ctrl+C`. Each app has its own source files and Vite configuration under `apps/`.

## Build the apps

```bash
npm run build
```

This builds every workspace app. To preview one production build locally, run `npm run preview:vanilla`, `npm run preview:react`, or `npm run preview:vue`.

## Add another framework

Create a new app under `apps/`, give it a unique `name` in its `package.json`, and add Vite plus the framework's Vite plugin. Then add a root script that runs the app's `dev` script with `--workspace`, following the React and Vue examples.

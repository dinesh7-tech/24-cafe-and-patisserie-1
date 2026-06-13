# Shadcn UI, Tailwind CSS & TypeScript Setup Guide

Since this codebase is currently structured as a static website (HTML, CSS, and Vanilla JS), you will need to initialize a framework environment (like Next.js or Vite) to compile and run React components such as `DeliveryScheduler`.

---

## 1. Setting Up React + TypeScript + Tailwind CSS

The fastest and most robust way to set up a modern React project supporting TypeScript, Tailwind, and shadcn is using **Vite** or **Next.js**. Below are the instructions to bootstrap the environment inside this repository.

### Step 1: Initialize the Project (Vite + React + TS)
In your terminal, run the following commands in the workspace root directory:
```bash
# Create a new Vite React TypeScript project in the current directory
npm create vite@latest . -- --template react-ts

# Install the base dependencies
npm install
```

### Step 2: Install Tailwind CSS
Install Tailwind CSS and its peer dependencies via npm, and generate the config files:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Add the paths to all of your template files in your `tailwind.config.js`:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Add the Tailwind directives to your main CSS file (e.g., `src/index.css`):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 2. Setting Up Shadcn UI via CLI

Shadcn is a component library that copies components directly into your codebase instead of installing them as a packaged node module.

### Step 1: Run the Shadcn Initialization CLI
Initialize shadcn in your project:
```bash
npx shadcn-ui@latest init
```

### Step 2: Configure prompts during initialization
During setup, the CLI will ask you configuration questions. Choose the following options:
- **Style**: Default
- **Base color**: Slate
- **CSS variables**: Yes
- **Tailwind CSS config path**: `tailwind.config.js`
- **Global CSS file path**: `src/index.css` (or where your main CSS is located)
- **Import alias for components**: `@/components`
- **Import alias for utils**: `@/lib/utils`
- **React Server Components (RSC)**: No (if using Vite) / Yes (if using Next.js App Router)

### Step 3: Install Required Dependencies
To support the components, install the required external dependencies:
```bash
npm install lucide-react framer-motion class-variance-authority clsx tailwind-merge @motionone/utils
```

---

## 3. Component & Style Architecture

### Default Paths
* **Components**: `/src/components` (or `/components` in Next.js)
* **UI Base primitives**: `/src/components/ui` (or `/components/ui` in Next.js)
* **Styles**: `/src/index.css` (Vite) or `/src/app/globals.css` (Next.js)

### Why the `/components/ui` folder is important
1. **Shadcn CLI Target**: The shadcn CLI is pre-configured to look at a specific folder (normally `components/ui`) when adding components (e.g. `npx shadcn-ui add button`). Placing all base primitives there keeps the CLI tooling operating smoothly.
2. **Separation of Concerns**: It cleanly separates **presentational base primitives** (like buttons, dialogs, inputs, schedulers, marquees) from **feature components** (like calendars, forms, layouts) and **pages/views**.
3. **Automated Upgrades**: Standardizing this path allows code generators, AI tools, and CLI scripts to easily discover, modify, or sync components.

---

## 4. Installed Files in this Project

We have successfully generated the following React component files in your workspace for immediate use once your build environment is initialized:
* Component: [delivery-scheduler.tsx](file:///c:/Users/Dinesh/OneDrive/Desktop/bare/components/ui/delivery-scheduler.tsx)
* Component: [marquee-effect.tsx](file:///c:/Users/Dinesh/OneDrive/Desktop/bare/components/ui/marquee-effect.tsx)
* Demo Usage (contains both demos): [demo.tsx](file:///c:/Users/Dinesh/OneDrive/Desktop/bare/components/ui/demo.tsx)

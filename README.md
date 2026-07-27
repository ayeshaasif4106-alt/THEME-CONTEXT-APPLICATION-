# Nova — Control Dashboard

A theme-aware control dashboard built with React, demonstrating global theme
management via the Context API. Styled as a compact vehicle/energy control
panel (Tesla-app inspired) rather than a plain notes list, to give the theme
system a real, visually distinct light and dark mode to work with.

## Task

**Task 2: Theme Context Application** — implement global light/dark theme
management with React Context so any component in the tree can read and
toggle the theme.

## Features

- **`ThemeContext`** with a `ThemeProvider` — wraps the app once at the root
- Toggle switch in the header, but any component can call `useTheme()` and
  toggle the theme from anywhere
- Theme (background + text color) applied at the document root via a
  `data-theme` attribute and CSS variables, so it cascades to every component
  without prop drilling
- Theme choice **persisted in `localStorage`**, with a fallback to the OS
  `prefers-color-scheme` on first visit
- `useMemo` on the context value and `useCallback` on the toggle function to
  avoid unnecessary re-renders of consumers
- Simulated async data (loading + error states) for the stat cards, with a
  retry action
- An `ErrorBoundary` around the dashboard so a runtime error doesn't blank
  the whole app

## Folder structure

```
src/
├── components/
│   ├── ControlPanel/       # Lock / Climate / Charge toggles
│   ├── ErrorBoundary/      # Catches render errors (class component — see note below)
│   ├── Header/             # App bar with branding + ThemeToggle
│   ├── Loader/             # Reusable loading spinner
│   ├── StatCard/           # Reusable metric card (battery, range, etc.)
│   ├── StatusPill/         # Small on/off status badge
│   └── ThemeToggle/        # Theme switch button, usable anywhere
├── context/
│   └── ThemeContext.jsx    # Context + Provider + useTheme hook
├── hooks/
│   └── useVehicleStats.js  # Mock data hook with loading/error/refetch
├── App.jsx
├── App.css
├── index.css                # Theme CSS variables (light/dark)
└── main.jsx
```

Every component lives in its own folder with a co-located stylesheet — no
inline styles anywhere in the app.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build
```

## Notes

- `ErrorBoundary` is implemented as a class component. This is the one
  deliberate exception to "functional components only" in the project
  standards — React does not yet provide a hook equivalent to
  `getDerivedStateFromError` / `componentDidCatch`, so a class is the only
  way to build an error boundary at all.
- State is kept local to the components that own it (e.g. `ControlPanel`
  owns lock/climate/charge state); only the theme is lifted into Context,
  since it's the only piece of state genuinely needed app-wide.

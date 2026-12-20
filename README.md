# React User Generator

A responsive random user profile generator built with **React 19**, **TypeScript 5 (strict mode)**, and **Vite 6**, powered by the [RandomUser.me API](https://randomuser.me/).

## Features

- Generate between **1 and 1,000** random user profiles with synchronized range slider and numeric input controls
- Live client-side search (name, email, city, country) and gender filter controls
- Runtime API response validation, request cancellation (`AbortController`), and timeout error handling
- Accessible user cards with lazy-loaded portraits, graceful avatar fallback, direct `tel:` / `mailto:` contact links, and one-click email copy

## Architecture

```text
src/
├── components/
│   ├── FilterBar.tsx   # Sticky generator control panel, count slider, search & gender filters
│   └── UserCard.tsx    # Accessible user profile card with contact actions & fallback avatar
├── hooks/
│   └── useUsers.ts     # State hook managing fetching, AbortController lifecycle & filtering
├── services/
│   └── userApi.ts      # Typed RandomUser.me client with timeout & runtime payload guards
├── styles/
│   ├── app.css         # Responsive grid, sidebar & card styles
│   └── global.css      # Design tokens, base typography & focus-visible rings
├── types/
│   └── user.ts         # Strict TypeScript interfaces & runtime type guards
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Run strict TypeScript checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint 9 flat-config checks |
| `npm run build` | Typecheck and build the production bundle into `dist/` |
| `npm run preview` | Preview the production bundle locally |

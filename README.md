# Dashboard App

A modern dashboard built with Next.js, React, Tailwind CSS, and reusable UI components.

## Overview

This project is a dashboard layout with:

- chart components for analytics and trends
- a transaction/activity card list
- todo list component
- responsive sidebar navigation
- theme support using system/dark mode
- a payments page and user management pages

## Features

- Next.js 16 app router
- React 19 with TypeScript
- Tailwind CSS v4 styling
- ShadCN-inspired UI components
- Recharts for chart rendering
- Theme provider and sidebar state persistence via cookies
- Accessible and responsive dashboard layout

## Project structure

- `app/`
  - `layout.tsx` — root layout using global fonts, theme provider, sidebar provider, and navigation
  - `page.tsx` — dashboard home page with charts and cards
  - `payments/` — payments page UI
  - `users/` — users list and profile pages
- `components/`
  - `AppAreaChart/`, `AppBarChart/`, `AppLineChart/`, `AppPieChart/` — chart widgets
  - `AppSideBar/` — dashboard sidebar navigation
  - `Navbar/` — top navigation bar
  - `CardList/` — transaction and content cards
  - `AppTodoList/` — todo list panel
  - `UserEdit/` — user edit page
  - `ui/` — shared UI components and primitives
- `lib/`
  - `utils.ts` — utility helpers
- `public/asset/` — public assets

## Routes

- `/` — dashboard home page with charts, cards, and todos
- `/payments` — payments table and billing overview
- `/users` — users list page
- `/users/[username]` — dynamic profile page for individual users

## Setup

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

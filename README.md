# OpenWallet Frontend

Frontend foundation for the OpenWallet project, built with React, TypeScript,
Vite, React Router, Axios, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

The development server runs independently of the Spring Boot backend.

## Scripts

- `npm run dev` — start the Vite development server
- `npm run build` — type-check and create a production build
- `npm run preview` — preview the production build
- `npm run lint` — run Oxlint

## Environment

Copy `.env.example` to `.env` and adjust `VITE_API_BASE_URL` when backend
integration begins.

## Structure

```
src/
├── components/   # Reusable UI components
├── hooks/        # Custom React hooks
├── layouts/      # Route layouts (auth, dashboard)
├── pages/        # Route pages
├── router/       # React Router configuration
├── services/     # API clients (central Axios instance)
├── types/        # Shared TypeScript types
└── utils/        # Constants and helpers
```

## Scope

OW-401 covers project setup and foundation only. Authentication, API calls,
and dashboard features are intentionally not implemented.

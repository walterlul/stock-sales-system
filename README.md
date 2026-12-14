# Stock & Sales System

Stock and sales management system for small businesses (grocery stores, hardware stores, distributors).

> 🚧 **Work in progress.** This project is under active development.

## Problem

Many small businesses still track stock and sales on paper or spreadsheets.
This makes it hard to know what is running out, what sells the most and how much customers owe.

## Tech stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL (coming soon)
- **Tooling:** ESLint, Prettier, npm workspaces (monorepo)

## Project structure

```
stock-sales-system/
├── client/   # Frontend (React + Vite)
└── server/   # Backend API (Express)
```

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev -w server   # API on http://localhost:3000
npm run dev -w client   # App on http://localhost:5173
```

## Live demo

Coming soon.

## Database diagram

Coming soon.

## Technical decisions

Coming soon.

## Main endpoints

| Method | Endpoint  | Description  |
| ------ | --------- | ------------ |
| GET    | `/health` | Health check |

## Next steps

- [ ] Database schema and PostgreSQL with Docker
- [ ] Products API
- [ ] Stock movements and sales
- [ ] Authentication and roles

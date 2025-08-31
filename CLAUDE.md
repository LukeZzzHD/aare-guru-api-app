# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a T3 Stack application (Next.js + tRPC + Prisma + TypeScript) created with `create-t3-app`. It uses the App Router and follows T3 Stack conventions.

## Core Technologies & Architecture

- **Next.js 15** with App Router (`src/app/` directory)
- **tRPC** for type-safe API routes (`src/server/api/` and `src/trpc/`)
- **Prisma** with SQLite for database (`prisma/schema.prisma`)
- **TypeScript** with strict configuration
- **Tailwind CSS** for styling
- **React Query** (@tanstack/react-query) via tRPC integration

### Key Architecture Patterns

- **tRPC Router Structure**: All API routes defined in `src/server/api/routers/` and registered in `src/server/api/root.ts`
- **Environment Variables**: Validated using `@t3-oss/env-nextjs` in `src/env.js`
- **Database**: Prisma client accessible via `src/server/db.ts`
- **Path Aliases**: `@/*` maps to `src/*` (configured in tsconfig.json)

## Development Commands

```bash
# Development
npm run dev          # Start development server with Turbo
npm start           # Start production server
npm run build       # Build for production
npm run preview     # Build and start production server

# Code Quality
npm run lint        # Run ESLint
npm run lint:fix    # Run ESLint with auto-fix
npm run typecheck   # Run TypeScript compiler without emitting
npm run check       # Run both lint and typecheck
npm run format:check # Check Prettier formatting
npm run format:write # Apply Prettier formatting

# Database
npm run db:generate # Run Prisma migrations in development
npm run db:migrate  # Deploy Prisma migrations in production
npm run db:push     # Push schema changes to database
npm run db:studio   # Open Prisma Studio
```

## Code Conventions

- Use TypeScript with strict mode enabled
- Prefer `type` imports with inline syntax: `import { type User } from "./types"`
- ESLint rules enforce consistent-type-imports and unused variable warnings
- Unused function parameters should be prefixed with underscore: `_unused`
- Database models follow Prisma naming conventions
- tRPC procedures should be defined in appropriate router files under `src/server/api/routers/`

## Environment Setup

- Copy `.env.example` to `.env` and configure DATABASE_URL
- Run `npm run postinstall` to generate Prisma client (runs automatically after npm install)
- Environment variables are validated at build time via `src/env.js`
# MyBills Agent Guide

Shared instructions for Claude Code and Codex. Nested `AGENTS.md` files in `apps/*` add scoped rules. Skills live in `.agents/skills` (mirrored to `.claude/skills` via `pnpm agents:sync`); Claude slash commands live in `.claude/commands`.

## Architecture

- Monorepo with pnpm workspaces and Turbo.
- Main apps:
  - `apps/api`: NestJS 11 backend with Prisma and PostgreSQL.
  - `apps/mobile`: Expo React Native app.
- Shared packages:
  - `packages/dtos`: Zod schemas and inferred types used by API and clients.
  - `packages/theme`: Shared design tokens and theming utilities for frontend apps.
  - `packages/utils`: Shared helper functions and types.

## Code Quality Rules

- Prefer strict typing and avoid `any` in handwritten code.
- Keep controllers thin; move business logic to services.
- Keep functions focused and side effects explicit.
- Preserve existing naming and module boundaries unless a task explicitly requires refactoring.

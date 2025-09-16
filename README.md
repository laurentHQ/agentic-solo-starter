# Agentic Solo Dev Starter (TypeScript Monorepo)

A pragmatic repo scaffold for **solo programming with agentic AI** and **parallel execution**.

## Highlights
- **Trunk-based** + short-lived branches, supports **stacked PRs**.
- **Contracts-first** (`/contracts/api.yaml`) with generated clients.
- **Feature flags** so unfinished work can merge safely.
- **Selective CI** (runs only what changed) and **merge queue friendly**.
- **Agent roles & prompts** with directory scopes to avoid collisions.
- **ADRs** for decisions and **PR template** for discipline.

## Quick Start
```bash
# 1) install pnpm and dependencies
corepack enable
pnpm -v || npm i -g pnpm

# 2) install workspace deps
pnpm install

# 3) run all tests & typecheck
pnpm -r test
pnpm -r typecheck

# 4) dev servers
pnpm --filter @app/api dev
pnpm --filter @app/web dev

# 5) create ADR
pnpm adr:new "Auth v2 additive contract"
```

## Branching (solo)
- Default: `main` (deployable). Create small branches `feat/<area>-<desc>`.
- Use **stacked PRs** for parallel tracks (UI vs API vs Infra).
- Merge behind **feature flags** and with **contract tests** passing.

## Directory Overview
```
/apps
  /api        # Express + TS minimal API
  /web        # Vite + React + TS minimal client
/packages
  /core       # shared utils + feature flags
  /ui         # shared UI components (stub)
/contracts    # OpenAPI spec (source of truth)
/docs/adr     # Architecture Decision Records
/tools
  /agents/prompts  # role prompts (api/ui/infra)
.github
  /workflows  # CI, release, previews
```

## Conventions
- **Conventional Commits** (e.g., `feat(api): add otp endpoint`).
- **CODEOWNERS** limits what each agent edits.
- **PR template** enforces scope/test/flag checkboxes.
- **Release Please** automates versioning + CHANGELOG.

## Scripts
```bash
# Makefile shortcuts
make lint typecheck test-api test-web

# Generate API client from contracts (placeholder)
pnpm gen:client
```

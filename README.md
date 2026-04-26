# Storage — Local Filesystem

<p align="center">
  <img src="./docs/assets/gutu-mascot.png" alt="Gutu mascot" width="220" />
</p>

Storage adapter for the local filesystem. Per-tenant subdirectory isolation, streaming put/get, multipart, HMAC-signed URLs.

![Maturity: Scaffolded](https://img.shields.io/badge/Maturity-Scaffolded-6b7280) ![Verification: Build+Typecheck+Lint+Test+Contracts](https://img.shields.io/badge/Verification-Build%2BTypecheck%2BLint%2BTest%2BContracts-6b7280) ![DB: postgres+sqlite](https://img.shields.io/badge/DB-postgres%2Bsqlite-2563eb) ![Integration Model: Actions+Resources](https://img.shields.io/badge/Integration%20Model-Actions%2BResources-6b7280)

## Part Of The Gutu Stack

| Aspect | Value |
| --- | --- |
| Repo kind | First-party plugin |
| Domain group | Platform Backbone |
| Default category | Platform & Infrastructure / Storage Adapters |
| Primary focus | local storage adapter, tenant directory isolation, signed local URLs |
| Best when | You need a governed domain boundary with explicit contracts and independent release cadence. |
| Composes through | Actions+Resources |

- Gutu keeps plugins as independent repos with manifest-governed boundaries, compatibility channels, and verification lanes instead of hiding everything behind one giant mutable codebase.
- This plugin is meant to compose through explicit actions, resources, jobs, workflows, and runtime envelopes, not through undocumented hook chains.

## What It Does Now

Provides the local filesystem storage adapter for development, small deployments, and controlled self-hosted environments.



## Maturity

**Maturity Tier:** `Scaffolded`

This tier is justified because unit coverage exists.

## Verified Capability Summary

- Domain group: **Platform Backbone**
- Default category: **Platform & Infrastructure / Storage Adapters**
- Verification surface: **Build+Typecheck+Lint+Test+Contracts**
- Tests discovered: **1** total files across unit, contract lanes
- Integration model: **Actions+Resources**
- Database support: **postgres + sqlite**

## Dependency And Compatibility Summary

| Field | Value |
| --- | --- |
| Package | `@plugins/storage-local` |
| Manifest ID | `storage-local` |
| Repo | [gutu-plugin-storage-local](https://github.com/gutula/gutu-plugin-storage-local) |
| Depends On | None |
| Recommended Plugins | None |
| Capability Enhancing | None |
| Integration Only | None |
| Suggested Packs | None |
| Standalone Supported | Yes |
| Requested Capabilities | `fs.read`, `fs.write` |
| Provided Capabilities | `storage.adapter.local` |
| Runtime | bun>=1.3.12 |
| Database | postgres, sqlite |
| Integration Model | Actions+Resources |

## Installation Guidance

- Required plugins: none
- Recommended plugins: none
- Capability-enhancing plugins: none
- Integration-only plugins: none
- Suggested packs: none
- Standalone supported: yes


## Capability Matrix

| Surface | Count | Details |
| --- | --- | --- |
| Actions | 0 | None exported today |
| Resources | 0 | None exported today |
| Jobs | 0 | No job catalog exported |
| Workflows | 0 | No workflow catalog exported |
| UI | None | No UI surface exported |
| Owned Entities | 0 | No explicit domain catalog yet |
| Reports | 0 | No explicit report catalog yet |
| Exception Queues | 0 | No explicit exception queues yet |
| Operational Scenarios | 0 | No explicit operational scenario matrix yet |
| Settings Surfaces | 0 | No explicit settings surface catalog yet |
| ERPNext Refs | 0 | No direct ERPNext reference mapping declared |

## Quick Start For Integrators

Use this repo inside a **compatible Gutu workspace** or the **ecosystem certification workspace** so its `workspace:*` dependencies resolve honestly.

```bash
# from a compatible workspace that already includes this plugin's dependency graph
bun install
bun run build
bun run test
bun run docs:check
```

```ts
import { manifest } from "@plugins/storage-local";

console.log(manifest.id);


```

Use the root repo scripts for day-to-day work **after the workspace is bootstrapped**, or run the nested package directly from `framework/builtin-plugins/storage-local` if you need lower-level control.

## Current Test Coverage

- Root verification scripts: `bun run build`, `bun run typecheck`, `bun run lint`, `bun run test`, `bun run test:contracts`, `bun run test:unit`, `bun run docs:check`
- Unit files: 1
- Contracts files: 0
- Integration files: 0
- Migrations files: 0

## Known Boundaries And Non-Goals

- Not a generic WordPress-style hook bus or plugin macro system.
- Not a product-specific UX suite beyond the exported admin or portal surfaces that ship today.
- Cross-plugin composition should use Gutu command, event, job, and workflow primitives. This repo should not be documented as exposing a generic WordPress-style hook system unless one is explicitly exported.

## Recommended Next Milestones

- Harden path, quota, and cleanup diagnostics as local storage is used outside development environments.
- Clarify backup and restore guidance for operators who rely on filesystem-backed storage.
- Add stronger operator-facing reconciliation and observability surfaces where runtime state matters.
- Promote any currently implicit cross-plugin lifecycles into explicit command, event, or job contracts when those integrations stabilize.
- Add targeted integration coverage once the current lifecycle path is stable enough to benefit from end-to-end assertions.
- Promote important downstream reactions into explicit commands, jobs, or workflow steps instead of relying on implicit coupling.

## More Docs

See [DEVELOPER.md](./DEVELOPER.md), [TODO.md](./TODO.md), [SECURITY.md](./SECURITY.md), [CONTRIBUTING.md](./CONTRIBUTING.md). The internal domain sources used to build those docs live under:

- `plugins/gutu-plugin-storage-local/framework/builtin-plugins/storage-local/docs/AGENT_CONTEXT.md`
- `plugins/gutu-plugin-storage-local/framework/builtin-plugins/storage-local/docs/BUSINESS_RULES.md`
- `plugins/gutu-plugin-storage-local/framework/builtin-plugins/storage-local/docs/EDGE_CASES.md`
- `plugins/gutu-plugin-storage-local/framework/builtin-plugins/storage-local/docs/FLOWS.md`
- `plugins/gutu-plugin-storage-local/framework/builtin-plugins/storage-local/docs/GLOSSARY.md`
- `plugins/gutu-plugin-storage-local/framework/builtin-plugins/storage-local/docs/MANDATORY_STEPS.md`

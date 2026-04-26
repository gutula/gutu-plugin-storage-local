# Storage — Local Filesystem TODO

**Maturity Tier:** `Scaffolded`

## Shipped Now



## Current Gaps

- No dedicated integration test lane is exported in this repo today; validation currently leans on build, lint, typecheck, and test lanes.
- No standalone plugin-owned event, job, or workflow catalog is exported yet; compose it through actions, resources, and the surrounding Gutu runtime.
- Repo-local documentation verification entrypoints were missing before this pass and need to stay green as the repo evolves.
- The repo does not yet export a domain parity catalog with owned entities, reports, settings surfaces, and exception queues.

## Recommended Next

- Harden path, quota, and cleanup diagnostics as local storage is used outside development environments.
- Clarify backup and restore guidance for operators who rely on filesystem-backed storage.
- Add stronger operator-facing reconciliation and observability surfaces where runtime state matters.
- Promote any currently implicit cross-plugin lifecycles into explicit command, event, or job contracts when those integrations stabilize.
- Add targeted integration coverage once the current lifecycle path is stable enough to benefit from end-to-end assertions.
- Promote important downstream reactions into explicit commands, jobs, or workflow steps instead of relying on implicit coupling.

## Later / Optional

- Filesystem quota enforcement and local object lifecycle policies after the adapter contract stabilizes.
- Dedicated federation or external identity/provider adapters once the core contracts are stable.

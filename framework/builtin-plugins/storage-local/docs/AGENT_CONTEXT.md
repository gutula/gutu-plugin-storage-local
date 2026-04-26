# Storage — Local Filesystem Agent Context

## Mission

Provides the local filesystem storage adapter for development, small deployments, and controlled self-hosted environments.

## Code map

- Package root: `framework/builtin-plugins/storage-local`
- Service layer: `framework/builtin-plugins/storage-local/src/services/main.service.ts`
- Action layer: `framework/builtin-plugins/storage-local/src/actions/default.action.ts`
- Resource layer: `framework/builtin-plugins/storage-local/src/resources/main.resource.ts`
- UI layer: `framework/builtin-plugins/storage-local/src/ui`

## Safe assumptions

- Use `storage-local` as the stable plugin identifier and `@plugins/storage-local` as the package import name.
- Treat declared actions and resources as the public integration surface before reaching into services.
- Prefer explicit command, event, job, and workflow orchestration over undocumented side effects.

## Forbidden claims

- Do not document generic WordPress-style hooks unless they are explicitly exported.
- Do not promise live external connectors, distributed worker infrastructure, or portal/admin surfaces that are not present in the code.
- Do not claim a higher maturity tier than `Scaffolded` without adding the missing verification and operational depth first.

## Verification

- `bun run build`
- `bun run typecheck`
- `bun run lint`
- `bun run test`
- `bun run test:contracts`
- `bun run test:unit`
- `bun run docs:check`

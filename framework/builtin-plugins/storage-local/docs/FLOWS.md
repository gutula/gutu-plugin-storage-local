# Storage — Local Filesystem Flows

## Happy paths

- No action surface is exported today.

## Operational scenario matrix

- No operational scenario catalog is exported today.

## Action-level flows

No action flows are documented because the plugin currently exports no actions.

## Cross-package interactions

- Direct dependencies: none
- Requested capabilities: `fs.read`, `fs.write`
- Integration model: Actions+Resources
- ERPNext doctypes used as parity references: none declared
- Recovery ownership should stay with the host orchestration layer when the plugin does not explicitly export jobs, workflows, or lifecycle events.

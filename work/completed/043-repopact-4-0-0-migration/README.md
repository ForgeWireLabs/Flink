---
audience: maintainers and implementation agents
status: completed
last_verified: 2026-12-19
source_of_truth: README.md; work-item.json
---

# Work Item 043: Migrate ForgeLink to RepoPact 4.0.0

## Intent

Adopt the published stable RepoPact 4.0.0 package in place of 3.0.2 with the matched native engine and runtime lock. Retain the authoritative local ForgeLink checks, invariant and schema contracts, records, frozen surfaces, and existing application behavior.

## Scope and non-goals

Governance dependency, wrapper, active validator guidance, audit-registry review, canonical dashboard, and evidence only. No product code, providers, deployment, private data, historical acceptance status, or new agent authority is changed.

## Acceptance criteria

- [x] **RP400-001** Pin the published RepoPact 4.0.0 package with matching native engine and preserve exact dependency/runtime admission.
- [x] **RP400-002** Preserve ForgeLink local checks, existing schemas and historical records, and update current operator commands and migration/rollback instructions.
- [x] **RP400-003** Re-review expired audit scope contracts and ledger alignment, regenerate the canonical dashboard, and prove governance validation and the local wrapper pass with 4.0.0.
- [x] **RP400-004** Pass the existing full pre-push gate and record reproducible evidence before closeout.

## Migration and rollback

Use an isolated qualification checkout. Stop all old writers and preserve a complete verified backup before migrating any existing checkout. Require mutation status to be clear or conservatively recover a pending request before proceeding. Do not downgrade in place or discard transaction journals/receipts. See the [migration guide](https://github.com/ForgeWireLabs/repopact-core/blob/v4.0.0/docs/migrations/3.1.3-to-4.0.0.md).

## Evidence

Evidence record `20261219-wi043-repopact-4-0-0`: exact Git-tree reconstruction, verified published package identity, clean runtime dependency admission, clear mutation state, audit contract/ledger review, canonical dashboard rejection and regeneration, local validator pin tests, and the full existing pre-push gate. The Electron gate passed 232 renderer tests and 460 Node tests with zero failures and one opt-in live-provider skip. No product source or historical acceptance state changed.

Linux source qualification only: existing operator installations, Workbench writers, backups, and Windows/macOS checkout migration were not accessed or modified. Follow the migration guide before resuming writers in an existing checkout.

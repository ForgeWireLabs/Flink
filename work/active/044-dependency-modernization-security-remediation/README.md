---
audience: maintainers and implementation agents
status: active
last_verified: 2026-12-19
source_of_truth: README.md; work-item.json
---

# WI044 — Dependency modernization and security remediation

## Intent and constraints

The WI043 Windows source gate passed against main commit `d4d765adbe4f3a74583ca00cb9bfeeb07fdb74fd`. The subsequent npm install and audit exposed deprecated packages, unreviewed install scripts, and actionable security findings. Keep the existing operator baseline safe while WI032 owns Tauri production parity and Electron retirement. No distribution, signing, installation on operator hosts, or replacement of the Tauri architecture is authorized.

## Scope and acceptance criteria

- [ ] **DMS-001** Identify and classify the exact deprecated, vulnerable and stale dependency graph; select supported compatibility-preserving direct upgrades and reviewed transitive remediations.
- [ ] **DMS-002** Eliminate actionable deprecations and high/critical audit findings without blanket suppressions, unsafe overrides, or unnecessary Electron-only architectural growth. Document any externally blocked residual with evidence.
- [ ] **DMS-003** Explicitly review and constrain dependency installation scripts; preserve authenticated packaging, update, and release gates.
- [ ] **DMS-004** Pass clean install, full source regression, RepoPact governance and dependency audits with reproducible evidence; do not claim native package qualification without actual Windows evidence.
- [ ] **DMS-005** Requalify unsigned packaged Windows behavior, including installer contents and launch, before promoting the candidate; retain Tauri retirement gate and record rollback.

## Rollback

Restore the previous qualified Git tree, lockfile and declared toolchain in an isolated checkout; never downgrade a native installed app/user database in place without its supported recovery procedure. Preserve certificate-gated release authority.

## Evidence

Pending qualification.

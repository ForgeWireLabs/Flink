---
audience: maintainers and implementation agents
status: completed
last_verified: 2026-12-19
source_of_truth: README.md; work-item.json
---

# WI044 — Dependency modernization and security remediation

## Intent and constraints

The WI043 Windows source gate passed against main commit `d4d765adbe4f3a74583ca00cb9bfeeb07fdb74fd`. The subsequent npm install and audit exposed deprecated packages, unreviewed install scripts, and actionable security findings. Keep the existing operator baseline safe while WI032 owns Tauri production parity and Electron retirement. No distribution, signing, installation on operator hosts, or replacement of the Tauri architecture is authorized.

## Scope and acceptance criteria

- [x] **DMS-001** Identify and classify the exact deprecated, vulnerable and stale dependency graph; select supported compatibility-preserving direct upgrades and reviewed transitive remediations.
- [x] **DMS-002** Eliminate actionable deprecations and high/critical audit findings without blanket suppressions, unsafe overrides, or unnecessary Electron-only architectural growth. Document any externally blocked residual with evidence.
- [x] **DMS-003** Explicitly review and constrain dependency installation scripts; preserve authenticated packaging, update, and release gates.
- [x] **DMS-004** Pass clean install, full source regression, RepoPact governance and dependency audits with reproducible evidence; do not claim native package qualification without actual Windows evidence.
- [x] **DMS-005** Requalify unsigned packaged Windows behavior, including installer contents and launch, before promoting the candidate; retain Tauri retirement gate and record rollback.

## Rollback

Restore the previous qualified Git tree, lockfile and declared toolchain in an isolated checkout; never downgrade a native installed app/user database in place without its supported recovery procedure. Preserve certificate-gated release authority.

## Evidence

Source qualification: `20261219-wi044-source-remediation`.
See the [dependency review](../../../evidence/artifacts/20261219-wi044-dependency-remediation.md).
Full audit: zero critical/high, 11 moderate legacy installer-only findings.
Production audit: zero findings. Five upstream deprecation notices remain
visible. Strict version-scoped script policy, source regression, release
preflight, archive compatibility and Windows cross-built archive contents
passed. The earlier Linux cross-build could not finish NSIS (Wine not installed);
the incomplete installer was discarded.

Native Windows qualification: `20261219-wi044-windows-native-qualification`.
See the [Windows build and launch evidence](../../../evidence/artifacts/20261219-wi044-windows-native-qualification.md).
The exact WI044 candidate passed the Windows source gates (232 renderer and
463 Node tests; one opt-in skip), unsigned NSIS build, eight packaging/policy
checks, installer SHA-256 verification, packaged window initialization,
isolated SQLite initialization, loopback authentication rejection (HTTP 401),
and graceful shutdown (backend exit code 0). The final smoke was on the
unpacked executable, not an installer-driven installation. No provider
credentials, installed-host mutation, signing, or distribution were authorized.

## Closeout disposition

PR #7 merged before the native gate was recorded. This was premature source
integration, not native certification; the evidence closes the outstanding
technical gate on the original exact candidate, and the Electron subtree
did not change between that candidate and the WI045 merge. Do not retrodate
the successful runtime qualification or equate this closeout with a published
release. The WI032 retirement and certificate-gated release boundaries stay
unchanged. Onboarding persistence and live-provider/installed-updater tests
were not qualified by this smoke; the five deprecation notices and eleven
moderate build-only audit findings remain documented upstream debt.

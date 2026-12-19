# WI044 dependency remediation review

## Qualified identity and scope

Baseline main commit `d4d765adbe4f3a74583ca00cb9bfeeb07fdb74fd`,
tree `5ccdf193135c1b0e2a71a979c4777fcdd1f08975`, independently reconstructed
and tree-verified. WI043 Windows transcript confirmed the original source gate
passed; this qualification uses Linux Node 24.24.0, npm 12.2.3 and RepoPact
4.0.0. No public release, signing, installed host, live-provider calls, or
Tauri retirement changes were made.

## Package identity and install policy

All direct packages are exact stable pins; Node 24 type declarations stay
aligned with the supported Node 24 baseline. npm 12.2.3 is declared in
`packageManager`; `strict-allow-scripts=true` rejects unexpected install
scripts. Review is version specific, not a blanket approval.

| Lifecycle package | Decision | Reviewed purpose |
| --- | --- | --- |
| esbuild@0.28.2 | Allow | Published postinstall selects/verifies architecture-matched binary; checks binary version. |
| electron-winstaller@5.4.0 | Allow | Published script copies bundled host-architecture 7-Zip executable and DLL. |
| fsevents@2.3.3 | Deny | Darwin-only optional package; published tarball contains prebuilt native module and has no install script. No fallback build was authorized. |

The policy and locked script metadata are compared by the dependency-policy
test. The `.npmrc` is excluded from application packaging; no script warning
was silenced.

## Audit results

Registry audit reports, 2026-12-19 (counts are package findings, not claims of
exploitability):

| Graph | Baseline critical | Baseline high | Baseline moderate | Candidate critical | Candidate high | Candidate moderate |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Full | 3 | 10 | 16 | 0 | 0 | 11 |
| Production | 0 | 2 | 3 | 0 | 0 | 0 |

Patched `tar@8.1.10` (builder-scoped) resolves critical archive issues beyond the
builder's declared 7.x range. The builder's actual create/extract API,
portable/prefix/strip behavior, package assembly and Windows unpacked package
were exercised. `semver@7.8.6` is scoped to builder/updater consumers and
preserves major version/API; focused comparison checks and production audit
pass. Both overrides are explicit security exceptions; remove them when
upstream declares fixed ranges. No forced audit downgrade.

Remaining moderate findings: `@electron/asar`, `@electron/universal`,
`app-builder-lib`, `dmg-builder`, `electron-builder`,
`electron-builder-squirrel-windows`, `electron-winstaller`, `glob`,
`minimatch`, `rimraf`, `temp`. These are installer/build-only. The current
registry audit suggests a forced downgrade to electron-builder 25.1.0; do
not apply it. Latest stable builder 26.18.0 still pins asar 3.4.1 and universal
2.0.3, requires installer peers and declares minimatch 10.x. Asar/winstaller
require legacy glob/temp/rimraf contracts. Replacing glob or rimraf with a
modern incompatible major without adapting those upstream call sites is
not a verified security fix.

Remaining deprecation notices: rimraf 2.6.3 (temp 0.9.4); glob 7.2.3 and
inflight 1.0.6 (asar/legacy rimraf); lodash.isequal 4.5.0 (latest
electron-updater 6.8.11 still declares it); boolean 3.2.0 (global-agent and
roarr through builder's @electron/get 3.x). The existing NSIS update contract
must not be replaced or weakened merely to remove notices. These are upstream
constraints and must be retired by patched compatible upstream releases or
WI032's governed Electron removal. No suppression, incompatible glob/rimraf
override, or speculative updater replacement is accepted.

## Packaging evidence and remaining gate

The exact builder configuration produced Linux unpacked output with the
runtime modules and backend present; Windows x64 unpacked output and its
asar integrity resource were successfully assembled. The Windows
packaging tests exercised the actual cross-built archive and verified
runtime deps, unpacked backend, no source/tests/maps. The following
cross-built artifact identities are diagnostic only, not a signed or
installable distribution:
- ForgeLink.exe: SHA256 63b78585358cd222628ed1aa287ce93baaa9a6651183df2568bcaeec2c130fd9
- resources/app.asar: SHA256 4d7e94b549ed47997a3aa5400dc43e1f7541301b3a405160f20b6278987574b7

NSIS finalization failed on the Linux host because Wine is not installed
(`spawn wine ENOENT`); the incomplete installer was discarded. Native Windows
build and isolated launch verification remain pending. No installation,
publication, new credentials, or signed-update authority is implied.

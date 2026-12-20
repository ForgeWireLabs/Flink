# WI044 native Windows package qualification

## Provenance and scope

Operator-supplied native Windows terminal output is the evidence source.
The coordinator reviewed the build transcript and final smoke output; the
Windows commands were executed by the operator, not in the Linux review
environment. No credentials, real communications, or user data are included.

- Qualified source: `bcd16728cdfeca513c3f654d980623ed16a62acd`.
- Qualified source tree: `c2f415c0e0761857df9fc51f0cfb0bf77f7c1f53`.
- PR #7 source merge: `0fdd1b601eaab0efb8e6958185d990870e826db9`.
- Reviewed closeout base: `6befbde6216c02240a716ed653b54921a337907f`,
  tree `4d95af24979147c5c73117c66336ac29bf006592`.
- `git diff --name-status bcd16728cdfeca513c3f654d980623ed16a62acd 6befbde6216c02240a716ed653b54921a337907f -- Electron` is empty.
- Windows 10.0.26300, PowerShell 7.6.11; npm 12.2.3, Electron 45.8.2,
  electron-builder 26.18.0, RepoPact 4.0.0.

## Native build, 2026-12-19

Operator log: `D:\Engineering\Logs\Flink-WI044-20261219-152552.log`.
Isolated checkout, exact commit/tree check, LF checkout, reviewed-script
`npm ci --no-audit --no-fund`, both audit gates, release preflight, secret
scan, repository pre-commit and pre-push gates, and
`npm run build -- --win --x64 --publish never` completed.
The renderer suite passed 232 tests; the Node suite passed 463, zero failed,
with one opt-in skip. The real packaged archive passed eight packaging and
dependency-policy checks. The native NSIS executable and block map were
built; code-signing was deliberately disabled.

Unsigned artifact: `ForgeLink_2.0.3_x64-setup.exe`.
SHA-256:
`e5404a9732da217ed74ad9251f646092604365e27bddb5f54efd2771beee0d45`.

The production audit found zero vulnerabilities; the full graph found no
high or critical findings and 11 moderate installer/build-only findings.
Five upstream deprecation notices remain; no forced downgrade or silencing
was applied. See the [source remediation review](20261219-wi044-dependency-remediation.md).

## Native smoke, 2026-12-19 22:38 local (Central)

Operator log: `D:\Engineering\Logs\Flink-WI044-Final-20261219-223813.log`.

The final PowerShell check verified the original Git commit, tree, clean
working tree and installer SHA-256; rejected existing application processes,
configuration and legacy data; removed provider and application runtime
environment overrides from the child process; disabled updates and used a
fresh isolated profile and `FORGELINK_DATA_DIR`. It launched
`Electron\dist\win-unpacked\ForgeLink.exe`, waited for a real window,
verified nonempty `phone.sqlite3`, found the child-owned loopback listener,
checked an unauthenticated GET to `/health` returned HTTP 401, then closed the
window and waited for the process to exit. The operator supplied this output:

```text
Candidate and installer identity: PASS
Backend utility process started on 127.0.0.1:5055
[backend] ForgeLink backend listening on http://127.0.0.1:5055
Packaged application window: PASS (ForgeLink)
Isolated SQLite initialization: PASS
Backend loopback authentication: PASS (HTTP 401, port 5055)
Backend exited with code 0
Graceful shutdown: PASS
=== WI044 WINDOWS PACKAGED SMOKE PASSED ===
```

Earlier launch attempts are not counted as passes: overriding the Windows
profile environment caused Electron to fail resolving `appData`; after
preserving the profile environment, the manual test initialized SQLite but
did not yield a complete transcript or verified onboarding settings file.
The final automatic smoke above does not depend on onboarding persistence.
The actual unsigned installer was built, but not executed or installed;
the packaged executable was launched directly. No claim is made about
first-run setup persistence, installer execution, live providers, signed
updates, or public distribution.

## Disposition and rollback

DMS-005's technical gate is now satisfied. PR #7 was merged on 2026-12-19
before the final native launch verification; this sequence is recorded as
a premature merge rather than retrospectively claiming prior qualification.
No artifact was promoted for public distribution. The exact source tree was
subsequently qualified by the native smoke; WI032 remains the owner of Tauri
parity and Electron retirement. If rollback is required, restore the prior
qualified Git tree and lockfile in an isolated checkout; never downgrade an
installed application or its data in place without the supported recovery
procedure. Certificate-gated release and update authority remain unchanged.

# RepoPact 4.0.0 upgrade and recovery

ForgeLink uses the exact published `repopact==4.0.0` package with its matching
native engine (protocol v2). Python 3.11+ is required. The package metadata pins
runtime dependencies exactly; do not relax them or substitute an older engine.

The [upstream 3.1.3 migration guide](https://github.com/ForgeWireLabs/repopact-core/blob/v4.0.0/docs/migrations/3.1.3-to-4.0.0.md)
defines the safety boundary. ForgeLink previously pinned 3.0.2; its actual
repository records are separately qualified under WI043. This is not an upstream
guarantee for arbitrary 3.0.2 installations.

## Existing checkouts

1. Stop all older RepoPact writers, including Workbench, hooks, scheduled jobs,
   integrations, and unattended agents. Wait for them to exit. Do not mix versions.
2. Create and verify a complete backup outside the repository before replacing
   tooling, including `.git`, untracked/ignored state, transaction journals,
   receipts, and external operator recovery notes. A Git clone alone is not that
   backup. Keep the backup until post-upgrade verification is complete.
3. In a dedicated Python 3.11+ virtual environment, install the repository's exact
   pin using `python -m pip install -r requirements-repopact.txt`; run
   `python -m pip check` and `repopact --version`. Require version 4.0.0.
4. Run `repopact work mutation-status --root .`. Do not discard unresolved
   state or start another writer. Preserve the state and, for a pending request
   key, follow the upstream guide and run
   `repopact work mutation-recover --root . --request-key <key>`. Inspect
   the resulting records and receipts before resuming.
5. Run `repopact dashboard --root .`, then
   `python .local/validate_system.py`. Inspect the generated dashboard and
   recovery status; run the existing pre-push gate before promoting changes.
6. Resume only matched 4.0.0 clients. The runtime journal at
   `work/.repopact-transactions/` is ignored by Git but must remain intact
   and be included in backups.

## Fresh clones

Use an isolated environment, install the same exact requirements, inspect
mutation status, then run the wrapper. Git hooks are enabled locally using
`git config core.hooksPath .githooks`.

## Rollback

There is no general in-place downgrade. Stop all writers, retain current
4.0.0 state for diagnosis, and restore the complete, verified pre-upgrade
backup and matched prior client/engine together. If pending recovery or a
durable 4.0.0 mutation must be preserved, resolve it with 4.0.0 first.

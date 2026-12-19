const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { createRequire } = require("node:module");

const pkg = require("./package.json");
const lock = require("./package-lock.json");

test("all direct dependencies and install-script decisions are pinned exactly", () => {
  for (const dependencies of [pkg.dependencies, pkg.devDependencies]) {
    for (const [name, version] of Object.entries(dependencies)) {
      assert.match(version, /^\d+\.\d+\.\d+$/, name);
      assert.equal(lock.packages["node_modules/" + name].version, version, name);
    }
  }
  const lifecycle = Object.entries(lock.packages).filter(([, entry]) => entry.hasInstallScript);
  const keys = lifecycle.map(([location, entry]) => {
    const name = location.split("node_modules/").pop();
    return name + "@" + entry.version;
  });
  assert.deepEqual(Object.keys(pkg.allowScripts).sort(), [...new Set(keys)].sort());
  assert.ok(require("./builder.json").files.includes("!.npmrc"), "build-only npm policy must not ship");
  assert.equal(pkg.allowScripts["fsevents@2.3.3"], false);
  assert.equal(pkg.allowScripts["electron-winstaller@5.4.0"], true);
  assert.equal(pkg.allowScripts["esbuild@0.28.2"], true);
});

test("security-patched semver retains builder and updater version comparison", () => {
  for (const consumer of ["app-builder-lib", "electron-updater"]) {
    const resolve = createRequire(require.resolve(consumer + "/package.json"));
    assert.equal(resolve("semver/package.json").version, "7.8.6");
    const semver = resolve("semver");
    assert.equal(semver.gt("2.0.4", "2.0.3"), true);
    assert.equal(semver.lt("2.0.3-beta.1", "2.0.3"), true);
    assert.equal(semver.valid("invalid"), null);
  }
});

test("security-patched tar preserves builder archive/extraction API and content", async () => {
  const resolve = createRequire(require.resolve("app-builder-lib/package.json"));
  assert.equal(resolve("tar/package.json").version, "8.1.10");
  const tar = resolve("tar");
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "forgelink-archive-test-"));
  try {
    const source = path.join(directory, "source");
    const restored = path.join(directory, "restored");
    await fs.mkdir(source);
    await fs.mkdir(restored);
    await fs.writeFile(path.join(source, "sample.txt"), "qualification fixture\n");
    const file = path.join(directory, "fixture.tar");
    await tar.create({ file, portable: true, cwd: source, prefix: "fixture" }, ["."]);
    await tar.extract({ file, cwd: restored, strip: 1 });
    assert.equal(await fs.readFile(path.join(restored, "sample.txt"), "utf8"), "qualification fixture\n");
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});

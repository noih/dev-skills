import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const checker = fileURLToPath(new URL('./check-responsive.mjs', import.meta.url));

test('reports source locations, accepts fallbacks, and skips symlinks', () => {
  const directory = mkdtempSync(join(tmpdir(), 'responsive-check-'));
  try {
    writeFileSync(join(directory, 'page.html'), '<!doctype html>\n<meta content="width=device-width, user-scalable=no" name="viewport">\n');
    writeFileSync(join(directory, 'bad.css'), '.panel {\n  width: 1200px;\n  height: 100vh;\n}\n');
    writeFileSync(join(directory, 'good.css'), '.panel {\n  width: min(100%, 1200px);\n  height: 100vh;\n  height: 100dvh;\n}\n');
    symlinkSync('bad.css', join(directory, 'linked.css'));
    symlinkSync('.', join(directory, 'loop'));

    const check = (...paths) => spawnSync(process.execPath, [checker, ...paths], {
      cwd: directory,
      encoding: 'utf8',
    });
    const mixed = check('.');
    assert.equal(mixed.status, 1, mixed.stderr);
    const locations = mixed.stdout.trim().split('\n').map((line) => line.match(/^.+:\d+/)?.[0]);
    assert.deepEqual(locations.sort(), ['bad.css:2', 'bad.css:3', 'page.html:2']);

    const clean = check('good.css', 'linked.css', 'loop/');
    assert.equal(clean.status, 0, clean.stderr);
    assert.equal(clean.stdout, '');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

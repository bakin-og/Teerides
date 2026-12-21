import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const components = fileURLToPath(new URL("../src/components/", import.meta.url));

test("component image imports match the exact filenames", () => {
  for (const file of readdirSync(components).filter((name) => /\.(js|jsx)$/.test(name))) {
    const sourcePath = join(components, file);
    const source = readFileSync(sourcePath, "utf8");
    for (const [, reference] of source.matchAll(/from\s+["'](\.\.\/images\/[^"']+)["']/g)) {
      const target = resolve(dirname(sourcePath), reference);
      assert.ok(readdirSync(dirname(target)).includes(basename(target)), `${file}: ${reference}`);
      const bytes = readFileSync(target);
      const extension = extname(target).toLowerCase();
      if (extension === ".jpg" || extension === ".jpeg") {
        assert.equal(bytes.subarray(0, 3).toString("hex"), "ffd8ff", reference);
      } else if (extension === ".png") {
        assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", reference);
      } else if (extension === ".webp") {
        assert.equal(bytes.subarray(0, 4).toString(), "RIFF", reference);
        assert.equal(bytes.subarray(8, 12).toString(), "WEBP", reference);
      }
    }
  }
});

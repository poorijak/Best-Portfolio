import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { works, worksById } from "./works";
import { Timeline_entries } from "../../timeline/data/timeline-data";

test("every timeline card resolves to a unique project with an existing image", () => {
  assert.equal(new Set(works.map((work) => work.id)).size, works.length);
  for (const work of Timeline_entries.flatMap((entry) => entry.work)) {
    assert.equal(worksById[work.id].name, work.name);
    assert.ok(work.alt);
    assert.ok(existsSync(join(process.cwd(), "public", work.mainImage)));
    assert.equal(work.description, "");
  }
  assert.equal(Object.hasOwn(worksById, "missing-work"), false);
  assert.equal(Object.hasOwn(worksById, "constructor"), false);
});

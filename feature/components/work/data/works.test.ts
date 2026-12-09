import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { works, worksById } from "./works";
import { Timeline_entries } from "../../timeline/data/timeline-data";

test("every timeline card resolves to a unique project with an existing image", () => {
  assert.equal(new Set(works.map((work) => work.id)).size, works.length);
  assert.deepEqual(Timeline_entries.map(({ work }) => work.length), [3, 6, 3]);
  const timelineWorks = Timeline_entries.flatMap((entry) => entry.work);
  assert.deepEqual(
    timelineWorks.map(({ id }) => id),
    works.slice(0, 12).map(({ id }) => id),
  );
  for (const { image, ...work } of timelineWorks) {
    assert.deepEqual(work, worksById[work.id]);
    assert.ok(image.position);
    assert.ok(work.alt);
    assert.ok(existsSync(join(process.cwd(), "public", work.mainImage)));
  }
  assert.equal(Object.hasOwn(worksById, "missing-work"), false);
  assert.equal(Object.hasOwn(worksById, "constructor"), false);
});

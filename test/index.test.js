import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

// Si dist/ existe (build recupere depuis l'artefact), on teste le build.
// Sinon on teste directement les sources.
const target = existsSync(new URL('../dist/index.js', import.meta.url))
  ? '../dist/index.js'
  : '../src/index.js';
const { add, slugify } = await import(target);

test(`add (${target})`, () => {
  assert.equal(add(2, 3), 5);
});

test(`slugify (${target})`, () => {
  assert.equal(slugify('Héllo World !'), 'hello-world');
});

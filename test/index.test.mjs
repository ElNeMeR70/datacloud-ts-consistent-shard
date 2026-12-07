import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-consistent-shard', async () => {
  const s = mod.jumpHash(123456n, 8); assert.ok(s >= 0 && s < 8);
});

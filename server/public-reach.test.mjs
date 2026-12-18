import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
after(() => server.close());
const { initialReach, readReachSnapshot, reachRegions } = await server.ssrLoadModule('/src/globe/live-reach.ts');

test('adding a new country updates both the total and its continent markers', () => {
  const updated = readReachSnapshot({ ...initialReach, countries: [...initialReach.countries, { code: 'JP', longitude: 138, latitude: 36, region: 3 }], updatedAt: '2026-12-19T00:00:00Z' });
  assert.equal(updated.countries.length, 37);
  const groups = reachRegions(updated);
  assert.equal(groups.flatMap(group => group.countries).length, 37);
  assert(groups[3].countries.some(([code]) => code === 'JP'));
});

test('duplicate, malformed, or partial responses cannot change the displayed count', () => {
  for (const countries of [
    [...initialReach.countries, initialReach.countries[0]],
    [{ code: 'JP', longitude: 999, latitude: 36, region: 3 }],
    [{ code: '<script>', longitude: 0, latitude: 0, region: 1 }],
    [{ code: 'JP', longitude: 138, latitude: 36, region: 5 }],
  ]) assert.equal(readReachSnapshot({ ...initialReach, countries }), null);
  assert.equal(readReachSnapshot({ ...initialReach, updatedAt: 'invalid' }), null);
  assert.equal(readReachSnapshot(null), null);
});

test('an authoritative empty result is accepted and private extra fields are discarded', () => {
  const result = readReachSnapshot({ ...initialReach, countries: [], email: 'private@example.invalid' });
  assert.equal(result.countries.length, 0);
  assert.deepEqual(Object.keys(result).sort(), ['countries', 'updatedAt', 'version']);
});

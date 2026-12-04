import test from 'node:test';
import assert from 'node:assert/strict';
import { coordinates, collectPads } from '../src/data.js';
import { demoLaunches, demoPads } from '../src/demo-data.js';

test('Координаты API переводятся в порядок [долгота, широта]', () => {
    assert.deepEqual(coordinates({ longitude: '-80.6', latitude: '28.6' }), [-80.6, 28.6]);
    assert.equal(coordinates({ longitude: 500, latitude: 28 }), null);
    assert.equal(coordinates({ longitude: null, latitude: 28 }), null);
});

test('Площадки из запусков дополняют список без дубликатов', () => {
    const result = collectPads([{ id: '1' }], demoLaunches);
    assert.equal(result.length, 3);
    assert.deepEqual(result, demoPads);
});

test('Площадки без координат не попадают на карту', () => {
    assert.deepEqual(collectPads([{ id: 8, latitude: null, longitude: null }], []), []);
});

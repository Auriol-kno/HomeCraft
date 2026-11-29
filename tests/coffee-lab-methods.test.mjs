import assert from 'node:assert/strict';
import { additionalMethods, originalMethodIds, defaultMethodOrder, normalizeMethodOrder, moveMethod } from '../app/src/modules/coffee-lab-methods.ts';
assert.equal(new Set(defaultMethodOrder).size,14);
assert.deepEqual(defaultMethodOrder.slice(0,6),originalMethodIds);
assert.deepEqual(normalizeMethodOrder(null),defaultMethodOrder);
assert.deepEqual(normalizeMethodOrder(['chemex','chemex','invalid']).slice(0,2),['chemex','espresso']);
assert.equal(moveMethod(defaultMethodOrder,'chemex','espresso')[0],'chemex');
assert.deepEqual(moveMethod(defaultMethodOrder,'invalid','espresso'),defaultMethodOrder);
for(const m of additionalMethods){assert.ok(m.dose>0 && m.water>0 && m.seconds>0);assert.ok(m.temp>=85 && m.temp<=98);}
console.log('Coffee Lab method registry checks passed');

import assert from 'node:assert/strict';
import { robotClassicRecipes, classicRobotIds } from '../app/src/modules/robot-classic-recipes.ts';
import { ROBOTS, ROBOT_KEY } from '../app/src/modules/robot-device.ts';
import { snapshot, applySnapshot, parseProfiles } from '../app/src/modules/profiles.ts';

assert.equal(robotClassicRecipes.length, 70);
assert.equal(new Set(robotClassicRecipes.map(recipe => recipe.id)).size, 70);
for (const id of classicRobotIds) {
 assert(ROBOTS.some(robot => robot.id === id));
 assert.equal(robotClassicRecipes.filter(recipe => recipe.robotId === id).length, 10);
}
for (const recipe of robotClassicRecipes) {
 assert.equal(recipe.settingsVerified, false);
 for (const lang of ['pl', 'en', 'uk']) {
  assert(recipe.title[lang] && recipe.ingredients[lang] && recipe.instructions[lang]);
  assert.deepEqual(recipe.ingredients[lang].match(/\d+/g), recipe.ingredients.pl.match(/\d+/g));
 }
}
const entries = new Map([[ROBOT_KEY, 'tm7']]);
const store = { getItem: key => entries.get(key) ?? null, setItem: (key, value) => entries.set(key, value) };
const profile = snapshot(store);
assert.equal(profile.robot, 'tm7');
store.setItem(ROBOT_KEY, 'tm6');
applySnapshot(store, {});
assert.equal(store.getItem(ROBOT_KEY), 'tm6');
applySnapshot(store, profile);
assert.equal(store.getItem(ROBOT_KEY), 'tm7');
const invalid = parseProfiles(JSON.stringify({ v: 1, list: [{ id:'a', name:'A', savedAt:0, data:{robot:'invalid'} }] }));
assert.equal(invalid.list[0].data.robot, undefined);
console.log('PASS: 70 model links, three-language quantities, compatibility and validated robot profile.');

import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
// release-policy imports './appcast' without an extension, as the bundler allows.
registerHooks({resolve(specifier, context, next) {
  try { return next(specifier, context); } catch (error) { if (specifier.startsWith('.') && !/\.\w+$/.test(specifier)) return next(specifier + '.ts', context); throw error; }
}});
const {releaseFields} = await import('../lib/release-policy.ts');
const base={minimum:'11.0',notes:'Test release.',size:4096,platform:'windows'};
assert.equal(releaseFields({...base,version:'1.0'}).version,'windows-1.0');
assert.equal(releaseFields({...base,version:'1.0.0'}).version,'windows-1.0');
assert.equal(releaseFields({...base,version:'2.0'}).version,'windows-2.0');
assert.equal(releaseFields({...base,version:'2.0.0'}).version,'windows-2.0');
assert.equal(releaseFields({...base,version:'2.1.3'}).version,'windows-2.1.3');
for (const bad of ['', 'windows-2.0', '2', '2.0-beta', '../2.0', '100.0']) assert.throws(() => releaseFields({...base,version:bad}), /Windows version/, bad);
assert.equal(releaseFields({platform:'macos',version:'2.0.33',minimum:'15.0',notes:'Mac.',size:4096}).version,'2.0.33');
assert.throws(() => releaseFields({platform:'macos',version:'windows-2.0',minimum:'15.0',notes:'Mac.',size:4096}));
console.log('Release policy: 12 checks passed.');

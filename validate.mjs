import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
const html=await fs.readFile(new URL('./index.html',import.meta.url),'utf8');
const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
for(const [,attrs,body]of scripts){if(/application\/json/.test(attrs))JSON.parse(body);else new vm.Script(body)}
const embedded=scripts.find(([,attrs])=>/id="embeddedStudioState"/.test(attrs));
const data=JSON.parse(embedded[2]);assert.deepEqual(Object.keys(data.scenarios),['Meu estúdio']);assert.equal(data.scenarios['Meu estúdio'].length,0);assert.equal(data.fixed.length,0);assert(!html.includes('REGIE_HOSTED_EXPORT_MARKER'));assert(!html.includes('function cloudCall('));assert(html.includes('setupCustomScenery();'));assert(html.includes('setupNativeScenes();'));assert(html.includes('setupGitHubPages();'));assert(html.includes('offlinePDFEngine'));assert(!/<script[^>]+src=/i.test(html));assert(html.includes('localStorage.setItem'));
console.log('OK: independent scripts and JSON, empty initial scene, local storage, custom scenery, native import and embedded PDF.');

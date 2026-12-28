import assert from 'node:assert/strict';
import test from 'node:test';
import {TARGETS,tileName} from '../js/engine.mjs';
import {patternBlocks} from '../js/hand-groups.mjs';
import {handPreview} from '../js/hand-preview.mjs';

test('each preview has the 14 playable tiles in display order and an accessible label',()=>{
 for(const target of TARGETS){
  const blocks=patternBlocks(target);
  const expected=blocks.flat().flatMap(index=>{
   const [key,count]=target.groups[index];
   return Array(count).fill(tileName(key));
  });
  const html=handPreview(target);
  const tiles=Array.from(html.matchAll(/class="preview-tile[^"]*" title="([^"]+)"/g),m=>m[1]);
  assert.equal(tiles.length,14,target.key);
  assert.deepEqual(tiles,expected,target.key);
  assert.equal(html.match(/group-start/g).length,blocks.length,target.key);
  assert.match(html,/role="img" aria-label="[^"]+"/,target.key);
  assert.ok(!html.includes('preview-match'),target.key);
 }
});

test('a coach warning highlights only the matching tiles, including repeated groups',()=>{
 for(const target of TARGETS){
  const key=target.groups[0][0];
  const html=handPreview(target,key);
  const marked=Array.from(html.matchAll(/class="preview-tile[^"]*preview-match" title="([^"]+)"/g),m=>m[1]);
  const total=target.groups.reduce((sum,[k,count])=>sum+(k===key?count:0),0);
  assert.deepEqual(marked,Array(total).fill(tileName(key)),target.key);
 }
});

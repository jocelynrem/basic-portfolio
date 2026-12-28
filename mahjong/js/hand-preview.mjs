import {tileName} from './engine.mjs?v=blank-tiles-1';
import {patternBlocks} from './hand-groups.mjs';
import {faceArt} from './tile-art.mjs?v=blank-tiles-1';

// Keep each slot aligned with the playable target, including natural singles
// and the fifth tile in a group that will need a joker.
export function handPreview(target,highlightKey=null){
 const names=[];
 const tiles=[];
 for(const block of patternBlocks(target)){
  let start=true;
  for(const index of block){
   const [key,count]=target.groups[index];
   const name=tileName(key);
   names.push(count===1?name:`${count} × ${name}`);
   const face=faceArt(key,'mobile');
   for(let slot=0;slot<count;slot++){
    const classes=['preview-tile'];
    if(start)classes.push('group-start');
    if(key===highlightKey)classes.push('preview-match');
    tiles.push(`<span class="${classes.join(' ')}" title="${name}">${face}</span>`);
    start=false;
   }
  }
 }
 const description=names.join(', ');
 return `<span class="hand-preview" role="img" aria-label="${description}">
  <span class="preview-rack" aria-hidden="true">${tiles.join('')}</span>
  <span class="line-tile-names" aria-hidden="true">${description}</span>
 </span>`;
}

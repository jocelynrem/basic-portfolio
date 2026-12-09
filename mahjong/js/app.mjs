import * as G from './engine.mjs?v=win-source-1';
import {displayDiscards,handSignals,exposureChoice} from './discard-view.mjs?v=wind-sort-1';
import {finalizeRound,reviewRoundHands,scoringMode} from './rounds.mjs?v=tournament-score-1';
import {canDrawWall,discardClaims,prepareDiscardClaims,passDiscard,passTiles,drawFromWall,finishWallPush,exchangeJoker,prepareTable,lineVariations,currentLineMove} from './table-actions.mjs?v=line-movement-1';
import {recommendHands,assessHand} from './recommendations.mjs?v=hand-outlook-1';
import {discardAdvice,handComparison,selectionAdvice,spareTiles,suggestTiles,turnAdvice} from './coaching.mjs?v=coach-layout-1';
import {readTable} from './defense.mjs?v=coach-layout-1';
import {naturalTradeoff} from './natural-outlook.mjs?v=coach-layout-1';
import {answerCoachQuestion} from './coach-questions.mjs?v=coach-layout-1';
import {trackOutlook,pivotReason,holdVerdict} from './outlook.mjs?v=backup-discards-1';
import {patternBlocks,notationBlocks} from './hand-groups.mjs?v=card-notation-1';
import {placeJoker} from './joker-placement.mjs?v=wind-sort-1';
import {newMatch,nextRound,finishMatch,normalizeMatch} from './match.mjs?v=wind-sort-1';
import {practiceGame,restorePracticeChoice} from './learning.mjs?v=hand-outlook-1';
import {tileAdvice} from './hints.mjs?v=win-source-1';
import {matchHandTiles} from './hand-match.mjs?v=wind-sort-1';
import {retainRackOrder,moveRackTile} from './rack-order.mjs';
import {installRackArrangement} from './rack-arrange.mjs?v=mobile-review-1';
import {STYLES,validStyle,faceArt} from './tile-art.mjs?v=teal-bloom-1';
const $=s=>document.querySelector(s),STORE='parlor-2026-v1';
const landscapeLayout=matchMedia('(orientation: landscape) and (min-width: 500px) and (max-width: 1050px) and (max-height: 500px)');
const coarsePointer=matchMedia('(any-pointer: coarse)');
const touchRack=()=>innerWidth<=760||landscapeLayout.matches||coarsePointer.matches;
const tileStylePreferenceKey='parlor-tile-style-choice';
const legalCallsPreferenceKey='parlor-legal-calls-only';
const targetHandDisplayKey='parlor-target-hand-display';
const tileNamesKey='parlor-show-tile-names';
let legalCallsOnly=false;
let targetHandDisplay='tiles';
let tileStyle='mobile',hideConcealed=false,discardOrder='time',soundEnabled=false;
try{
 const chosenStyle=localStorage.getItem(tileStylePreferenceKey);
 const legacyStyle=localStorage.getItem('parlor-tile-style');
 // Earlier releases saved Modern Garden automatically, even without a choice.
 const storedStyle=chosenStyle??(legacyStyle==='modern'?null:legacyStyle);
 if(Object.hasOwn(STYLES,storedStyle))tileStyle=storedStyle;
 hideConcealed=localStorage.getItem('parlor-hide-concealed')==='true';
 discardOrder=localStorage.getItem('parlor-discard-order')==='suit'?'suit':'time';
 soundEnabled=localStorage.getItem('parlor-sound')==='true';
 legalCallsOnly=localStorage.getItem(legalCallsPreferenceKey)==='true';
 targetHandDisplay=localStorage.getItem(targetHandDisplayKey)==='line'?'line':'tiles';
 document.documentElement.classList.toggle('show-tile-names',localStorage.getItem(tileNamesKey)==='true');
}catch{}
const difficultyNames={easy:'Easy',standard:'Standard',hard:'Hard'};
const difficultyNotes={easy:'Bots play exposed hands.',standard:'Bots play all card lines, including concealed hands.',hard:'Bots play all card lines and use visible tiles to judge which hands are within reach.'};
let difficultyPreference='easy';try{difficultyPreference=G.normalizeDifficulty(localStorage.getItem('parlor-difficulty'));}catch{}
let s;try{s=JSON.parse(localStorage.getItem(STORE));if(s?.version!==4)throw Error();}catch{s=null;}s||=newMatch(difficultyPreference);normalizeMatch(s);
restorePracticeChoice(s);
let selected=new Set(),pinned=G.CARD.some(c=>c.id===s.goalHandId)?s.goalHandId:null,goalKey=s.goalTargetKey||null,pickerOpen=localStorage.getItem('parlor-hand-picker-open')==='true',jokerTargetGroup=null,lastFreshKey='',matchingIds=new Set(),receivedIds=new Set(s.receivedIds||[]),neededDiscardKeys=new Set(),usableJokerIds=new Set(),winningJokerIds=new Set(),section=localStorage.getItem('parlor-card-section')||'All sections',sound=soundEnabled,passing=false,activePass=null,botTimer,toastTimer,wallLessonStep=0,mobileArrange=false,hintIds=[],lastDiscardShown=null;
let claims=[],winningClaim=null,pendingCallId=null,swaps=[],swapMessage='';
let rankedHands=[],coachLines=[];
let coachTradeoff=null,coachTable=null,coachAdvice=null,submittedQuestion=null;
let questionTurn='';
const showingLines=()=>s.guidedPlay||pickerOpen;
const hasJokersForCallFilter=()=>s.hands[0].some(tile=>tile.k==='J');
const callFilterLine=()=>s.onlyChosenHandCalls?pinned:null;
let regularReturn=null;try{regularReturn=JSON.parse(localStorage.getItem('parlor-regular-game'));}catch{}
let savedMatch=null;try{savedMatch=JSON.parse(localStorage.getItem('parlor-match-2026'));}catch{}
s.jokerPlacements||={};
s.guidedPlay??=Boolean(s.practiceSession);
s.dealer??=0;s.handNumber??=savedMatch?.handNumber||1;s.scores??=savedMatch?.scores||[0,0,0,0];s.scoreHistory??=savedMatch?.scoreHistory||[];
const modal=$('#modal');
const tableNotice=$('#opponent-move');
const tableNoticeQueue=[];
let tableNoticeTimer=null;
function showNextTableNotice(){
 if(tableNoticeTimer!==null)return;
 const notice=tableNoticeQueue.shift();
 tableNotice.classList.toggle('is-play-start',notice?.kind==='play-start');
 tableNotice.textContent=notice?.message??'';
 if(!notice)return;
 tableNoticeTimer=setTimeout(()=>{
  tableNoticeTimer=null;
  showNextTableNotice();
 },3600);
}
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(label,action,cls='',disabled=false)=>`<button class="button ${cls}" data-action="${action}" ${disabled?'disabled':''}>${label}</button>`;
const secondCharlestonActions=()=>btn('Start second Charleston','second')+btn('Skip to courtesy pass','stop-charleston','outline');
const pos=[[50,88],[88,48],[50,9],[12,48]],passNames=['','right','across','left'];
const jokerLabel='<svg class="tile-joker-label" viewBox="0 0 36 10" aria-hidden="true" focusable="false"><text x="18" y="8.5" text-anchor="middle" textLength="32" lengthAdjust="spacingAndGlyphs">JOKER</text></svg>';
function tile(t,size='',interactive=false,extra='',style=tileStyle){
 const k=typeof t==='string'?t:t.k,n=Number(k.slice(1)),cls=/^B/.test(k)?'bam':/^C/.test(k)?'crak':/^D/.test(k)?'dot':k==='J'?'joker':k==='F'?'flower':'honor';
 const corner=style!=='mobile'&&/^[BCD]/.test(k)?`<span class="tile-number">${n}</span>`:'',fresh=interactive&&(s.drawn===t.id||receivedIds.has(t.id)),freshLabel=fresh?(s.drawn===t.id?'Just drawn':'Just received'):'';
 const jokerCaption=k==='J'&&style!=='mobile'?jokerLabel:'';
 const callClass=interactive&&claims.length&&!winningClaim?(k===s.discards.at(-1).tile.k||k==='J'?'claim-eligible':pendingCallId!==null?'claim-unavailable':''):'';
 const attrs=interactive?`data-tile="${t.id}" aria-label="${G.tileName(k)}${freshLabel?' · '+freshLabel:''}" aria-pressed="${selected.has(t.id)}" aria-describedby="rack-arrange-help" aria-keyshortcuts="Alt+ArrowLeft Alt+ArrowRight" ${passing||s.phase==='wallSetup'?'disabled':''}`:`role="img" aria-label="${G.tileName(k)}"`;
 return `<${interactive?'button':'span'} class="tile ${cls} ${size} ${extra} ${interactive&&selected.has(t.id)?'selected':''} ${callClass} ${interactive&&s.drawn===t.id?'drawn':''} ${interactive&&receivedIds.has(t.id)?'received':''} ${interactive&&matchingIds.has(t.id)?'hand-match':''} ${interactive&&usableJokerIds.has(t.id)?'joker-usable':''} ${interactive&&winningJokerIds.has(t.id)?'joker-winning':''}" data-tile-style="${style}" ${attrs} title="${freshLabel?freshLabel+' · ':''}${esc(interactive&&winningJokerIds.has(t.id)?'Joker can complete this hand — unassigned':interactive&&usableJokerIds.has(t.id)?'Joker can help this hand — unassigned':G.tileName(k))}">${fresh?'<span class="tile-new-mark" aria-hidden="true">NEW</span>':''}${jokerCaption}${corner}${faceArt(k,style)}</${interactive?'button':'span'}>`;
}
function stylePreview(){return ['B1','B5','D3','C8','F','J','N','E','S','W','R','G','H'].map(k=>tile(k,'preview-tile')).join('');}
function stylePicker(){return `<fieldset class="style-picker"><legend>Tile set</legend><div class="style-choices">${Object.entries(STYLES).map(([id,style])=>`<label><input type="radio" name="tile-style" value="${id}" ${id===tileStyle?'checked':''}><span>${style.name}</span></label>`).join('')}</div><div id="settings-style-preview" class="style-samples">${stylePreview()}</div></fieldset>`;}
function applyTileStyle(style){tileStyle=validStyle(style);try{localStorage.setItem(tileStylePreferenceKey,tileStyle);}catch{}render();if($('#settings-style-preview'))$('#settings-style-preview').innerHTML=stylePreview();}
function playSound(){if(!sound)return;try{const ctx=new(window.AudioContext||window.webkitAudioContext)(),o=ctx.createOscillator(),gain=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(760,ctx.currentTime);o.frequency.exponentialRampToValueAtTime(380,ctx.currentTime+.09);gain.gain.setValueAtTime(.06,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.15);o.connect(gain).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.16);o.onended=()=>ctx.close();}catch{}}
function save(){try{localStorage.setItem('parlor-hand-picker-open',String(pickerOpen));}catch{}s.receivedIds=[...receivedIds];s.goalHandId=pinned;s.goalTargetKey=goalKey;try{localStorage.setItem(STORE,JSON.stringify(s));if(!s.practiceSession)localStorage.setItem('parlor-match-2026',JSON.stringify({scores:s.scores,scoreHistory:s.scoreHistory,dealer:s.dealer,handNumber:s.handNumber}));}catch{}}
function toast(message){$('#toast').textContent=message;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,4800);}
function show(title,body,eyebrow=''){clearTimeout(botTimer);modal.classList.remove('tile-style-modal');modal.dataset.view=''; $('#modal-eyebrow').textContent=eyebrow;$('#modal-eyebrow').hidden=!eyebrow;$('#modal-content').innerHTML=`<h2 id="modal-title">${title}</h2>${body}`;if(!modal.open)modal.showModal();}
function exposedMarkup(p,size='tiny',splitAt=0){
 const groups=s.exposed[p].map((e,group)=>`<div class="exposure" title="${e.tiles.length} ${G.tileName(e.k)}">${e.tiles.map(t=>{
  const face=tile(t,size,false,p===0&&matchingIds.has(t.id)?'hand-match':'');let content=face;
  if(t.k==='J'&&swaps.some(option=>option.owner===p&&option.group===group)){
   const label=`Swap ${G.tileName(e.k)} for this joker`;
   content=`<button class="joker-swap can-swap" data-action="exchange-joker-${t.id}" aria-label="${esc(label)}" title="${esc(label)}">${face}<span class="joker-swap-icon" aria-hidden="true">↔</span></button>`;
  }
  return `<span class="exposed-tile-slot">${content}</span>`;
 }).join('')}</div>`);
 if(!splitAt)return groups.join('');
 return [groups.slice(0,splitAt),groups.slice(splitAt)].map(column=>`<div class="side-column">${column.join('')}</div>`).join('');
}
function renderYourExposures(){
 let preview='';
 if(pendingCallId!==null){
  const discard=s.discards.at(-1).tile;
  const picked=s.hands[0].filter(item=>selected.has(item.id));
  const faces=[discard,...picked].map(item=>`<span class="exposed-tile-slot">${tile(item,'mini')}</span>`).join('');
  preview=`<div class="exposure pending-exposure" role="group" aria-label="Pending exposure">${faces}</div>`;
 }
 $('#your-exposures').innerHTML=exposedMarkup(0,'mini')+preview;
}
function renderSeat(p){
 const seat=$('#seat'+p),across=p===2;
 const groups=s.exposed[p],tileCount=groups.reduce((count,group)=>count+group.tiles.length,0);
 let splitAt=0;
 if(!across&&tileCount>8&&groups.length>1){
  let bestDifference=Infinity,leftCount=0;
  for(let i=1;i<groups.length;i++){
   leftCount+=groups[i-1].tiles.length;
   const difference=Math.abs(tileCount-2*leftCount);
   if(difference<bestDifference){bestDifference=difference;splitAt=i;}
  }
 }
 seat.classList.toggle('split-exposures',splitAt>0);
 const exposureLabel=groups.length?`role="group" aria-label="${G.NAMES[p]} exposed tiles"`:'';
 seat.innerHTML=`<div class="seat-identity"><div class="avatar">${G.NAMES[p][0]}</div><div class="seat-name">${G.NAMES[p]}<small>${G.windFor(p,s.dealer).toUpperCase()}${p===s.dealer?' · DEALER':''}</small></div></div><div class="bot-exposed" ${exposureLabel}>${exposedMarkup(p,'opponent-tile',splitAt)}</div>`;
}
function arrowDiagram(dir){const paths=Array.from({length:4},(_,i)=>{const a=pos[i],b=pos[(i+dir)%4],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),offset=dir===2?(i%2?2:-2):0;return `<path d="M${a[0]+dx/l*13+offset} ${a[1]+dy/l*13}L${b[0]-dx/l*13+offset} ${b[1]-dy/l*13}" stroke="${i===0?'var(--bubblegum-pink)':'var(--parlor-cyan-wash)'}" stroke-width="${i===0?2:1}" marker-end="url(#arrow${i===0?'gold':'green'})" fill="none" opacity="${i===0?1:.72}"/>`;}).join('');return `<svg class="pass-diagram" viewBox="0 0 100 100" aria-label="Everyone passes ${passNames[dir]}. You send to ${G.NAMES[dir]} and receive from ${G.NAMES[(4-dir)%4]}."><defs><marker id="arrowgold" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5" fill="var(--bubblegum-pink)"/></marker><marker id="arrowgreen" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5" fill="var(--parlor-cyan-wash)"/></marker></defs>${paths}${pos.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="10" fill="${i===0?'var(--white)':'var(--parlor-deep)'}" stroke="var(--parlor-cyan-wash)" stroke-width=".5"/><text x="${x}" y="${y+1}" dominant-baseline="middle" text-anchor="middle" font-size="${i===0?5.5:5}" fill="${i===0?'var(--gunmetal)':'var(--white)'}" font-family="sans-serif">${G.NAMES[i]}</text>`).join('')}</svg>`;}
function renderCenter(){if(s.phase==='ended'||s.phase==='matchEnded')return;const el=$('#table-center');el.classList.remove('claim-center');el.classList.remove('charleston-center');
 if(['charleston','courtesy','charlestonChoice','courtesyChoice'].includes(s.phase)){el.innerHTML='';return;}
 const oldPool=$('#discards'),poolScroll=oldPool?.scrollTop||0;
 const discards=displayDiscards(s.discards,discardOrder).map(({discard:d,index:i})=>{
  const latest=i===s.discards.length-1,needed=neededDiscardKeys.has(d.tile.k),name=G.tileName(d.tile.k),player=G.NAMES[d.player];
  const face=tile(d.tile,latest?'mini latest-discard':'mini');
  const staging=latest&&pendingCallId===d.tile.id;
  const label=winningClaim?`Declare Mahjong with ${name} from ${player}`:`Call ${name} from ${player}`;
  const content=latest&&claims.length&&!staging?`<button class="discard-pickup" data-action="${winningClaim?'declare-discard':'begin-call'}" aria-label="${esc(label)}" title="${esc(label)}">${face}</button>`:face;
  return `<span class="discard-wrapper ${d.claimed?'claimed':''} ${latest?'latest-discard-wrapper':''} ${needed?'needed-discard':''} ${staging?'staged-discard':''}" title="${player} discarded ${name}${d.claimed?' · claimed':''}${needed?' · Needed for your chosen hand':''}">${content}</span>`;
 }).join('');
 el.innerHTML=`<div class="discards" id="discards" aria-label="Discard pool">${discards}</div>`;
 $('#discards').scrollTop=poolScroll;
}
function renderActions(){
 let title='',description='',actions='',icon='↗',phase=s.phase,isYou=s.turn===0;
 const dead=G.isDeadHand(s);
 if(phase==='charleston'||phase==='courtesy'){
  const need=phase==='courtesy'?selected.size:3,dir=phase==='courtesy'?2:(s.passRound===1?[1,2,3]:[3,2,1])[s.passStep],blind=phase==='charleston'&&s.passStep===2;
  title=phase==='courtesy'?'Courtesy pass':`Pass ${s.passRound===1?s.passStep+1:s.passStep+4} · ${passNames[dir]}`;
  description=phase==='courtesy'?'Choose 0–3 tiles to exchange across.':blind?`${3-selected.size} incoming tiles will pass unseen.`:`Choose 3 tiles for ${G.NAMES[dir]}.`;
  actions=btn(passing?'Passing…':phase==='courtesy'?`Pass ${need} tile${need===1?'':'s'}`:blind&&selected.size<3?`Pass · ${3-selected.size} blind`:`Pass · ${selected.size}/3`,'pass','',passing||(phase!=='courtesy'&&!blind&&selected.size!==3));
  if(!passing&&s.dealer===0&&beforeFirstPass(s)&&G.winning(s.hands[0]))actions=btn('Declare Mahjong','mahjong','small')+actions;
 }else if(phase==='charlestonChoice'){
  title='Second Charleston?';actions=secondCharlestonActions();icon='⇄';
 }else if(winningClaim){
  title='Mahjong is available';description=`${G.tileName(s.discards.at(-1).tile.k)} completes your hand.`;
  actions=btn('Declare Mahjong','declare-discard','small');icon='✧';
 }else if(claims.length){
  const key=s.discards.at(-1).tile.k;
  if(pendingCallId===null){
   title=`Call ${G.tileName(key)}?`;
   actions=btn('Call','begin-call','outline small')+
    (phase==='draw'&&isYou?btn('Draw a tile','draw','outline small'):btn('Pass','pass-call','outline small'));
  }else{
   const option=exposureChoice(claims,selected,s.hands[0],key);
   const counts=claims.map(({n})=>n-1).sort((a,b)=>a-b);
   const remaining=counts.find(count=>count>selected.size)-selected.size;
   title='Build exposure';
   description=option?.dead?'Exposing '+option.n+' × '+G.tileName(key)+' here would make your hand dead.':
    option?'Ready to expose.':selected.size?`Add ${remaining} more ${remaining===1?'tile':'tiles'}.`:`Add ${counts.join(' or ')} matching tiles or jokers.`;
   actions=btn(option?`Expose ${option.label.split(' ')[0].toLowerCase()}`:'Expose','claim-confirm','outline small',!option)+
    btn('Cancel','cancel-call','outline small');
  }
  icon='!';
 }else if(dead){
  title='Dead hand';
  description=`${G.NAMES[s.deadHand.caller]} called your hand dead. The other players finish the round.`;
  icon='!';
 }else if(!isYou){title=`${G.NAMES[s.turn]} is playing`;actions='<span class="thinking">● ● ●</span>';icon='…';
 }else if(phase==='draw'){
  title='Your turn';actions=btn('Draw a tile','draw');icon='↓';
 }else{
  title='Your turn';description=swapMessage||(swaps.length===1?`Swap your ${G.tileName(swaps[0].k)}.`:swaps.length?'Tap a marked joker to swap.':s.turns===0?'East discards first.':'');
  actions=G.winning(s.hands[0],s.exposed[0])?btn('Declare Mahjong','mahjong','small'):'';
  if(swaps.length===1)actions+=btn('Swap for joker',`exchange-joker-${swaps[0].joker}`,'outline small');
  else if(swaps.length>1)actions+=btn('Swap for joker','joker-choices','outline small');
  actions+=btn('Discard','discard','small',selected.size!==1);icon='↑';
 }
 $('#phase-title').textContent=title;$('#phase-description').textContent=description;$('#phase-description').hidden=!description;$('#actions').innerHTML=actions;
 const callFilter=$('#call-filter-toggle');
 const filterEnabled=Boolean(s.onlyChosenHandCalls);
 callFilter.hidden=dead||!['claim','draw','discard'].includes(phase)||(!pinned&&!filterEnabled&&!hasJokersForCallFilter());
 const callMode=filterEnabled?'target':'all';
 if(callFilter.dataset.mode!==callMode){
  callFilter.dataset.mode=callMode;
  callFilter.querySelector('.call-filter-label').textContent=filterEnabled?'Calls: Target hand':'Calls: All eligible';
 }
 callFilter.disabled=!filterEnabled&&(!pinned||pendingCallId!==null);
 const phaseIcon=$('#phase-icon'),preview=claims.length&&pendingCallId===null?s.discards.at(-1).tile:null;
 phaseIcon.classList.toggle('has-call-preview',Boolean(preview));
 if(preview)phaseIcon.innerHTML=`<span aria-hidden="true">${tile(preview,'mini call-preview-tile')}</span>`;
 else phaseIcon.textContent=icon;
 $('#actions').classList.toggle('claim-actions',claims.length>0&&!winningClaim);$('#actions').classList.toggle('charleston-choice',phase==='charlestonChoice');
 $('#rack').classList.toggle('is-arranging',mobileArrange);$('#arrange-toggle').textContent=mobileArrange?'Done arranging':'Arrange';$('#arrange-toggle').setAttribute('aria-pressed',String(mobileArrange));
 $('#rack-arrange-help').textContent=mobileArrange?'Drag tiles to arrange them. Choose Done arranging to select tiles.':'Use Arrange on a phone, drag with a mouse, or use Alt and the arrow keys. Double-click to discard.';
}
function difficultyStatus(){
 const current=G.normalizeDifficulty(s.difficulty);
 const pending=current===difficultyPreference?'':`This round uses ${difficultyNames[current]}. The new level starts with the next deal. `;
 return pending+difficultyNotes[difficultyPreference];
}
function showSettings(){
 const sections=[...new Set(G.CARD.map(c=>c.section))];
 const difficultyOptions=G.BOT_DIFFICULTIES.map(level=>`<option value="${level}" ${difficultyPreference===level?'selected':''}>${difficultyNames[level]}</option>`).join('');
 const appearance=document.documentElement.dataset.appearance||'system';
 const appearanceOptions=Object.entries({system:'System',light:'Light',dark:'Dark'}).map(([value,label])=>`<option value="${value}" ${appearance===value?'selected':''}>${label}</option>`).join('');
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const installHelp=installed?'':`<details class="install-app">
  <summary>Install app</summary>
  <p><strong>iPhone or iPad</strong> In Safari, tap Share → Add to Home Screen. Turn on Open as Web App if shown, then tap Add.</p>
  <p><strong>Android</strong> In Chrome’s menu, choose Install or Add to Home screen.</p>
  <p>Open Mahjong from your Home Screen to play without the browser controls.</p>
 </details>`;
 show('Settings',`${installHelp}
  <div class="settings-fields"><label>Appearance<select data-appearance-control>${appearanceOptions}</select></label></div>
  <div class="settings-fields difficulty-setting"><label>Bot difficulty<select name="bot-difficulty" aria-describedby="difficulty-status">${difficultyOptions}</select></label><p id="difficulty-status" aria-live="polite">${difficultyStatus()}</p></div>
  <div class="call-rules-setting">
   <label class="settings-check"><input id="legal-calls-only" type="checkbox" ${legalCallsOnly?'checked':''}>Only allow calls that fit the card</label>
   <button class="icon-button" type="button" data-action="call-rules-info" aria-label="About call rules">i</button>
  </div>
  <div class="color-vision-setting">
   <label class="settings-check"><input name="color-vision-support" type="checkbox" aria-describedby="color-vision-note" ${document.documentElement.classList.contains('show-tile-names')?'checked':''}>Color vision support</label>
   <p id="color-vision-note">Show tile names below card patterns.</p>
  </div>
  ${stylePicker()}
  <div class="settings-fields">
   <label>Target hand display<select name="target-hand-display"><option value="tiles" ${targetHandDisplay==='tiles'?'selected':''}>Tile preview</option><option value="line" ${targetHandDisplay==='line'?'selected':''}>Pin card line</option></select></label>
   <label>Discard order<select name="discard-order"><option value="time" ${discardOrder==='time'?'selected':''}>Order of play</option><option value="suit" ${discardOrder==='suit'?'selected':''}>Suit and number</option></select></label>
   <label>Recommended section<select id="section-filter">${['All sections',...sections].map(x=>`<option ${section===x?'selected':''}>${x}</option>`).join('')}</select></label>
   <label class="settings-check"><input name="sound-toggle" type="checkbox" ${sound?'checked':''}>Sound</label>
  </div>
  <div class="modal-actions">${btn('Done','close')}${btn('Scores','scores','outline')}</div>`);
 modal.dataset.view='settings';
}
function showCallRulesInfo(){
 show('Calling discards',`<p>With this setting off, you can call a discard to make a set of three or more matching tiles, using jokers as needed. You can edit your selection or cancel before you expose it.</p>
  <p>At a League table, another player can challenge a hand based on visible tiles. Here, you’ll see a warning if the new set and your earlier exposures fit no line on the card. If you choose Expose, a computer player immediately declares your hand dead.</p>
  <p>Your draw and discard turns end for that round. The other players continue, and normal scoring still applies. Jokers in your earlier valid exposures can still be exchanged.</p>
  <p>Turn on <strong>Only allow calls that fit the card</strong> to prevent those exposures. Winning discards are available in either mode.</p>
  <p><a href="https://nmjlbulletins.blob.core.windows.net/bulletins/202601/index.html" target="_blank" rel="noopener">National Mah Jongg League rules and examples</a></p>
  <div class="modal-actions">${btn('Back to Settings','call-rules-back')}</div>`);
 $('#modal [data-action="call-rules-back"]').focus();
}
function showJokerChoices(){
 if(swaps.length<2)return;
 const names=swaps.map(({owner,k})=>`${G.NAMES[owner]} · ${G.tileName(k)}`);
 const choices=swaps.map(({joker},index)=>{
  const name=names[index];
  const repeated=names.indexOf(name)!==names.lastIndexOf(name);
  const number=names.slice(0,index+1).filter(label=>label===name).length;
  return btn(esc(repeated?`${name} · Joker ${number}`:name),`exchange-joker-${joker}`,'outline');
 }).join('');
 show('Swap for a joker',`<div class="joker-choices">${choices}</div>`);
 modal.dataset.view='joker-choices';
}
function showLearn(){
 const practiceNote=s.practiceSession?'Replaces this practice rack.':'Your current game is saved while you practice.';
 const practice=`<div class="learn-new-deal">${btn('Deal a new practice rack','practice-again','outline small')}<small>${practiceNote}</small></div>`;
 const playable=playableCoachLines();
 const target=currentPlan()?.target??playable[0]?.target;
 const count=s.phase==='courtesy'?(selected.size||3):3;
 const advice=tileAdvice(s,target,count);
 if(playable.length&&!claims.length&&advice.kind==='pass'){
  const optional=s.phase==='courtesy'||(s.phase==='charleston'&&s.passStep===2);
  advice.tiles=optional?spareTiles(s.hands[0],s.exposed[0],playable):suggestTiles(s.hands[0],s.exposed[0],playable,count,true);
  if(advice.tiles.length)advice.reasons=[selectionAdvice(s.hands[0],s.exposed[0],playable,advice.tiles,true).text];
 }else if(playable.length&&!claims.length&&advice.kind==='discard'){
  const hint=discardAdvice(s,playable,s.hands[0].find(t=>selected.has(t.id)),coachTable);
  advice.tiles=hint.tile?[hint.tile]:[];
  advice.reasons=[hint.text,hint.defense].filter(Boolean);
 }
 hintIds=advice.tiles.map(t=>t.id);
 let body='';
 if(['ended','matchEnded'].includes(s.phase))body='<p>The round result shows the closest line for each player.</p>';
 else if(G.isDeadHand(s))body='<p>Your hand has been declared dead. The other players finish the round.</p>';
 else if(s.guidedPlay&&(claims.length||advice.kind==='watch'&&coachAdvice?.text))body=`<p>${esc(coachAdvice?.text||'')}</p>${winningClaim?btn('Declare Mahjong','learn-declare-discard','small'):''}`;
 else if(advice.kind==='discard'&&!advice.tiles.length)body=`<p>${esc(advice.reasons[0])}</p>`;
 else if(advice.kind==='pass'&&!advice.tiles.length)body=`<p>${s.phase==='courtesy'?'Skip the courtesy exchange':'Pass the incoming packet blind'} to keep your hands intact.</p>`;
 else if(advice.kind==='pass'||advice.kind==='discard')body=`<p>${advice.kind==='pass'?'Consider passing':'Consider discarding'}:</p><div class="hint-tiles">${advice.tiles.map(t=>tile(t)).join('')}</div><ul class="hint-reasons">${advice.reasons.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>${btn(advice.tiles.length===1?'Select this tile':'Select these tiles','use-hint','small')}`;
 else if(advice.kind==='win-self'||advice.kind==='win')body=`<p>${esc(advice.reasons[0])}</p>${btn('Declare Mahjong',advice.kind==='win'?'learn-declare-discard':'learn-mahjong','small')}`;
 else if(advice.kind==='change')body=`<p>${esc(advice.reasons[0])}</p>${btn('Change hand','learn-hands','outline small')}`;
 else if(advice.kind==='claim')body=`<p>${esc(advice.reasons[0])}</p>`;

 else if(advice.kind==='watch')body='<p>Draw before choosing a discard. Use this panel afterward for tile-specific advice.</p>';
 if(advice.blocked.length)body=`<div class="hint-warning">${advice.blocked.map(b=>`<p>You still need ${b.need} ${esc(G.tileName(b.k))}, but only ${b.unseen} ${b.unseen===1?'copy is':'copies are'} unseen. Jokers cannot fill that single or pair.</p>`).join('')}${btn('Change hand','learn-hands','outline small')}</div>`+body;
 const tileHelp=body?`<section class="learn-advice"><h3>Tile advice</h3>${body}</section>`:'';
 show('Learn',`${practice}${tileHelp}<div class="learn-options">${btn('Charleston','charleston-help','outline')}${btn('How to play','rules','outline')}${btn('Tile guide','tiles','outline')}</div><details class="card-credit"><summary>2026 card &amp; copyright</summary><p>The 2026 Official Standard Hands and Rules card is published and copyrighted by the National Mah Jongg League, Inc. Mahjong Parlor is an independent practice game. Suggestions use Mahjong Parlor’s tile art and wording. Use your official card as the reference for each section and line.</p><p><a href="https://www.nationalmahjonggleague.org/store.aspx" target="_blank" rel="noopener">Get the official 2026 card ↗</a></p></details>${s.practiceSession?`<div class="modal-actions">${btn(regularReturn?'Resume saved game':'Start a regular game','return-game')}</div>`:''}`);modal.dataset.view='learn';
}
const formatScore=n=>n>0?`+${n}`:n<0?`−${Math.abs(n)}`:'0';
function winSourceText(winType,discarder){
 if(winType==='discard')return G.NAMES[discarder]?`${G.NAMES[discarder]} discarded the winning tile`:'Won on a discard';
 if(winType==='self-draw')return 'Self-picked';
 return winType==='heavenly'?'Winning hand from the deal':'Completed on the winner’s turn';
}
function wallScoreText(result){
 if(result?.mode!=='tournament')return '';
 return result.deltas.some(points=>points<0)?'+10 per active player · −10 for the dead hand':'+10 per player';
}
function showScores(){
 const last=s.scoreHistory?.at(-1),tournament=scoringMode(s)==='tournament';
 const rows=G.NAMES.map((name,p)=>`<tr><td>${name}</td><td>${formatScore(last?.deltas[p]||0)}</td><td><strong>${formatScore(s.scores[p]||0)}</strong></td></tr>`).join('');
 let result='';
 if(last?.winner===null)result=['Wall game',wallScoreText(last)].filter(Boolean).join(' · ');
 else if(last){
  const winner=last.winner===0?'You won':`${G.NAMES[last.winner]} won`;
  const source=winSourceText(last.winType,last.discarder);
  const selfPickBonus=tournament&&last.winType==='self-draw'?'+10 self-pick bonus':'';
  const bonus=last.jokerless?(tournament?'+20 jokerless':'Jokerless bonus'):'';
  result=`${winner} ${last.hand}. ${source}. ${[`${last.base} card points`,selfPickBonus,bonus].filter(Boolean).join(' · ')}`;
 }
 const rules=tournament?`<details class="card-credit"><summary>Tournament scoring rules</summary><p>A win earns the card value, plus 10 for a self-pick and 20 for a jokerless hand. Singles and Pairs are exempt from the jokerless bonus. East’s dealt winning hand earns the card value and any jokerless bonus.</p><p>If you discard the winning tile, you lose 10 points when the winner has 0–1 exposures, 20 with 2, or 25 with 3 or more. An active player earns 10 for a wall game. A dead hand scores −10.</p><p><a href="https://mahjongg.org/wp-content/uploads/2023/06/STANDARDIZED-NATIONAL-MAH-JONGG-TOURNAMENT-RULES-1.pdf" target="_blank" rel="noopener">Tournament rules, section 13 ↗</a></p></details>`:
  `<p class="score-note">This saved match uses standard point payments. New matches use tournament scoring.</p><p class="score-note"><a href="https://faqs.nmjlonline.com/forums/printthread.php?tid=93" target="_blank" rel="noopener">NMJL point payments ↗</a></p>`;
 show('Scores',`<table class="scores-table"><thead><tr><th>Player</th><th>Last hand</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table>${result?`<p>${esc(result)}</p>`:''}${rules}<div class="modal-actions">${btn('Done','close')}</div>`);
}
function showDiscards(){
 const items=displayDiscards(s.discards,'suit').map(({discard})=>{
  const needed=neededDiscardKeys.has(discard.tile.k);
  return `<li>${tile(discard.tile,'mini',false,needed?'needed-history-tile':'')}${discard.claimed?'<small>Called</small>':''}${needed?'<span class="sr-only">Needed for your chosen hand</span>':''}</li>`;
 }).join('');
 show('Discards',items?`<ul class="discard-overview" role="list" aria-label="Discarded tiles in suit and number order" tabindex="0">${items}</ul>`:'<p>No discards yet.</p>');
 modal.dataset.view='discards';
}
function useGame(game){
 $('#coach-details').open=false;
 $('#coach-questions').open=false;
 submittedQuestion=null;$('#coach-question').value='';
 game.guidedPlay??=Boolean(game.practiceSession);
 clearTimeout(tableNoticeTimer);
 tableNoticeTimer=null;
 tableNoticeQueue.length=0;
 showNextTableNotice();
 cancelPass();s=game;s.jokerPlacements||={};selected.clear();pinned=G.CARD.some(c=>c.id===s.goalHandId)?s.goalHandId:null;goalKey=s.goalTargetKey||null;
 pendingCallId=null;jokerTargetGroup=null;mobileArrange=false;swapMessage='';receivedIds=new Set(s.receivedIds||[]);lastDiscardShown=null;
 modal.close();render();
}
function beginHand(){regularReturn=null;try{localStorage.removeItem('parlor-regular-game');}catch{}useGame(newMatch(difficultyPreference));}
function advanceRound(){useGame({...nextRound(s,difficultyPreference),guidedPlay:s.guidedPlay});}
function beginPractice(){
 if(!s.practiceSession){save();regularReturn=JSON.parse(JSON.stringify(s));try{localStorage.setItem('parlor-regular-game',JSON.stringify(regularReturn));}catch{}}
 useGame({...practiceGame(s,difficultyPreference),guidedPlay:true});
}
function returnToGame(){
 if(!regularReturn){beginHand();return;}
 const game=regularReturn;regularReturn=null;try{localStorage.removeItem('parlor-regular-game');}catch{}useGame(game);
}
function declareDiscard(){const option=discardClaims(s).find(o=>o.win);if(!option)return;G.claim(s,0,option);selected.clear();render();}
function jokerPlacements(target){return s.jokerPlacements?.[target?.key]||{};}
const targetLabel=target=>[target.name,target.variant].filter(Boolean).join(' · ');
function targetNotation(target,extraClass='',highlightKey=null){
 const description=[];
 const groups=notationBlocks(target).map(block=>{
  const parts=block.map(({key,count,color,symbols})=>{
   description.push(`${count} × ${G.tileName(key)}`);
   const highlight=key===highlightKey?' preview-match':'';
   return `<span class="${color}${highlight}">${esc(symbols)}</span>`;
  });
  return `<span class="hand-group" aria-hidden="true">${parts.join('')}</span>`;
 }).join('');
 const spoken=description.join(', ');
 const names=spoken.replaceAll('1 × ', '');
 return `<span class="hand-tiles ${extraClass}" role="img" aria-label="${esc(spoken)}">${groups}<span class="line-tile-names" aria-hidden="true">${esc(names)}</span></span>`;
}
function updateCoachHands(plan){
 if(!s.guidedPlay){
  rankedHands=pickerOpen?recommendHands(s.hands[0],s.exposed[0],{section,hideConcealed,chosenKey:goalKey,jokerPlacements:s.jokerPlacements}):[];
  coachLines=[];
  coachTradeoff=coachTable=coachAdvice=submittedQuestion=null;
  return;
 }
 const visible=G.visibleTileCounts(s);
 rankedHands=recommendHands(s.hands[0],s.exposed[0],{chosenKey:goalKey,jokerPlacements:s.jokerPlacements,visible});
 const allowed=rankedHands.filter(({target})=>(section==='All sections'||target.section===section)&&(!hideConcealed||!target.concealed));
 const focus=plan?assessHand(s.hands[0],s.exposed[0],plan.target,visible):allowed[0];
 coachLines=focus?[focus,...allowed.filter(row=>row.target.id!==focus.target.id).slice(0,1)]:[];
 coachTable=readTable(s,visible);
 coachTradeoff=naturalTradeoff(s,...coachLines);
 if(plan&&focus){
  // A callable discard is still on offer. Record its impact when the call resolves.
  if(!claims.length||s.outlook?.line!==pinned)s.outlook=trackOutlook(s.outlook,s,focus);
 }
 else delete s.outlook;
}
function playableCoachLines(){
 const rows=coachLines.filter(row=>!row.blocked);
 return !pinned&&coachTradeoff?.preferred===rows[1]&&rows.length===2?[rows[1],rows[0]]:rows;
}
function setCoachText(selector,value){
 const el=$(selector);
 if(el.textContent!==value)el.textContent=value;
}
function coachTurn(){
 return [s.handNumber,s.phase,s.turn,s.turns,s.passRound,s.passStep,s.discards.length].join('/');
}
function questionPosition(){
 return [coachTurn(),
  s.hands[0].map(t=>t.id).sort((a,b)=>a-b).join(','),[...selected].join(','),coachLines.map(r=>r.target.key).join(',')].join('/');
}
function askCoach(question){
 if(!s.guidedPlay||!question.trim())return;
 const packet=selected.size>1&&(s.phase==='charleston'||s.phase==='courtesy');
 const tile=packet?null:s.hands[0].find(t=>selected.has(t.id))??coachAdvice?.tile;
 submittedQuestion={text:question.trim(),position:questionPosition(),answer:answerCoachQuestion(s,coachLines,{
  question,tileKey:tile?.k,selectedIds:[...selected],table:coachTable,tradeoff:coachTradeoff,advice:coachAdvice
 })};
 $('#coach-question').value=submittedQuestion.text;
 renderCoach();
}
function renderCoachPrompts(advice,canAskTile){
 const tile=s.hands[0].find(t=>selected.has(t.id))??advice.tile;
 let action='',followup='What do the exposures tell me?',example='Ask about your rack or the table';
 if(s.phase==='charlestonChoice'){
  action='Should I start the second Charleston?';
  followup='';
  example='Should I stop the Charleston?';
 }else if(s.phase==='charleston'||s.phase==='courtesy'){
  const courtesy=s.phase==='courtesy';
  action=courtesy?'How many tiles should I pass?':'Which tiles should I pass?';
  if(selected.size===1&&tile)action='Should I pass '+G.tileName(tile.k)+'?';
  if(selected.size>1)action='Should I pass these tiles?';
  followup=courtesy?'Can I skip the courtesy pass?':s.passStep===2?'Should I pass blind?':'';
  example=courtesy?'Ask about your courtesy pass':'Ask about your Charleston pass';
 }else if(s.phase==='discard'&&s.turn===0){
  if(tile)action='Why discard '+G.tileName(tile.k)+'?';
  example='What if I discard the Flower?';
 }
 $('#coach-question').placeholder=example;
 $('#ask-tile').hidden=!action||!canAskTile;
 if(action)setCoachText('#ask-tile',action);
 $('#ask-table').hidden=!followup;
 if(followup)setCoachText('#ask-table',followup);
}
function coachMoveHeading(advice,hasWin,dead){
 if(hasWin)return 'Mahjong';
 if(dead)return 'Table watch';
 if(claims.length)return 'Call';
 if(advice.neededDiscard)return 'Last discard';
 if(s.phase==='discard'&&swaps.length&&!selected.size)return 'Joker exchange';
 const headings={charleston:'Pass',courtesy:'Courtesy pass',charlestonChoice:'Second Charleston',discard:'Discard',draw:'Draw'};
 return headings[s.phase]||'Your move';
}
function renderCoachPreview(panel,preview,next=false){
 const targets=preview?.targets;
 const key=targets?.length?[questionPosition(),preview.player,preview.tileKey,...targets.map(t=>t.key)].join('|'):'';
 if(panel.dataset.key===key&&!next)return;
 if(panel.dataset.key!==key){
  panel.dataset.key=key;
  panel.dataset.index='0';
  panel.open=false;
 }
 panel.hidden=!key;
 if(!key)return;
 if(!panel.firstElementChild)panel.append($('#coach-preview-template').content.cloneNode(true));
 if(next)panel.dataset.index=String((Number(panel.dataset.index)+1)%targets.length);
 const index=Number(panel.dataset.index),target=targets[index];
 const name=G.NAMES[preview.player];
 panel.querySelector('summary').textContent='See '+name+'’s possible hand';
 panel.querySelector('.coach-preview-line').textContent=targetLabel(target);
 panel.querySelector('.coach-preview-tiles').innerHTML=targetNotation(target,'',preview.tileKey);
 const groups=G.compatible(target,s.exposed[preview.player])??[];
 const sizes=[...new Set(groups.filter(([k])=>k===preview.tileKey).map(([,n])=>n))];
 const groupTypes=['','single','pair','pung','kong','quint','sextet'];
 const roles=sizes.map(n=>n<groupTypes.length?'a '+groupTypes[n]:'a group of '+n);
 panel.querySelector('.coach-preview-note').textContent=roles.length?G.tileName(preview.tileKey)+' fits '+roles.join(' or ')+'.':'';
 const button=panel.querySelector('.coach-preview-next');
 button.hidden=targets.length<2;
 if(!button.hidden){
  button.textContent='Example '+(index+1)+' of '+targets.length+' ›';
  button.setAttribute('aria-label','Show next example of '+preview.lineName+', currently '+(index+1)+' of '+targets.length);
 }
}
function renderCoach(){
 const el=$('#play-coach');
 el.hidden=!s.guidedPlay;
 if(el.hidden)return;
 $('#coach-body').hidden=Boolean(s.coachCollapsed);
 $('#coach-toggle').setAttribute('aria-expanded',String(!s.coachCollapsed));
 setCoachText('#coach-toggle-label',s.coachCollapsed?'Show coach':'Hide coach');
 const [focus,other]=coachLines;
 const dead=G.isDeadHand(s);
 const canDeclare=s.phase==='discard'&&s.turn===0||s.phase==='charleston'&&s.dealer===0&&s.passRound===1&&s.passStep===0;
 const hasWin=winningClaim||canDeclare&&G.winning(s.hands[0],s.exposed[0]);
 const playable=playableCoachLines();
 const describedLine=s.outlook?.note?pinned:coachTradeoff?.preferred?.target.id;
 const advice=turnAdvice(s,playable,{selected,claims,staging:pendingCallId!==null,receivedIds,swaps,describedLine,chosenLine:focus,table:coachTable});
 coachAdvice=advice;
 if(pinned&&focus&&claims.length&&advice.neededDiscard)s.outlook=trackOutlook(s.outlook,s,focus);
 const tracking=pinned&&focus&&!dead&&!hasWin&&s.outlook;
 const bestVariation=tracking&&rankedHands.find(row=>row.target.id===pinned);
 const comparingLines=pinned||['draw','discard','claim'].includes(s.phase);
 const tradeoff=comparingLines&&!dead&&!hasWin&&(!claims.length||advice.neededDiscard)&&coachTradeoff;
 const pivot=tracking&&(!claims.length||advice.neededDiscard)&&(tradeoff?
  tradeoff.preferred===other&&(!bestVariation||bestVariation.target.key===focus.target.key||naturalTradeoff(s,bestVariation,other)?.preferred===other):
  (!bestVariation||pivotReason(bestVariation,other,advice.scarceDiscard))&&pivotReason(focus,other,advice.scarceDiscard));
 const comparison=hasWin?{kind:'fit',title:'Mahjong',reason:''}:dead?{title:'Watch',reason:'Your hand is out for this round.'}:
  !focus?{title:'No matching hand',reason:'Try changing the hand picker filters.'}:
  tradeoff?tradeoff:pivot?{kind:'pivot',title:'Consider switching',reason:pivot}:tracking&&advice.neededDiscard&&!focus.blocked?holdVerdict(focus,other):
  pinned?handComparison(focus,other):{title:'',reason:''};
 const compareInDetails=claims.length>0&&pinned&&focus&&!focus.blocked&&!hasWin&&!advice.neededDiscard;
 const showChoice=Boolean(comparison.title)&&!compareInDetails&&!hasWin&&!dead;
 const namedLine=comparison.leader||(pivot?other?.target.name:['fit','blocked'].includes(comparison.kind)?focus?.target.name:'');
 $('#coach-hand').hidden=!showChoice&&!tracking;
 $('.coach-callout').hidden=!showChoice;
 setCoachText('#coach-leader',namedLine||'');
 setCoachText('#coach-verdict',comparison.title);
 $('#coach-mark').dataset.kind=comparison.kind||'';
 $('#coach-mark').hidden=!comparison.kind;
 setCoachText('#coach-mark',({blocked:'×',pivot:'⇄',fit:'✓'})[comparison.kind]||'');
 setCoachText('#coach-reason',showChoice?comparison.reason:'');
 $('#coach-tracker').hidden=!tracking;
 if(tracking){
  const status=tracking.status;
  setCoachText('#outlook-line',showChoice&&namedLine===focus.target.name?'Your line':'Your line · '+focus.target.name);
  setCoachText('#outlook-status',status);
  $('#coach-tracker').dataset.trend=status;
  setCoachText('#outlook-note',advice.neededDiscard?'':tracking.note);
 }
 $('#coach-move').hidden=(!advice.text&&!advice.defense)||(!focus&&showChoice&&!claims.length);
 setCoachText('#coach-move-heading',coachMoveHeading(advice,hasWin,dead));
 setCoachText('#coach-move-choice',advice.headline||'');
 setCoachText('#coach-move-reason',advice.headline?advice.reason||'':advice.text);
 setCoachText('#coach-defense',advice.defense||'');
 renderCoachPreview($('#coach-preview'),advice.preview);
 const questions=$('#coach-questions');
 if(questions.open&&questionTurn&&questionTurn!==coachTurn())questions.open=false;
 $('#coach-resume').hidden=!(s.phase==='wallSetup'||s.phase==='wallPush'||(s.turn!==0&&['draw','discard'].includes(s.phase)));
 renderCoachPrompts(advice,!hasWin&&!dead);
 if(submittedQuestion&&submittedQuestion.position!==questionPosition()){
  if($('#coach-question').value===submittedQuestion.text)$('#coach-question').value='';
  submittedQuestion=null;
 }
 setCoachText('#coach-answer',submittedQuestion?.answer.text||'');
 renderCoachPreview($('#coach-answer-preview'),submittedQuestion?.answer.preview);
 const switchButton=$('[data-action="coach-switch"]');
 switchButton.hidden=!pivot;
 if(pivot)setCoachText('[data-action="coach-switch"]','Switch to '+other.target.name);
 const details=dead||(!pinned&&!advice.text&&!tradeoff)?[]:coachLines.map(row=>{
  const label=row===focus&&pinned?'Chosen hand':'';
  const description=row.incompatible?'Conflicts with your exposures':
   `${row.away} tiles away · ${row.naturalsNeeded} missing for singles and pairs · ${row.target.points} card points`;
  return [label,row.target.name,description].filter(Boolean).join(' · ');
 }).concat(tradeoff?.details||[],advice.details||[]);
 if(submittedQuestion?.answer.details?.length)details.unshift(...submittedQuestion.answer.details);
 if(compareInDetails&&comparison.reason)details.unshift(comparison.reason);
 if(tracking){
  if(tracking.start!==null&&!focus.incompatible)details.push('When chosen: '+distanceLabel(tracking.start)+'. Now: '+distanceLabel(focus.away)+'.');
  if(!focus.incompatible){
   const copies=Object.entries(focus.helpful).map(([k,n])=>G.tileName(k)+' × '+n).join(', ');
   if(copies)details.push('Unseen tiles that improve this variation: '+copies+'. Total: '+focus.usefulCopies+'. These copies may be in the wall or another rack.');
   if(!tradeoff)for(const gap of focus.gaps)details.push(G.tileName(gap.key)+' for singles or pairs: '+gap.need+' needed, '+gap.unseen+' unseen.');
   if(focus.jokerDebt)details.push('Additional jokers needed even if you collect every available natural tile: '+focus.jokerDebt+'.');
  }
  for(const entry of tracking.history)details.push(entry.status+' · '+entry.note+(entry.away===null?'':' '+distanceLabel(entry.away)+'.'));
 }
 const disclosure=$('#coach-details');
 const reads=coachTable.details;
 $('#coach-opponents').hidden=!reads.length;
 const readHtml=reads.map(read=>`<li>${esc(read)}</li>`).join('');
 if($('#coach-opponents ul').innerHTML!==readHtml)$('#coach-opponents ul').innerHTML=readHtml;
 disclosure.hidden=!details.length&&!reads.length;
 if(disclosure.hidden)disclosure.open=false;
 const html=[...new Set(details)].map(detail=>`<li>${esc(detail)}</li>`).join('');
 if($('#coach-numbers').innerHTML!==html)$('#coach-numbers').innerHTML=html;
}
const distanceLabel=n=>n===0?'Ready for Mahjong':n+' tile'+(n===1?'':'s')+' away';
function distanceMarkup(id,away,move){
 const label=distanceLabel(away),change=move?.changes?.[id];
 if(!change||change.after!==away)return label;
 const closer=change.before>away;
 const description=esc((closer?'Closer':'Farther away')+' after your '+move.action+' ('+change.before+' → '+away+').');
 return label+' <span class="distance-arrow '+(closer?'closer':'farther')+'" title="'+description+'"><span aria-hidden="true">'+(closer?'↑':'↓')+'</span><span class="sr-only">'+description+'</span></span>';
}
function renderHands(){
 if(s.phase==='ended'||s.phase==='matchEnded')return;
 const dead=G.isDeadHand(s);
 const pinnedLine=targetHandDisplay==='line'&&!dead?targetFor(pinned,goalKey):null;
 const panel=$('#hands-panel');
 const open=showingLines();
 $('.side-panel').hidden=false;
 const oldScroll=s.guidedPlay?$('#hand-list')?.scrollTop||0:0;
 const focusedHand=panel.contains(document.activeElement)?document.activeElement.dataset.hand:null;
 const filterFocused=document.activeElement?.matches('#hands-panel [name="hide-concealed"]');
 const toggleFocused=document.activeElement?.id==='lines-toggle';
 const hand=s.hands[0],exposed=s.exposed[0];
 const rows=open&&!dead?rankedHands.filter(({target})=>(section==='All sections'||target.section===section)&&(!hideConcealed||!target.concealed)):[];
 if(s.guidedPlay&&pinned&&!dead){
  const chosenIndex=rows.findIndex(row=>row.target.id===pinned);
  if(chosenIndex>=0)rows[chosenIndex]=coachLines[0];
 }
 if(pinnedLine){
  const index=rows.findIndex(({target})=>target.id===pinnedLine.id);
  if(index>=0)rows.splice(index,1);
  const {matched,missing}=G.evaluate(hand,exposed,pinnedLine);
  rows.unshift({target:pinnedLine,away:matched<0?-1:missing,blocked:s.guidedPlay&&coachLines[0]?.blocked});
 }
 const move=currentLineMove(s);
 const contents=rows.map(({target,away,blocked})=>{
  const chosen=goalKey===target.key;
  const pin=target.id===pinnedLine?.id;
  const distance=away<0?'':distanceMarkup(target.id,away,move);
  const line=`<button class="hand-card ${chosen?'chosen':''}" data-hand="${target.id}" data-target-key="${target.key}" data-away="${away}" aria-pressed="${chosen}">
   <span class="hand-patterns"><span class="suggestion-label">${pin?'<span class="target-line-label">Target hand</span>':''}<strong>${esc(target.name)}</strong>${target.variant?`<span>${esc(target.variant)}</span>`:''}${away<0?'<span>No matching variation</span>':''}${chosen&&!pin?'<span class="following-badge">Chosen</span>':''}</span>${targetNotation(target)}</span>
   <span class="hand-values"><strong class="line-distance">${distance}</strong>${blocked?'<span>Blocked</span>':''}${target.concealed?'<span class="concealed-badge">C · Concealed</span>':''}<span class="card-points">${target.points} pt</span></span>
  </button>`;
  return pin?`<div class="pinned-line-row">${line}<div class="goal-actions-inline"><button class="text-button" data-action="clear-goal">Clear</button></div></div>`:line;
 }).join('');
 const heading=s.guidedPlay?'<h2 id="line-heading" tabindex="-1">Choose a line</h2>':
  `<button type="button" id="lines-toggle" class="text-button lines-toggle" data-action="toggle-hands" aria-expanded="${open}" aria-controls="card-lines"><span aria-hidden="true"></span>${open?'Card lines':'See all lines'}</button>`;
 const filter=open?`<label class="hide-concealed"><input name="hide-concealed" type="checkbox" ${hideConcealed?'checked':''}>Hide concealed hands</label>`:'';
 const empty='<p class="empty-recommendations">'+(dead?'No matching lines.':'No hands match your current filters.')+'</p>';
 const list=`<div id="hand-list" class="ordered-hands ranked-hands">${contents||empty}</div>`;
 panel.innerHTML=`<div class="card-intro">${heading}${filter}</div><div id="card-lines"${open?'':' hidden'}>${open?list:''}</div>${!open&&pinnedLine?list:''}`;
 if(oldScroll)$('#hand-list').scrollTop=oldScroll;
 if(focusedHand)panel.querySelector('[data-hand="'+CSS.escape(focusedHand)+'"]')?.focus({preventScroll:true});
 if(filterFocused)$('#hands-panel [name="hide-concealed"]')?.focus({preventScroll:true});
 if(toggleFocused)$('#lines-toggle')?.focus({preventScroll:true});
}
function targetFor(id,key){return id?G.TARGETS.find(t=>t.id===id&&t.key===key)??G.best(s.hands[0],s.exposed[0],id)?.target:null;}
function closestTargetVariations(){
 if(!pinned||G.isDeadHand(s))return [];
 const hand=s.hands[0],exposed=s.exposed[0];
 const closest=[];
 let best=Infinity,blockedBest=true;
 const visible=s.guidedPlay?G.visibleTileCounts(s):{};
 for(const target of lineVariations(pinned,exposed)){
  const {away,blocked}=assessHand(hand,exposed,target,visible);
  if(blocked&&!blockedBest)continue;
  if(blocked!==blockedBest||away<best){best=away;blockedBest=blocked;closest.length=0;}
  if(away===best)closest.push(target);
 }
 return closest;
}
function currentPlan(){
 const target=G.isDeadHand(s)?null:targetFor(pinned,goalKey);
 if(!target)return null;
 const hand=s.hands[0],exposed=s.exposed[0];
 return {target,...matchHandTiles(hand,exposed,target,jokerPlacements(target)),away:G.evaluate(hand,exposed,target).missing};
}
function renderHandFocus(plan,variations=closestTargetVariations()){
 const el=$('#hand-focus');el.hidden=!plan||targetHandDisplay==='line';el.classList.remove('is-preview');
 if(!plan){
  delete el.dataset.handId;delete el.dataset.targetKey;
  el.replaceChildren();
  return;
 }
 const {target}=plan;el.dataset.handId=target.id;el.dataset.targetKey=target.key;
 if(el.hidden){el.replaceChildren();return;}
 const hasJoker=s.hands[0].some(t=>t.k==='J');
 const renderGroup=g=>`<span class="goal-group ${g.exposed?'goal-exposed':''} ${jokerTargetGroup===g.index?'joker-destination':''}">${g.tiles.map(actual=>{
  const canPlace=!actual&&!g.exposed&&g.n>=3&&hasJoker,canFree=actual?.k==='J'&&!g.exposed,tag=canPlace||canFree?'button':'span';
  const action=canPlace?`data-action="goal-joker-group-${g.index}" aria-label="Use a joker in the ${G.tileName(g.k)} group"`:canFree?`data-action="free-goal-joker-${actual.id}" aria-label="Free this joker from the chosen hand"`:'';
  const title=canPlace?'Click this space, then click a joker on your rack':canFree?'Click to free this joker':actual?g.exposed?'Exposed':'In your rack':'Still needed';
  return `<${tag} class="goal-slot ${canPlace||canFree?'goal-slot-action':''}" ${action} title="${title}">${tile(g.k,'goal-tile',false,actual?'goal-have':'goal-missing')}${actual?.k==='J'?'<span class="goal-joker">J</span>':''}</${tag}>`;
 }).join('')}</span>`;
 const pattern=patternBlocks(target).map(indexes=>`<span class="goal-block">${indexes.map(index=>renderGroup(plan.groups[index])).join('')}</span>`).join('');
 if(!$('.goal-header')){
  el.innerHTML='<div class="goal-header"><div class="goal-heading"></div><div class="goal-actions"></div></div><div class="goal-pattern"></div><div class="goal-footer" hidden></div>';
 }
 const previewFocused=document.activeElement?.matches('#hand-focus [data-action="next-goal-preview"]');
 const position=variations.findIndex(({key})=>key===target.key)+1;
 const previewLabel=`Preview ${position} of ${variations.length}`;
 const previewButton=position&&variations.length>1?`<button class="text-button goal-preview-next" data-action="next-goal-preview" aria-label="${previewLabel}. Show the next equally close variation.">${previewLabel} <span aria-hidden="true">›</span></button>`:'';
 $('.goal-heading').innerHTML=`<strong class="goal-state">Target hand</strong><span>${esc(targetLabel(target))}</span>${target.concealed?'<span class="concealed-badge">C · Concealed</span>':''}<strong class="goal-count">${plan.compatible?distanceMarkup(target.id,plan.away,currentLineMove(s)):'Conflicts with your exposures'}</strong>${previewButton}`;
 $('.goal-actions').innerHTML='<span class="goal-secondary"><button class="text-button" data-action="clear-goal">Clear</button></span>';
 $('.goal-pattern').innerHTML=pattern;
 const footer=$('.goal-footer');footer.hidden=jokerTargetGroup===null;
 footer.innerHTML=footer.hidden?'':'<span class="joker-instruction">Click a joker on your rack · Esc cancels</span>';
 if(previewFocused)(el.querySelector('[data-action="next-goal-preview"]')??el.querySelector('[data-action="clear-goal"]'))?.focus({preventScroll:true});
}
function chooseHand(id,key){
 if(targetHandDisplay==='line'&&id===pinned){clearHand();return;}
 const target=targetFor(id,key);
 if(!target||!matchHandTiles(s.hands[0],s.exposed[0],target,jokerPlacements(target)).compatible){
  toast('This hand conflicts with your exposed tiles.');
  return;
 }
 if(pinned!==id||goalKey!==target.key)delete s.outlook;
 pinned=id;
 goalKey=target.key;
 jokerTargetGroup=null;
 render();
 const chosen=$('#hand-list .hand-card.chosen');
 chosen?.focus({preventScroll:true});
 if(targetHandDisplay==='line'){
  if(s.guidedPlay)$('#hand-list').scrollTop=0;
  else chosen?.scrollIntoView({block:'nearest',inline:'nearest'});
 }
}
function clearHand(){
 const line=showingLines()?pinned:null;
 pinned=null;goalKey=null;jokerTargetGroup=null;
 delete s.outlook;
 render();
 const row=line?$('#hand-list [data-hand="'+CSS.escape(line)+'"]'):null;
 (row??$('#line-heading, #lines-toggle'))?.focus({preventScroll:true});
}
function showFinishedTable(phase,content){
 const board=$('#table');
 const enteringResult=!board.classList.contains('match-complete');
 board.classList.add('match-complete');
 board.style.height='';
 board.dataset.phase=phase;
 $('.opponent-row').hidden=true;
 $('.player-zone').hidden=true;
 $('#hand-focus').hidden=true;
 $('#play-coach').hidden=true;
 $('.side-panel').hidden=true;
 $('#table-center').innerHTML=content;
 renderTableTools();
 if(enteringResult&&board.getBoundingClientRect().top<0)board.scrollIntoView({block:'start'});
}
function renderMatchEnd(){
 const result=s.matchResult,names=result.winners.map(p=>G.NAMES[p]),title=names.length===1?(result.winners[0]===0?'You win':names[0]+' wins'):names.length===4?'A four-way tie':names.join(' and ')+' tie';
 for(const p of [1,2,3])$('#seat'+p).innerHTML='';$('#rack').innerHTML='';$('#your-exposures').innerHTML='';$('#actions').innerHTML='';
 $('.header-new-game').hidden=true;
 const scores=`<div class="match-summary"><h2>${esc(title)}</h2><table class="match-scores"><thead><tr><th>Player</th><th>Points</th></tr></thead><tbody>${result.scores.map((score,p)=>({p,score})).sort((a,b)=>b.score-a.score).map(({p,score})=>`<tr class="${result.winners.includes(p)?'match-winner':''}"><td>${G.NAMES[p]}</td><td>${score>0?'+':''}${score}</td></tr>`).join('')}</tbody></table><p>Four rounds complete. Start a new game?</p><div class="match-actions">${btn('Start new game','new')}</div></div>`;
 showFinishedTable('matchEnded',scores+roundReviewMarkup(result.lastHand));
}
function render(){
 normalizeMatch(s);
 s.allowDeadHands=!legalCallsOnly;
 const received=prepareTable(s);if(received!==null)receivedIds=new Set(received);
 if(s.dealer!==0&&beforeFirstPass(s))G.declare(s,s.dealer);
 if(Array.isArray(s.rackOrder))s.rackOrder=retainRackOrder(s.hands[0],s.rackOrder);
 const choosingCall=claims.length>0||s.phase==='claim';
 claims=prepareDiscardClaims(s,callFilterLine());
 const variations=closestTargetVariations();
 if(variations.length&&!variations.some(({key})=>key===goalKey)){
  goalKey=variations[0].key;jokerTargetGroup=null;
 }
 const plan=currentPlan();
 for(const {kind,player,key} of G.takeOpponentMoves(s)){
  const name=G.NAMES[player],tile=G.tileName(key);
  tableNoticeQueue.push({message:kind==='call'?`${name} called ${tile}.`:`${name} swapped ${tile} for a joker.`});
 }
 showNextTableNotice();
 winningClaim=claims.find(option=>option.win);
 if(pendingCallId!==null&&(!claims.length||winningClaim||pendingCallId!==s.discards.at(-1)?.tile.id)){
  pendingCallId=null;
  selected.clear();
 }
 swaps=G.exchanges(s,0).flatMap(option=>s.exposed[option.owner][option.group].tiles
  .filter(tile=>tile.k==='J').map(tile=>({...option,joker:tile.id})));
 if(choosingCall&&selected.size&&!claims.some(({n})=>n>selected.size))selected.clear();
 if(s.turn!==0||s.phase!=='discard')swapMessage='';
 finalizeRound(s,s.winner===0?goalKey:null);
 const completed=finishMatch(s);
 $('.play-area').classList.toggle('guided-layout',s.guidedPlay&&!['ended','matchEnded'].includes(s.phase));
 if(completed){pinned=null;goalKey=null;selected.clear();try{localStorage.setItem('parlor-last-match',JSON.stringify(completed));}catch{}}
 document.documentElement.dataset.tileStyle=tileStyle;
 if(s.phase==='matchEnded'){renderMatchEnd();save();clearTimeout(botTimer);return;}
 const newButton=$('.header-new-game');newButton.hidden=false;newButton.dataset.action=s.practiceSession?'return-game':'new';newButton.innerHTML=s.practiceSession?(regularReturn?'<span aria-hidden="true">←</span> Resume saved game':'Start a regular game'):'<span aria-hidden="true">＋</span> New game';
 if(s.phase==='ended'){
  const next=s.practiceSession?btn('Deal a new practice rack','practice-again'):btn('Next round','next-round');
  showFinishedTable('ended',roundReviewMarkup(s,next));save();clearTimeout(botTimer);return;
 }
 const board=$('#table');
 board.classList.remove('match-complete');board.dataset.phase=s.phase;$('.opponent-row').hidden=false;$('.player-zone').hidden=false;
 const signals=handSignals(plan,s.hands[0]);matchingIds=new Set(plan?[...plan.ids,...plan.exposedIds]:[]);usableJokerIds=signals.usableJokers;winningJokerIds=signals.winningJokers;
 neededDiscardKeys=signals.needed;[1,2,3].forEach(renderSeat);
 $('#rack').style.setProperty('--tiles',s.hands[0].length);
 $('#rack').innerHTML=s.hands[0].map(t=>tile(t,'',!G.isDeadHand(s))).join('');
 renderYourExposures();$('#rack-count').innerHTML=`<strong>${s.wall.length}</strong> left in wall`;
 $('.seat-wind').textContent=G.windFor(0,s.dealer).toUpperCase()+(s.dealer===0?' · DEALER':'');
 updateCoachHands(plan);renderCoach();
 renderTableTools();renderCenter();renderActions();renderHandFocus(plan,variations);renderHands();save();scheduleBot();updateBoardSpace();revealFreshTile();
}
function revealFreshTile(){
 const key=s.drawn!=null?'draw:'+s.drawn:'pass:'+([...receivedIds].join(','));
 if(key===lastFreshKey)return;lastFreshKey=key;
 const fresh=$('#rack .drawn')||$('#rack .received'),scroll=$('.rack-scroll');if(!fresh)return;
 const tileBox=fresh.getBoundingClientRect(),box=scroll.getBoundingClientRect();
 if(tileBox.right>box.right-6)scroll.scrollLeft+=tileBox.right-box.right+6;
 else if(tileBox.left<box.left+6)scroll.scrollLeft+=tileBox.left-box.left-6;
}
function updateBoardSpace(){
 const board=$('#table'),rack=$('.player-zone'),north=$('#seat2'),pool=$('#discards'),mobile=innerWidth<=760;
 if(board.classList.contains('match-complete'))return;
 const latest=pool?.querySelector('.latest-discard-wrapper');
 const landscape=landscapeLayout.matches;
 const rackHeight=rack.offsetHeight;
 const passingTiles=['charleston','charlestonChoice','courtesy'].includes(s.phase);
 const bottom=rackHeight+(landscape?(passingTiles?8:18):mobile?25:36);
 // Leave room for the full call button and its marker above the rack.
 const discardSpace=Math.max(57,(latest?.offsetHeight||0)+13);
 const center=s.guidedPlay&&passingTiles?12:landscape?(passingTiles?6:discardSpace):mobile?(passingTiles?50:100):150;
 const mobileBase=passingTiles?380:Math.min(530,Math.max(414,innerHeight-125));
 const viewportHeight=window.visualViewport?.scale===1?window.visualViewport.height:innerHeight;
 const boardTop=board.getBoundingClientRect().top+scrollY;
 const base=s.guidedPlay?0:landscape?viewportHeight-boardTop-40:mobile?mobileBase:Math.min(600,Math.max(500,innerHeight-110));
 const top=Math.max(mobile?32:70,north.offsetHeight+(mobile?12:24));
 const normalHeight=landscape?Math.max(base,bottom+center+26):Math.max(base,top+bottom+center+16);
 const rackInset=parseFloat(getComputedStyle(rack).bottom)||0;
 const rackClearance=rackHeight+board.offsetHeight-board.clientHeight+rackInset+8;
 const sideBudget=(landscape?Math.max(normalHeight,viewportHeight-boardTop-6):normalHeight)-rackClearance;
 let height=normalHeight;
 if(!landscape)board.style.setProperty('--opponent-zone-height',top+'px');
 board.style.setProperty('--rack-zone-height',rackHeight+'px');
 // Size both side racks against the normal table, then make room for any extra groups.
 for(const player of [1,3]){
  const seat=$('#seat'+player),slot=seat.querySelector('.exposed-tile-slot');
  const inset=player===1?'--landscape-right-inset':'--landscape-left-inset';
  if(!slot){if(landscape)board.style.setProperty(inset,seat.offsetWidth+12+'px');continue;}
  const split=seat.classList.contains('split-exposures');
  const columns=landscape?[...seat.querySelectorAll('.exposure')]:split?[...seat.querySelectorAll('.side-column')]:[seat.querySelector('.bot-exposed')];
  const sizes=columns.map(column=>{
   const count=column.querySelectorAll('.exposed-tile-slot').length;
   return {height:column.offsetHeight,count:landscape&&count>4?3:count};
  });
  const currentFaceWidth=slot.offsetHeight;
  const columnTop=seat.offsetTop+seat.offsetHeight-Math.max(...sizes.map(size=>size.height));
  const fittingWidth=Math.min(...sizes.map(size=>currentFaceWidth+Math.floor((sideBudget-columnTop-size.height)/size.count)));
  const minimum=landscape?19:mobile?(split?22:24):28,maximum=landscape?25:mobile?(split?24:30):38;
  const width=Math.max(minimum,Math.min(maximum,fittingWidth));
  seat.style.setProperty('--side-face-width',width+'px');
  seat.style.setProperty('--side-face-height',Math.round(width*54/38)+'px');
  seat.style.setProperty('--side-number-size',Math.max(10,Math.round(width*14/38))+'px');
  seat.style.setProperty('--side-art-top',Math.round(width*18/38)+'px');
  seat.style.setProperty('--side-art-space',Math.round(width*22/38)+'px');
  const fittedBottom=columnTop+Math.max(...sizes.map(size=>size.height+(width-currentFaceWidth)*size.count));
  height=Math.max(height,fittedBottom+rackClearance);
  if(landscape)board.style.setProperty(inset,seat.offsetWidth+12+'px');
 }
 if(landscape){
  const landscapeTop=north.offsetTop+north.offsetHeight+4;
  board.style.setProperty('--opponent-zone-height',landscapeTop+'px');
  height=Math.max(height,landscapeTop+bottom+center);
 }
 height=Math.ceil(height);
 if(board.style.height!==height+'px')board.style.height=height+'px';
 if(latest&&lastDiscardShown!==s.discards.at(-1)?.tile.id){lastDiscardShown=s.discards.at(-1)?.tile.id;const box=pool.getBoundingClientRect(),tile=latest.getBoundingClientRect(),tileTop=tile.top-box.top+pool.scrollTop,tileBottom=tile.bottom-box.top+pool.scrollTop+8;if(tileTop<pool.scrollTop)pool.scrollTop=Math.max(0,tileTop-5);else if(tileBottom>pool.scrollTop+pool.clientHeight)pool.scrollTop=tileBottom-pool.clientHeight;}
}
function renderTableTools(){
 const passingTiles=['charleston','charlestonChoice','courtesyChoice','courtesy'].includes(s.phase);
 $('#charleston-info').hidden=!passingTiles;
 const coachButton=$('#table-coach');
 coachButton.hidden=['ended','matchEnded'].includes(s.phase);
 coachButton.dataset.action=s.guidedPlay?'turn-off-coach':'open-coach';
 setCoachText('#table-coach',s.guidedPlay?'Turn off coaching':'Coach me');
 $('#table-discards').hidden=s.phase==='matchEnded'||!s.discards.length;
 if(!passingTiles)return;
 applyCharlestonGuidePreference();
 const step=s.phase==='charleston'?`${s.passRound}-${s.passStep}`:s.phase==='courtesyChoice'?'courtesy':s.phase;
 for(const label of document.querySelectorAll('[data-charleston-step]')){
  const key=label.dataset.charlestonStep;
  if(key===step)label.setAttribute('aria-current','step');
  else label.removeAttribute('aria-current');
  const [round,index]=key.split('-').map(Number);
  const complete=round===1&&(s.phase!=='charleston'||s.passRound===2||index<s.passStep)
   ||round===2&&s.passRound===2&&(s.phase!=='charleston'||index<s.passStep);
  label.classList.toggle('is-complete',complete);
 }
 const current=step==='charlestonChoice'?'Pause: start the optional second Charleston or stop and go to the courtesy pass.'
  :step==='courtesy'?'Courtesy pass: exchange 0 to 3 tiles with the opposite player.'
  :`${s.passRound===1?'First':'Second'} Charleston: pass ${s.passRound===1?['Right','Opposite','Left'][s.passStep]:['Left','Opposite','Right'][s.passStep]}.`;
 if($('#charleston-current').textContent!==current)$('#charleston-current').textContent=current;
}
function scheduleBot(){clearTimeout(botTimer);if(modal.open||(s.guidedPlay&&$('#coach-questions').open))return;if(s.phase==='wallSetup'){botTimer=setTimeout(()=>{if(s.setupStep<=s.wallIndex)s.setupStep++;else G.finishSetup(s);render();},s.setupStep===0?900:1800);return;}if(s.phase==='wallPush'){botTimer=setTimeout(()=>{finishWallPush(s);render();},1800);return;}if(s.turn!==0&&['draw','discard'].includes(s.phase))botTimer=setTimeout(()=>{G.botStep(s);selected.clear();playSound();render();},1100);}
function charlestonHelp(){show('Charleston rules',`<p>Everyone exchanges tiles at the same time. Your right is Mabel, across is Rose, and left is June. You keep the same number of tiles on your rack after every pass.</p><div class="lesson-sequence"><strong>1. First Charleston · required</strong><span>RIGHT → ACROSS → LEFT</span><p>Choose 3 unwanted tiles each time. The third pass (left) allows a blind pass.</p><strong>2. Second Charleston · optional</strong><span>LEFT → ACROSS → RIGHT</span><p>Any player can stop before this round begins. Once begun, complete all 3 passes. The final right pass allows a blind pass.</p><strong>3. Courtesy pass · optional</strong><span>ACROSS · 0, 1, 2, OR 3 TILES</span><p>You exchange with Rose across the table. Mabel and June make their own agreement. Here, Rose accepts your choice; Mabel and June agree on 3 each.</p></div><h3>What is a blind pass?</h3><p>On the first left or final right, you can keep more of your rack. Select fewer than 3 of your own tiles. The rest are taken from the packet coming to you and passed onward <strong>without looking</strong>. Select none to pass all 3 incoming tiles unseen.</p><p><strong>Never pass jokers.</strong> Our arrows show the route; received tiles have a small NEW marker. The next pass is ready automatically. Unseen tiles stay face down.</p><div class="modal-actions">${btn('Back to the table','close')}${btn('See card rules','card-rules','outline')}</div>`,'');}
function rules(){show('How to play',`<p>Build a 14-tile hand that matches a line on your 2026 NMJL card. The table uses the 2026 card’s allowed hands, suit variations, and joker rules.</p><h3>First, the Charleston</h3><p>Pass right, across, left. A second round (left, across, right) is optional, followed by an optional courtesy pass across. Jokers stay on your rack.</p>${btn('Walk me through the Charleston','charleston-help','outline small')}<h3>Then, draw and discard</h3><p>East begins with 14 tiles and discards first. East rotates to the next player each hand. On later turns, draw a tile, consider a joker exchange, then discard.</p><h3>Calling a tile</h3><p>We pause when you can make an exposure or win on a discard. Settings lets you limit calls to exposures that fit the card. Singles and pairs can only be called for Mahjong. Concealed hands cannot have prior exposures.</p><p>Use the <strong>Calls</strong> button under your rack to switch between all eligible calls and calls that help the hand you’re going for. Winning calls always appear.</p><h3>Jokers and dragons</h3><p>Gold highlights show usable jokers while leaving them unassigned. To place one in your chosen hand, click a faded space in a group of three or more, then click the joker on your rack. Click its J badge to free it. Called exposures let you select your own tiles, including jokers. Jokers can fill identical groups of 3 or more, never singles or pairs. Replace a joker in an exposure with its natural tile on your turn. Bams match green dragons; craks match red; dots match white (soap). A zero is a white dragon, not a joker.</p><h3>Choose a hand to practice</h3><p>The hand list shows all card lines, starting with the closest. Each row shows one way to build the hand with your current tiles. Choose a row to highlight matching tiles and keep that target below your rack.</p><p>You have unlimited thinking time. A computer player calls your hand dead if you commit an exposure that fits no card line. The game scores four rounds before declaring a winner.</p><div class="modal-actions">${btn('Let’s play','close')}${btn('Read the rules','card-rules','outline')}</div>`,'AMERICAN MAHJONG · 2026');}
function tileGuide(){show('Tile guide',`<p>A standard American set has 152 tiles: 108 suit tiles, 28 winds and dragons, 8 flowers, and 8 jokers.</p>${[['Bams',['B1','B2','B3','B4','B5','B6','B7','B8','B9']],['Craks',['C1','C2','C3','C4','C5','C6','C7','C8','C9']],['Dots',['D1','D2','D3','D4','D5','D6','D7','D8','D9']],['Winds',['E','S','W','N']],['Dragons',['G','R','H']],['Special',['F','J']]].map(([l,ks])=>`<div class="tile-guide-row"><label>${l}</label>${ks.map(k=>tile(k,'mini')).join('')}</div>`).join('')}<p><strong>White dragon = soap = 0.</strong> It can be a dragon or the zero in a year hand. Flowers are interchangeable; jokers have their own rules.</p>`,'THE TILE GUIDE');}
function cancelPass(){
 if(activePass){activePass.cancelled=true;activePass.layer?.remove();activePass=null;}
 passing=false;
}
async function runPass(){
 if(passing||!['charleston','courtesy'].includes(s.phase))return;
 const game=s,ids=[...selected],isCourtesy=game.phase==='courtesy';
 if(isCourtesy)game.courtesyCount=ids.length;
 receivedIds.clear();passing=true;
 const run={game,ids,cancelled:false,layer:null};activePass=run;render();
 const dir=isCourtesy?2:(game.passRound===1?[1,2,3]:[3,2,1])[game.passStep],layer=document.createElement('div');
 run.layer=layer;layer.className='tile-flight-layer';layer.setAttribute('aria-hidden','true');
 const board=$('#table').getBoundingClientRect(),positions=[$('#rack'),$('#seat1'),$('#seat2'),$('#seat3')].map(el=>{const r=el.getBoundingClientRect();return [(r.left+r.width/2-board.left)/board.width*100,(r.top+r.height/2-board.top)/board.height*100];});
 layer.innerHTML=positions.map(([x,y],i)=>{const b=positions[(i+dir)%4];return `<div class="flying-packet" style="--sx:${x}%;--sy:${y}%;--ex:${b[0]}%;--ey:${b[1]}%">${'<i class="tile-back"></i>'.repeat(isCourtesy?(i%2===0?game.courtesyCount:game.otherCourtesyCount):3)}</div>`;}).join('');
 $('#table').append(layer);await new Promise(r=>setTimeout(r,1000));
 if(run.cancelled||activePass!==run||s!==game)return;
 try{
  passTiles(game,ids);
  if(isCourtesy)tableNoticeQueue.push({kind:'play-start',message:'Passing complete. Play begins.'});
  selected.clear();playSound();
 }catch(e){toast(e.message);}
 activePass=null;passing=false;layer.remove();render();
}
function beforeFirstPass(game){return game.phase==='charleston'&&game.passRound===1&&game.passStep===0&&scoringMode(game)==='tournament';}
function roundReviewMarkup(round,action=''){
 const winner=round.winner;
 const title=winner==null?'Wall game':winner===0?'You won this round':G.NAMES[winner]+' wins this round';
 const winType=round.scoreResult?.winType===undefined?round.winType:round.scoreResult.winType;
 const source=winner==null?'':winSourceText(winType,round.scoreResult?.discarder??round.winningDiscarder);
 const hands=reviewRoundHands(round);
 const reviews=winner==null?hands:[hands[winner],...hands.filter(hand=>hand.player!==winner)];
 const faces=tiles=>tiles.map(item=>tile(item,'result-tile')).join('');
 const cards=reviews.map(({player,target,missing,groups,extras})=>{
  const won=player===winner;
  const score=round.scoreResult?.mode==='tournament'?round.scoreResult.deltas[player]:0;
  const distance=won?'Mahjong':G.isDeadHand(round,player)?'Dead hand':missing===null?'No eligible line':`${missing} ${missing===1?'tile':'tiles'} away`;
  const line=target?`<div class="review-line">${esc(targetLabel(target))}${won?' · '+target.points+' card pts':''}${target.concealed?' · Concealed':''}</div>${targetNotation(target,'review-notation')}`:'';
  const matched=groups.map(group=>`<span class="winning-group ${group.exposed?'winning-exposed':''}">${faces(group.tiles)}</span>`).join('');
  const extra=extras.length?`<span class="review-extra"><span class="review-extra-label">Extra tiles</span><span class="winning-group">${faces(extras)}</span></span>`:'';
  return `<article class="review-hand${won?' review-winner':''}"><div class="review-hand-head"><strong>${G.NAMES[player]}</strong><span>${[distance,score?formatScore(score):''].filter(Boolean).join(' · ')}</span></div>${line}<div class="review-tiles">${matched}${extra}</div></article>`;
 });
 const wall=round.wall;
 const wallReview=winner!=null&&Array.isArray(wall)?`
  <section class="review-hand review-wall" aria-labelledby="review-wall-title">
   <div class="review-hand-head">
    <h3 id="review-wall-title">Tiles left in the wall</h3>
    <span>${wall.length} ${wall.length===1?'tile':'tiles'}</span>
   </div>
   ${wall.length?`<div class="review-tiles">${faces([...wall].reverse())}</div>`:''}
  </section>`:'';
 return `<div class="round-result"><div class="round-result-head"><div><h2>${title}</h2>${source?`<p class="round-win-source">${esc(source)}</p>`:''}</div>${action}</div><div class="round-hands">${cards.join('')}</div>${wallReview}</div>`;
}
function renderSelection(){
 document.querySelectorAll('#rack [data-tile]').forEach(t=>{
  const active=selected.has(Number(t.dataset.tile));
  t.classList.toggle('selected',active);t.setAttribute('aria-pressed',String(active));
 });
 if(pendingCallId!==null)renderYourExposures();
 renderActions();renderCoach();
}
function beginCall(){
 if(!claims.length||winningClaim||pendingCallId!==null)return false;
 pendingCallId=s.discards.at(-1).tile.id;
 selected.clear();
 jokerTargetGroup=null;
 mobileArrange=false;
 render();
 return pendingCallId!==null;
}
function cancelCall(){
 if(pendingCallId===null)return;
 if(pendingCallId===s.discards.at(-1)?.tile.id)passDiscard(s);
 pendingCallId=null;
 selected.clear();
 render();
 $('#actions [data-action="draw"]')?.focus({preventScroll:true});
}
function selectRackTile(id){
 if(passing||(mobileArrange&&touchRack()))return;
 const item=s.hands[0].find(tile=>tile.id===id);
 if(!item)return;
 if(jokerTargetGroup!==null&&pendingCallId===null){
  const target=targetFor(pinned,goalKey);
  if(item.k==='J'&&target){
   const placed=placeJoker(s.hands[0],s.exposed[0],target,jokerPlacements(target),id,jokerTargetGroup);
   if(!placed){toast('That group cannot use another joker.');return;}
   s.jokerPlacements[target.key]=placed;jokerTargetGroup=null;render();return;
  }
  jokerTargetGroup=null;renderHandFocus(currentPlan());
 }
 if(winningClaim)return;
 const passingTiles=['charleston','courtesy'].includes(s.phase);
 const discarding=s.phase==='discard'&&s.turn===0;
 if(!claims.length&&!passingTiles&&!discarding)return;
 if(passingTiles&&item.k==='J'){toast('Jokers are never passed in the Charleston.');return;}
 if(claims.length){
  if(item.k!==s.discards.at(-1).tile.k&&item.k!=='J'){toast('Choose a matching tile or joker.');return;}
  if(pendingCallId===null){
   if(!beginCall())return;
   $('#rack [data-tile="'+id+'"]')?.focus({preventScroll:true});
  }
 }
 swapMessage='';
 if(selected.has(id))selected.delete(id);
 else{
  if(discarding)selected.clear();
  const limit=claims.length?Math.max(...claims.map(({n})=>n-1)):3;
  if(selected.size>=limit){toast('Tap a selected tile to remove it first.');return;}
  selected.add(id);
 }
 renderSelection();
}
function exposeSelectedTiles(){
 if(pendingCallId===null||pendingCallId!==s.discards.at(-1)?.tile.id)return;
 const options=discardClaims(s,callFilterLine());
 if(!options.length||options.some(option=>option.win))return;
 const option=exposureChoice(options,selected,s.hands[0],s.discards.at(-1).tile.k);
 if(!option)return;
 G.claim(s,0,{...option,ids:[...selected]});pendingCallId=null;selected.clear();playSound();render();
}
function swapExposedJoker(id){
 const swap=swaps.find(({joker})=>joker===id);
 if(!swap||!exchangeJoker(s,id))return;
 if(modal.dataset.view==='joker-choices')modal.close();
 selected.delete(swap.natural);receivedIds.delete(swap.natural);receivedIds.add(id);
 if(s.drawn===swap.natural)s.drawn=null;
 if(Array.isArray(s.rackOrder))s.rackOrder=s.hands[0].map(tile=>tile.id);
 swapMessage=`Swapped ${G.tileName(swap.k)} for a joker.`;
 playSound();render();
 const returned=$('#rack [data-tile="'+id+'"]');
 returned?.scrollIntoView({block:'nearest',inline:'nearest'});
 returned?.focus({preventScroll:true});
}
function arrangeTile(id,insertion){if(passing||s.phase==='wallSetup')return;if(moveRackTile(s.hands[0],id,insertion)){s.rackOrder=s.hands[0].map(t=>t.id);render();$('#rack [data-tile="'+id+'"]').focus({preventScroll:true});}}
function discardTile(id){if(passing||s.turn!==0||s.phase!=='discard'||!s.hands[0].some(t=>t.id===id))return;G.discard(s,id);selected.clear();playSound();render();}
installRackArrangement({rack:$('#rack'),canArrange:e=>!passing&&!['wallSetup','ended','matchEnded'].includes(s.phase)&&(e?.pointerType!=='touch'||mobileArrange),onMove:arrangeTile,onPause:()=>clearTimeout(botTimer),onResume:scheduleBot});
$('#coach-toggle').addEventListener('click',()=>{
 s.coachCollapsed=!s.coachCollapsed;
 if(s.coachCollapsed)$('#coach-questions').open=false;
 renderCoach();save();scheduleBot();
});
$('#coach-form').addEventListener('submit',event=>{
 event.preventDefault();
 askCoach($('#coach-question').value);
});
$('#coach-prompts').addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(button)askCoach(button.textContent);
});
$('#play-coach').addEventListener('click',event=>{
 const next=event.target.closest('.coach-preview-next');
 if(!next)return;
 const panel=next.closest('.coach-preview');
 renderCoachPreview(panel,panel.id==='coach-preview'?coachAdvice?.preview:submittedQuestion?.answer.preview,true);
});
$('#coach-questions').addEventListener('toggle',event=>{
 questionTurn=event.currentTarget.open?coachTurn():'';
 scheduleBot();
});
$('#coach-resume').addEventListener('click',()=>{
 $('#coach-questions').open=false;
 $('#coach-questions summary').focus();
});
const menuButton=$('#game-menu-toggle'),gameMenu=$('#header-actions');
const gameMenuOpen=()=>menuButton.getAttribute('aria-expanded')==='true';
function closeGameMenu(restoreFocus=false){
 if(!gameMenuOpen())return;
 if(restoreFocus)menuButton.focus({preventScroll:true});
 menuButton.setAttribute('aria-expanded','false');
}
menuButton.addEventListener('click',()=>menuButton.setAttribute('aria-expanded',String(!gameMenuOpen())));
gameMenu.addEventListener('click',e=>{
 if(e.target.closest('button,a'))closeGameMenu(true);
});
const compactGameMenu=matchMedia('(max-width: 820px), (orientation: landscape) and (max-width: 1050px) and (max-height: 500px)');
compactGameMenu.addEventListener('change',()=>closeGameMenu());
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(gameMenuOpen()){closeGameMenu(true);e.preventDefault();return;}
 if(pendingCallId!==null&&!modal.open){cancelCall();return;}
 if(jokerTargetGroup!==null&&!(modal.open&&modal.dataset.view==='discards')){jokerTargetGroup=null;render();}
});
document.addEventListener('dblclick',e=>{const t=e.target.closest('#rack [data-tile]');if(!t||(mobileArrange&&touchRack()))return;e.preventDefault();try{discardTile(Number(t.dataset.tile));}catch(error){toast(error.message);}});
document.addEventListener('click',async e=>{
 if(!e.target.closest('#game-menu-toggle,#header-actions'))closeGameMenu();
 const t=e.target.closest('#rack [data-tile]');
 if(t&&!t.disabled){selectRackTile(Number(t.dataset.tile));return;}
 const hand=e.target.closest('[data-hand]');if(hand){chooseHand(hand.dataset.hand,hand.dataset.targetKey);return;}const a=e.target.closest('[data-action]')?.dataset.action;if(!a)return;
 if(a!=='show-discards'&&!(a==='close'&&modal.dataset.view==='discards')&&!a.startsWith('goal-joker-group-')&&!a.startsWith('free-goal-joker-'))jokerTargetGroup=null;
 try{
 if(a==='settings'||a==='tile-styles'){showSettings();}
 else if(a==='call-rules-info'){showCallRulesInfo();}
 else if(a==='call-rules-back'){showSettings();$('#modal [data-action="call-rules-info"]').focus();}
 else if(a==='show-discards'){showDiscards();}
 else if(a==='joker-choices'){showJokerChoices();}
 else if(a==='learn'||a==='hint'){showLearn();}
 else if(a==='open-coach'){
  s.guidedPlay=true;s.coachCollapsed=false;
  render();
  $('#coach-toggle').focus();
 }
 else if(a==='turn-off-coach'){
  const returnFocus=document.activeElement===menuButton?menuButton:$('#table-coach');
  s.guidedPlay=false;s.coachCollapsed=false;
  $('#coach-details').open=false;$('#coach-questions').open=false;$('#coach-question').value='';
  render();returnFocus.focus({preventScroll:true});
 }
 else if(a==='learn-hands'){modal.close();pickerOpen=true;render();}
 else if(a==='practice-again'){beginPractice();}
 else if(a==='return-game'){returnToGame();}
 else if(a==='learn-mahjong'){modal.close();if(G.declare(s,0))render();}
 else if(a==='learn-declare-discard'){modal.close();declareDiscard();}
 else if(a==='arrange'){mobileArrange=!mobileArrange;renderActions();}
 else if(a==='scores'){showScores();}
 else if(a==='declare-discard'){declareDiscard();}
 else if(a==='clear-goal'){clearHand();}
 else if(a==='coach-switch'){
  const alternative=coachLines[1];
  if(alternative&&!$('[data-action="coach-switch"]').hidden){
   chooseHand(alternative.target.id,alternative.target.key);
   const list=$('#hand-list'),chosen=list.querySelector('.chosen');
   if(chosen)list.scrollTop+=chosen.getBoundingClientRect().top-list.getBoundingClientRect().top;
  }
 }
 else if(a==='next-goal-preview'){
  const variations=closestTargetVariations();
  if(variations.length>1){
   const index=variations.findIndex(({key})=>key===goalKey);
   goalKey=variations[(index+1)%variations.length].key;
   delete s.outlook;
   render();
  }
 }
 else if(a.startsWith('goal-joker-group-')){jokerTargetGroup=jokerTargetGroup===Number(a.slice(17))?null:Number(a.slice(17));render();}
 else if(a.startsWith('free-goal-joker-')){const target=targetFor(pinned,goalKey);if(target)delete jokerPlacements(target)[Number(a.slice(16))];jokerTargetGroup=null;render();}
 else if(a==='toggle-hands'){
  pickerOpen=!pickerOpen;
  render();
  $('#lines-toggle')?.focus({preventScroll:true});
 }
 else if(a==='close'||a==='play'){modal.close();modal.classList.remove('tile-style-modal');scheduleBot();}
 else if(a==='rules')rules();else if(a==='tiles')tileGuide();else if(a==='charleston-help')charlestonHelp();
 else if(a==='card-rules')rules();
 else if(a==='new'){beginHand();}
 else if(a==='next-round'){advanceRound();}
 else if(a==='sort'){G.sortHand(s.hands[0]);delete s.rackOrder;render();}
 else if(a==='pass'){await runPass();}
 else if(a==='second'||a==='stop-charleston'){
  G.secondCharleston(s,a==='second');
  selected.clear();
  render();
  $('#rack [data-tile]:not(.joker)')?.focus({preventScroll:true});
 }
 else if(a==='draw'){if(canDrawWall(s)){selected.clear();receivedIds.clear();drawFromWall(s);playSound();render();}}
 else if(a==='discard'){discardTile([...selected][0]);}
 else if(a==='pass-call'&&passDiscard(s)){selected.clear();render();}
 else if(a==='begin-call'){if(beginCall())$('#rack .claim-eligible')?.focus();}
 else if(a==='cancel-call'){cancelCall();}
 else if(a==='claim-confirm'){exposeSelectedTiles();}
 else if(a==='mahjong'){if(G.declare(s,0)){render();}else toast('Your rack does not yet match a complete 2026 hand.');}
 else if(a.startsWith('exchange-joker-')){swapExposedJoker(Number(a.slice(15)));}
 else if(a==='use-hint'){if(['charleston','courtesy'].includes(s.phase)||(s.turn===0&&s.phase==='discard')){selected=new Set(hintIds);modal.close();render();}else{modal.close();scheduleBot();}}
 }catch(error){toast(error.message);}
});
$('#call-filter-toggle').addEventListener('click',()=>{
 s.onlyChosenHandCalls=!s.onlyChosenHandCalls;
 render();
});
document.addEventListener('change',e=>{
 if(e.target.name==='color-vision-support'){
  document.documentElement.classList.toggle('show-tile-names',e.target.checked);
  try{localStorage.setItem(tileNamesKey,String(e.target.checked));}catch{}
  return;
 }
 if(e.target.id==='legal-calls-only'){
  legalCallsOnly=e.target.checked;
  try{localStorage.setItem(legalCallsPreferenceKey,String(legalCallsOnly));}catch{}
  render();return;
 }
 if(e.target.name==='bot-difficulty'){
  difficultyPreference=G.normalizeDifficulty(e.target.value);
  try{localStorage.setItem('parlor-difficulty',difficultyPreference);}catch{}
  if(!passing&&(s.phase==='wallSetup'||(s.phase==='charleston'&&s.passRound===1&&s.passStep===0))){
   s.difficulty=difficultyPreference;save();
  }
  $('#difficulty-status').textContent=difficultyStatus();return;
 }
 if(e.target.name==='discard-order'){discardOrder=e.target.value;lastDiscardShown=null;try{localStorage.setItem('parlor-discard-order',discardOrder);}catch{}renderCenter();updateBoardSpace();return;}
 if(e.target.name==='target-hand-display'){
  targetHandDisplay=e.target.value==='line'?'line':'tiles';jokerTargetGroup=null;
  try{localStorage.setItem(targetHandDisplayKey,targetHandDisplay);}catch{}
  if(s.phase!=='ended'&&s.phase!=='matchEnded'){renderHandFocus(currentPlan());renderHands();}
  return;
 }
 if(e.target.name==='sound-toggle'){sound=e.target.checked;try{localStorage.setItem('parlor-sound',String(sound));}catch{}playSound();return;}
 if(e.target.name==='hide-concealed'){hideConcealed=e.target.checked;try{localStorage.setItem('parlor-hide-concealed',String(hideConcealed));}catch{}render();return;}
 if(e.target.name==='tile-style'){applyTileStyle(e.target.value);return;}
 if(e.target.id==='section-filter'){section=e.target.value;try{localStorage.setItem('parlor-card-section',section);}catch{}render();}
});
modal.addEventListener('close',()=>{modal.classList.remove('tile-style-modal');scheduleBot();});
window.addEventListener('pageshow',e=>{
 if(e.persisted){
  try{document.documentElement.classList.toggle('show-tile-names',localStorage.getItem(tileNamesKey)==='true');}catch{}
 }
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});
const charlestonToggle=$('#charleston-toggle'),charlestonGuide=$('#charleston-guide');
let guidePreference;
try{guidePreference=localStorage.getItem('parlor-charleston-guide');}catch{}
function setCharlestonGuideOpen(open){
 charlestonGuide.hidden=!open;
 charlestonToggle.setAttribute('aria-expanded',String(open));
}
function applyCharlestonGuidePreference(){
 const open=guidePreference==='open';
 setCharlestonGuideOpen(open);
}
charlestonToggle.addEventListener('click',()=>{
 const open=charlestonGuide.hidden;
 setCharlestonGuideOpen(open);
 guidePreference=open?'open':'closed';
 try{localStorage.setItem('parlor-charleston-guide',guidePreference);}catch{}
 updateBoardSpace();
});
const boardObserver=new ResizeObserver(updateBoardSpace);boardObserver.observe($('#seat2'));boardObserver.observe($('.player-zone'));
window.addEventListener('resize',()=>{
 applyCharlestonGuidePreference();
 if(mobileArrange&&!touchRack()){mobileArrange=false;renderActions();}
 lastDiscardShown=null;updateBoardSpace();lastFreshKey='';revealFreshTile();
});
render();

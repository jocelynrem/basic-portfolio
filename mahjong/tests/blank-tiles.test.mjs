import assert from 'node:assert/strict';
import test from 'node:test';
import * as game from '../js/engine.mjs?v=blank-tiles-1';
import {nextRound, newMatch} from '../js/match.mjs';
import {practiceGame} from '../js/learning.mjs';
import {exchangeBlank} from '../js/table-actions.mjs';

const tile=(k,id)=>({k,id});
const discard=(k,id,player=2)=>({tile:tile(k,id),player,claimed:false});

function assertDeck(tiles,useBlanks){
 const counts=new Map();
 for(const {k} of tiles)counts.set(k,(counts.get(k)||0)+1);
 assert.equal(tiles.length,useBlanks?156:152);
 assert.equal(new Set(tiles.map(({id})=>id)).size,tiles.length);
 for(const wind of ['N','E','S','W'])assert.equal(counts.get(wind),4);
 for(const dragon of ['R','G','H'])assert.equal(counts.get(dragon),4);
 for(const suit of game.SUITS){
  for(let rank=1;rank<=9;rank++)assert.equal(counts.get(suit+rank),4);
 }
 assert.equal(counts.get('J'),8);
 assert.equal(counts.get('F'),8);
 assert.equal(counts.get(game.BLANK)||0,useBlanks?4:0);
}

test('blanks add four tiles without replacing flowers, jokers, winds, or dragons',()=>{
 for(const useBlanks of [false,true]){
  const deal=game.newGame('random',{dealer:2,useBlanks});
  assertDeck([...deal.wall,...deal.hands.flat()],useBlanks);
  assert.equal(game.deckSize(useBlanks),useBlanks?156:152);
  assert.deepEqual(deal.hands.map(hand=>hand.length),[13,13,14,13]);
  assert.equal(deal.wall.length,useBlanks?103:99);
  assert.equal(deal.wallSegments.reduce((sum,segment)=>sum+segment.remaining,0),deal.wall.length);
 }
});

test('the next deal and separate practice deals use the selected blank rule',()=>{
 const s=newMatch('easy',true);
 assert.equal(s.useBlanks,true);
 assert.equal(practiceGame(s).wall.length,103);
 s.phase='ended';
 assert.equal(nextRound(s).wall.length,103);
 assert.equal(nextRound(s,'easy',false).wall.length,99);
});

test('a blank swaps for an older discard on your turn without changing tile totals',()=>{
 const wanted=discard('H',3,0);
 const last=discard('B2',4);
 const spent={...discard('E',5),claimed:true};
 const discards=[wanted,last,spent,discard('J',6),discard(game.BLANK,7)];
 const blank=tile(game.BLANK,1);
 const s={useBlanks:true,phase:'discard',turn:0,drawn:1,turns:5,hands:[[blank,tile('F',2)],[],[],[]],
  exposed:[[],[],[],[]],discards,log:[]};
 assert.deepEqual(game.blankExchangeOptions(s),[wanted,last]);
 assert.equal(game.blankExchangeOptions({...s,phase:'draw'}).length,0);
 assert.equal(game.blankExchangeOptions({...s,turn:1},0).length,0);
 assert.equal(game.blankExchangeOptions({...s,useBlanks:false}).length,0);
 for(const id of [5,6,7])assert.equal(game.redeemBlank(s,id),false);
 assert.equal(exchangeBlank(s,3),true);
 assert.equal(s.hands[0].length,2);
 assert.deepEqual(s.hands[0][0],wanted.tile);
 assert.equal(wanted.reclaimedBy,0);
 assert.equal(wanted.claimed,true);
 assert.deepEqual(s.discards.at(-1).tile,blank);
 assert.equal(s.turns,5);
 assert.equal(s.drawn,null);
 assert.deepEqual(game.claimOptions(s,1),[]);
 assert.equal(game.redeemBlank(s,3),false);
 assert.equal(game.visibleTileCounts(s,1).H,1);
 assert.equal(game.visibleTileCounts(s,0).H,1);
 assert.equal(s.lineMove.action,'blank swap');
});

test('a bot can redeem a blank to complete a card hand',()=>{
 const target=game.TARGETS.find(line=>!line.concealed&&line.groups.some(([k])=>k==='F')&&line.groups.every(([,n])=>n<=4));
 const winningTiles=target.groups.flatMap(([k,n])=>Array(n).fill(k)).map(tile);
 const last=winningTiles.pop();
 const hand=[...winningTiles,tile(game.BLANK,30)];
 const s={useBlanks:true,phase:'discard',turn:1,difficulty:'easy',hands:[[],hand,[],[]],
  exposed:[[],[],[],[]],discards:[{tile:last,player:0,claimed:false}],log:[]};
 assert.equal(game.winning(hand),null);
 assert.equal(game.botStep(s),true);
 assert.equal(s.winner,1);
 assert.equal(s.discards.at(-1).tile.k,game.BLANK);
});

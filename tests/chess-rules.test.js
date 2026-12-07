import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';

test('initial chess position has 20 legal moves',()=>{const game=new Chess();assert.equal(game.moves().length,20)});
test('illegal moves are rejected',()=>{const game=new Chess();assert.throws(()=>game.move({from:'e2',to:'e5'}))});
test('castling is generated when the path is clear',()=>{const game=new Chess('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');assert.ok(game.moves().includes('O-O'));assert.ok(game.moves().includes('O-O-O'))});
test('en passant capture is legal after a double pawn move',()=>{const game=new Chess();game.move('e4');game.move('a6');game.move('e5');game.move('d5');assert.ok(game.moves({square:'e5'}).includes('exd6'))});
test('promotion is offered on the last rank',()=>{const game=new Chess('8/P7/8/8/8/8/7k/4K3 w - - 0 1');assert.ok(game.moves({square:'a7'}).some(move=>move.includes('=Q')))});
test('checkmate is detected',()=>{const game=new Chess();for(const move of ['f3','e5','g4','Qh4#'])game.move(move);assert.equal(game.isCheckmate(),true)});

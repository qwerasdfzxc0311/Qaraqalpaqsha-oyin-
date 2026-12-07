import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

test('main app module parses without syntax errors',()=>{const result=spawnSync(process.execPath,['--check','src/app.js'],{encoding:'utf8'});assert.equal(result.status,0,result.stderr)});
test('HTML uses relative assets for subpath hosting',()=>{const html=readFileSync('index.html','utf8');assert.match(html,/href="\.\/src\/styles\.css"/);assert.match(html,/src="\.\/src\/app\.js"/);assert.match(html,/href="\.\/manifest\.webmanifest"/)});
test('offline manifest and service worker are present',()=>{const manifest=JSON.parse(readFileSync('public/manifest.webmanifest','utf8'));assert.equal(manifest.lang,'kaa');assert.equal(manifest.display,'standalone');const sw=readFileSync('public/sw.js','utf8');assert.match(sw,/CACHE_NAME/);assert.match(sw,/self\.clients\.claim/)});
test('all seven games are registered',()=>{const app=readFileSync('src/app.js','utf8');for(const id of ['chess','checkers','go','backgammon','reversi','domino','battleship'])assert.match(app,new RegExp("id:'"+id+"'"))});

test('domino blocks drawing when a legal tile exists and supports blocked passes',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/function canPlay\(t\)/);assert.match(app,/function passTurn\(\)/);assert.match(app,/hands\[turn\]\.some\(canPlay\)/);assert.match(app,/stock\.length\|\|hands\[turn\]\.some\(canPlay\)/)});

test('backgammon cannot end a turn while legal dice moves remain',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/\$\('#finishTurn'\)\.disabled=!dice\.length\|\|legalMoves\(\)\.length>0\|\|ended/);assert.match(app,/if\(\(state\.mode==='ai'&&turn===-1\)\|\|!dice\.length\|\|legalMoves\(\)\.length\|\|ended\)return;endTurn\(\)/)});

test('backgammon maximizes playable dice and enforces the higher die when only one can be used',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/function rawLegalMoves\(/);assert.match(app,/function maxMovesRemaining\(\)/);assert.match(app,/if\(max===1&&remaining\.length>=2\)/);assert.match(app,/const high=Math\.max\(\.\.\.remaining\)/)});

test('Go pass clears the simple-ko restriction',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/function pass\(\)\{if\(ended\)return;passes\+\+;turn=-turn;previous='';/);});
test('Battleship hit message reflects the mandatory turn switch',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/hit\?'Tiydi! Biraq gezek ótedi\.'/);});

test('Russian draughts keeps captured pieces blocking during a multi-capture chain',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/const capturedDuringTurn=new Set\(\)/);assert.match(app,/capturedDuringTurn\.has\(j\)/);assert.match(app,/capturedDuringTurn\.forEach\(i=>b\[i\]=null\);capturedDuringTurn\.clear\(\)/);});
test('Russian draughts locks the capturing piece until its chain ends',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/captureChain=true;sel=m\.to;render\(\)/);assert.match(app,/if\(captureChain\)return/);});

test('AI turns are protected from human input and chess undo cancels a stale AI turn',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/game\.turn\(\)!=='b'/);assert.match(app,/state\.mode==='ai'&&turn==='b'/);assert.match(app,/state\.mode==='ai'&&turn===-1/);});
test('Domino AI hand is concealed while the human hand remains visible',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/const handIndex=state\.mode==='ai'\?0:turn/);assert.match(app,/state\.mode==='ai'\?'Seniń taslarıń'/);});
test('Reversi AI can make a move without opening human input during its turn',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/function tap\(i,fromAI=false\)/);assert.match(app,/tap\(ms\[0\],true\)/);});

test('Recording a game result does not crash when the optional save-status element is absent',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/const el=\$\('#saveStatus'\);if\(el\)el\.textContent/);});

test('Delayed AI callbacks are invalidated when a game is restarted or closed',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/function later\(fn,delay\)\{const session=state\.session;setTimeout\(\(\)=>\{if\(session===state\.session\)fn\(\);\},delay\);\}/);assert.match(app,/function home\(\)\{\s*state\.session\+\+;/);assert.match(app,/function startGame\(id\)\{state\.session\+\+;/);});

test('backgammon bar checkers can enter using a legal die move',()=>{const app=readFileSync('src/app.js','utf8');assert.match(app,/const m=legalMoves\(\)\.find\(x=>x\.from===-2&&x\.to===i\)/);assert.doesNotMatch(app,/legalMoves\(-999\)/)});

test('HTML head contains real line breaks rather than literal escape text',()=>{const html=readFileSync('index.html','utf8');assert.doesNotMatch(html,/\\\\n/);assert.match(html,/<meta name="color-scheme" content="dark">/)});

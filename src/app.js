import { Chess } from 'chess.js';

const $ = s => document.querySelector(s);
const screen = $('#screen');
const games = [
  {id:'chess',icon:'♟',name:'Shaxmat',desc:'Standart qaǵıydalar, rok, en passant, figura ózgertiw'},
  {id:'checkers',icon:'⚫',name:'Shashka',desc:'8×8, májbúriy alıw hám dáme'},
  {id:'go',icon:'⚪',name:'Go',desc:'9×9, 13×13 hám 19×19 strategiyalıq taxta'},
  {id:'backgammon',icon:'🎲',name:'Nard',desc:'Zar, tas júrgiziw hám úyge jıynaw'},
  {id:'reversi',icon:'⚫',name:'Reversi',desc:'Qarşılas tasların qamap óz reńińe awdarıw'},
  {id:'domino',icon:'▰',name:'Domino',desc:'28 tas, 2 oyınshı, júrister hám esap'},
  {id:'battleship',icon:'🚢',name:'Teńiz urısı',desc:'Jasırın flot, izlew hám taktikalıq atıw'}
];
const state={game:null,mode:'ai',difficulty:'normal',history:[],stats:JSON.parse(localStorage.getItem('qo-stats')||'{}'),data:null};
function save(){localStorage.setItem('qo-stats',JSON.stringify(state.stats));$('#saveStatus').textContent='Saqlaw jańalandı';}
function home(){
 state.game=null;
 screen.innerHTML=`<section class="hero"><div class="eyebrow">OFFLINE STRATEGIYA ORTALIǴI</div><h1>Oyın arqalı<br>aqılıńdı shınıqtır.</h1><p>Jeti túrli klassikalıq oyın. Qaraqalpaqsha interfeys, internet talap etpeytuǵın oyın rejimleri hám jeke nátiyjeler.</p><div class="stats"><span class="pill">7 oyın</span><span class="pill">Offline rejim</span><span class="pill">AI qarsılas</span><span class="pill">Oyın tariyxı</span></div></section><div class="section-head"><h2>Oyın tańla</h2><span class="muted">7 túr</span></div><div class="game-grid">${games.map(g=>`<button class="game-card" data-game="${g.id}"><span class="game-icon">${g.icon}</span><strong>${g.name}</strong><small>${g.desc}</small></button>`).join('')}</div><section class="panel"><div class="section-head"><h2>Jeke statistika</h2><span class="muted">Bul telefonda</span></div><div class="list">${games.map(g=>`<div class="list-row"><span>${g.name}</span><b class="score">${state.stats[g.id]?.played||0} oyın</b></div>`).join('')}</div></section>`;
 screen.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>openGame(b.dataset.game));
}
function openGame(id){
 state.game=id;state.mode='ai';state.history=[];
 const g=games.find(x=>x.id===id);
 screen.innerHTML=`<div class="toolbar"><button class="secondary" id="back">← Bas bet</button><span class="spacer"></span><span class="pill">OFFLINE</span></div><div class="hero"><div class="eyebrow">OYIN MODI</div><h1>${g.icon} ${g.name}</h1><p>${g.desc}</p><div class="choice-row"><button class="secondary active" data-mode="ai">AI menen</button><button class="secondary" data-mode="local">Eki adam</button></div></div><div class="toolbar"><label class="muted" for="level">AI qıyınlıǵı</label><select id="level" class="secondary"><option value="easy">Baslawshı</option><option value="normal" selected>Orta</option><option value="hard">Qıyın</option></select><span class="spacer"></span><button class="secondary" id="restart">Jańadan baslaw</button></div><div id="gameArea"></div>`;
 $('#back').onclick=home;$('#restart').onclick=()=>startGame(id);
 screen.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{state.mode=b.dataset.mode;screen.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('active',x===b));startGame(id)});
 $('#level').onchange=e=>{state.difficulty=e.target.value};
 startGame(id);
}
function startGame(id){state.data=null;state.history=[];const a=$('#gameArea');if(!a)return;
 if(id==='chess') chessStart(a);
 if(id==='checkers') checkersStart(a);
 if(id==='go') goStart(a);
 if(id==='backgammon') backgammonStart(a);
 if(id==='reversi') reversiStart(a);
 if(id==='domino') dominoStart(a);
 if(id==='battleship') battleshipStart(a);
}
function finish(id,result){state.stats[id]??={played:0,wins:0,losses:0,draws:0};state.stats[id].played++;if(result==='win')state.stats[id].wins++;else if(result==='loss')state.stats[id].losses++;else state.stats[id].draws++;save();}
function panelStatus(txt){const el=$('#status');if(el)el.textContent=txt;}
function mkBoard(el,n,fn,cls=''){el.innerHTML=`<div class="board-wrap"><div class="board ${cls}" style="grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${n},1fr)" id="board"></div></div><div class="notice" id="status">Júrisińdi tańla.</div>`;const b=$('#board');for(let i=0;i<n*n;i++){const c=document.createElement('button');c.className='cell '+(((Math.floor(i/n)+i%n)%2)?'dark':'');c.dataset.i=i;c.onclick=()=>fn(i);b.append(c)}return b;}
function chessStart(root){
 const game=new Chess();let selected=null,ended=false;
 root.innerHTML='<div class="board-meta"><span id="turn">Aq taslar júrisi</span><span id="chessFen" class="muted"></span></div><div class="board-wrap"><div id="chessBoard" class="board" style="grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr)"></div></div><div class="notice" id="status">Aq tas penen basla.</div><div class="panel"><b>Júrister tariyxı</b><div id="moves" class="muted">Házirge júrister joq</div></div><button class="secondary" id="undo">Sońǵı júrisińdi qaytar</button>';
 const glyph={w:{k:'♔',q:'♕',r:'♖',b:'♗',n:'♘',p:'♙'},b:{k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}};
 function render(){const b=$('#chessBoard');b.innerHTML='';const board=game.board();for(let r=0;r<8;r++)for(let c=0;c<8;c++){const sq=String.fromCharCode(97+c)+(8-r),p=board[r][c],btn=document.createElement('button');btn.className='cell '+((r+c)%2?'dark':'');btn.textContent=p?glyph[p.color][p.type]:'';btn.dataset.sq=sq;if(selected===sq)btn.classList.add('selected');if(selected&&game.moves({square:selected,verbose:true}).some(m=>m.to===sq))btn.classList.add('hint');btn.onclick=()=>tap(sq);b.append(btn)}$('#turn').textContent=game.turn()==='w'?'Aq taslar júrisi':'Qara taslar júrisi';$('#chessFen').textContent=game.isCheck()?'SHAX!':'';$('#moves').textContent=game.history().join('  ')||'Házirge júrister joq';}
 function tap(sq){if(ended)return;if(selected){const moves=game.moves({square:selected,verbose:true}),m=moves.find(x=>x.to===sq);if(m){game.move({from:selected,to:sq,promotion:'q'});selected=null;render();checkEnd();if(!ended&&state.mode==='ai'&&game.turn()==='b')setTimeout(aiMove,220);return}}selected=game.get(sq)?sq:null;render();}
 function evaluate(g){if(g.isCheckmate())return g.turn()==='w'?-10000:10000;const values={p:100,n:320,b:335,r:500,q:900,k:0};let score=0;g.board().forEach(row=>row.forEach(p=>{if(p)score+=(p.color==='w'?1:-1)*values[p.type];}));return score;}
function search(g,depth,alpha,beta){if(depth<=0||g.isGameOver())return evaluate(g);const maximizing=g.turn()==='w',moves=g.moves({verbose:true});if(maximizing){let best=-Infinity;for(const m of moves){g.move({from:m.from,to:m.to,promotion:'q'});best=Math.max(best,search(g,depth-1,alpha,beta));g.undo();alpha=Math.max(alpha,best);if(beta<=alpha)break;}return best;}let best=Infinity;for(const m of moves){g.move({from:m.from,to:m.to,promotion:'q'});best=Math.min(best,search(g,depth-1,alpha,beta));g.undo();beta=Math.min(beta,best);if(beta<=alpha)break;}return best;}
function aiMove(){if(ended)return;const moves=game.moves({verbose:true});if(!moves.length)return;const depth=state.difficulty==='hard'?2:state.difficulty==='normal'?1:0;let best=Infinity,choices=[];for(const m of moves){const copy=new Chess(game.fen());copy.move({from:m.from,to:m.to,promotion:'q'});const score=search(copy,depth,-Infinity,Infinity);if(score<best){best=score;choices=[m];}else if(score===best)choices.push(m);}const m=choices[Math.floor(Math.random()*choices.length)];game.move({from:m.from,to:m.to,promotion:'q'});render();checkEnd();}
 function checkEnd(){if(game.isCheckmate()){ended=true;const res=game.turn()==='w'?'loss':'win';finish('chess',res);panelStatus('Mat! '+(res==='win'?'Sen jeńdiń.':'AI jeńdi.'));}else if(game.isDraw()||game.isStalemate()||game.isThreefoldRepetition()||game.isInsufficientMaterial()){ended=true;finish('chess','draw');panelStatus('Oyın teń juwıqlandı.');}else panelStatus(game.isCheck()?'Shax!':'Jaqsı. Júrisińdi dawam et.');}
 $('#undo').onclick=()=>{if(ended)ended=false;game.undo();if(state.mode==='ai'&&game.turn()==='b')game.undo();selected=null;render();panelStatus('Sońǵı júrister qaytarıldı.');};render();
}
function checkersStart(root){
 const b=Array(64).fill(null);for(let r=0;r<3;r++)for(let c=0;c<8;c++)if((r+c)%2)b[r*8+c]='b';for(let r=5;r<8;r++)for(let c=0;c<8;c++)if((r+c)%2)b[r*8+c]='w';
 let turn='w',sel=-1,ended=false;
 const board=mkBoard(root,8,tap);
 function movesFor(i){const p=b[i];if(!p||p[0]!==turn)return[];const r=i>>3,c=i%8,king=p[1]==='K',dirs=king?[[-1,-1],[-1,1],[1,-1],[1,1]]:turn==='w'?[[-1,-1],[-1,1]]:[[1,-1],[1,1]],out=[];for(const [dr,dc] of dirs){let nr=r+dr,nc=c+dc,enemy=-1;while(nr>=0&&nr<8&&nc>=0&&nc<8){const j=nr*8+nc;if(!b[j]){if(enemy<0){if(king)out.push({to:j,captures:[]});}else out.push({to:j,captures:[enemy]});}else{if(enemy>=0||b[j][0]===turn)break;enemy=j;if(!king){let tr=nr+dr,tc=nc+dc;if(tr>=0&&tr<8&&tc>=0&&tc<8&&!b[tr*8+tc])out.push({to:tr*8+tc,captures:[j]});break;}}nr+=dr;nc+=dc;}}return out;} function allMoves(side){const old=turn;turn=side;let arr=[];b.forEach((p,i)=>{if(p&&p[0]===side)movesFor(i).forEach(m=>arr.push({from:i,...m}))});turn=old;const caps=arr.filter(m=>m.captures.length);return caps.length?caps:arr;}
 function render(){board.querySelectorAll('.cell').forEach((x,i)=>{x.textContent=b[i]?(b[i][0]==='w'?'●':'○')+(b[i][1]==='K'?'♛':''):'';x.classList.toggle('selected',i===sel);x.classList.toggle('hint',sel>=0&&movesFor(sel).some(m=>m.to===i));});panelStatus((turn==='w'?'Aq':'Qara')+' shashka júrisi. Alıw májbúriy.');}
 function apply(m){b[m.to]=b[m.from];b[m.from]=null;m.captures.forEach(i=>b[i]=null);const r=m.to>>3;if((turn==='w'&&r===0)||(turn==='b'&&r===7))b[m.to]=turn+'K';if(m.captures.length){const extra=movesFor(m.to).filter(x=>x.captures.length);if(extra.length){sel=m.to;render();if(state.mode==='ai'&&turn==='b')setTimeout(ai,180);return;}}turn=turn==='w'?'b':'w';sel=-1;const left=b.filter(Boolean);if(!left.some(p=>p[0]===turn)||!allMoves(turn).length){ended=true;finish('checkers',turn==='b'?'win':'loss');panelStatus('Oyın juwıqlandı. Jeńimpaz: '+(turn==='b'?'Aq':'Qara'));return;}render();if(state.mode==='ai'&&turn==='b')setTimeout(ai,250);}
 function tap(i){if(ended)return;if(sel>=0){const m=movesFor(sel).find(x=>x.to===i);if(m&&(!allMoves(turn).some(x=>x.captures.length)||m.captures.length)){apply(m);return;}}if(b[i]&&b[i][0]===turn)sel=i;else sel=-1;render();}
 function ai(){if(ended)return;const ms=sel>=0?movesFor(sel).map(m=>({from:sel,...m})):allMoves('b');if(!ms.length)return;ms.sort((a,z)=>z.captures.length-a.captures.length);apply(ms[Math.floor(Math.random()*Math.min(ms.length,state.difficulty==='hard'?1:3))]);}
 render();
}
function reversiStart(root){
 let b=Array(64).fill(0),turn=1,sel=-1,ended=false;b[27]=-1;b[28]=1;b[35]=1;b[36]=-1;const board=mkBoard(root,8,tap);
 function flips(i,s){if(b[i])return[];const r=i>>3,c=i%8,out=[];for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;let rr=r+dr,cc=c+dc,line=[];while(rr>=0&&rr<8&&cc>=0&&cc<8&&b[rr*8+cc]===-s){line.push(rr*8+cc);rr+=dr;cc+=dc;}if(line.length&&rr>=0&&rr<8&&cc>=0&&cc<8&&b[rr*8+cc]===s)out.push(...line);}return out;}
 function legal(s){return b.map((v,i)=>v===0&&flips(i,s).length?i:-1).filter(i=>i>=0);}
 function render(){board.querySelectorAll('.cell').forEach((x,i)=>{x.textContent=b[i]===1?'●':b[i]===-1?'○':'';x.classList.toggle('hint',legal(turn).includes(i));});$('#status').textContent=(turn===1?'Qara':'Aq')+' júrisi. '+legal(turn).length+' múmkin júrıs.';}
 function tap(i){if(ended)return;const f=flips(i,turn);if(!f.length)return;b[i]=turn;f.forEach(j=>b[j]=turn);turn=-turn;let l=legal(turn);if(!l.length){turn=-turn;if(!legal(turn).length){ended=true;const x=b.filter(v=>v===1).length,y=b.filter(v=>v===-1).length;finish('reversi',x===y?'draw':(x>y?'win':'loss'));$('#status').textContent='Juwmaq: qara '+x+' — aq '+y;return;}}render();if(state.mode==='ai'&&turn===-1)setTimeout(ai,220);}
 function ai(){const ms=legal(-1);if(!ms.length)return;const corners=[0,7,56,63];ms.sort((a,z)=>(corners.includes(z)?5:0)+flips(z,-1).length-((corners.includes(a)?5:0)+flips(a,-1).length));tap(ms[ms.length-1]);}
 render();
}
function goStart(root){
 let n=9,b=Array(81).fill(0),turn=1,passes=0,ended=false;root.innerHTML='<div class="toolbar"><label class="muted">Taxta</label><select id="size" class="secondary"><option>9</option><option>13</option><option>19</option></select><span class="spacer"></span><span id="goScore" class="pill">Qara 0 · Aq 0</span></div><div class="board-wrap"><div id="goBoard" class="board" style="grid-template-columns:repeat(9,1fr);grid-template-rows:repeat(9,1fr);gap:0;background:#b68a50;padding:5px"></div></div><div class="notice" id="status">Qara baslaydı. Taslardı kesilisken sızıqqa qoy.</div><button class="secondary" id="pass">Júrisińdi ótkeriw</button>';
 $('#size').onchange=e=>{n=+e.target.value;newGame()};$('#pass').onclick=()=>{passes++;turn=-turn;if(passes>=2)scoreEnd();render();};function newGame(){b=Array(n*n).fill(0);turn=1;passes=0;ended=false;$('#goBoard').style.gridTemplateColumns=`repeat(${n},1fr)`;}
 function group(i){const color=b[i],seen=new Set([i]),stack=[i],libs=new Set();while(stack.length){const x=stack.pop(),r=Math.floor(x/n),c=x%n;for(const j of [r>0?x-n:-1,r<n-1?x+n:-1,c>0?x-1:-1,c<n-1?x+1:-1])if(j>=0){if(!b[j])libs.add(j);else if(b[j]===color&&!seen.has(j)){seen.add(j);stack.push(j);}}}return{stones:[...seen],libs:[...libs]};}
 function place(i){if(ended||b[i])return;const prev=b.slice();b[i]=turn;let captured=[];for(const j of [i-n,i+n,i-1,i+1])if(j>=0&&j<n*n&&b[j]===-turn){const g=group(j);if(!g.libs.length)captured.push(...g.stones);}captured.forEach(j=>b[j]=0);if(!group(i).libs.length&&!captured.length){b=prev;return;}passes=0;turn=-turn;render();if(state.mode==='ai'&&turn===-1)setTimeout(ai,200);}
 function render(){const el=$('#goBoard');el.innerHTML='';el.style.gridTemplateColumns=`repeat(${n},1fr)`;b.forEach((v,i)=>{const x=document.createElement('button');x.className='cell';x.style.background='transparent';x.style.color=v===1?'#111':v===-1?'#fff':'transparent';x.style.fontSize=n>13?'11px':'18px';x.textContent=v?'●':'·';x.onclick=()=>place(i);el.append(x)});$('#status').textContent=(turn===1?'Qara':'Aq')+' júrisi · taslar: '+b.filter(x=>x===1).length+' / '+b.filter(x=>x===-1).length;}
 function ai(){const candidates=b.map((v,i)=>v===0?i:-1).filter(i=>i>=0);if(!candidates.length)return;const center=(n-1)/2;candidates.sort((a,z)=>Math.abs((a%n)-center)+Math.abs(Math.floor(a/n)-center)-(Math.abs((z%n)-center)+Math.abs(Math.floor(z/n)-center)));place(candidates[0]);}
 function scoreEnd(){ended=true;const a=b.filter(x=>x===1).length,c=b.filter(x=>x===-1).length;finish('go',a===c?'draw':a>c?'win':'loss');$('#status').textContent='Taslar esabı: qara '+a+', aq '+c+'. Bul ápiwayı tas sanı, rásmiy Go territory esabı emes.';}
 function renderInit(){render();}renderInit();
}
function backgammonStart(root){
 let points=Array(24).fill(0);points[0]=2;points[11]=5;points[16]=3;points[18]=5;points[23]=-2;points[12]=-5;points[7]=-3;points[5]=-5;
 let turn=1,dice=[],used=[],selected=-1,ended=false,bar=[0,0],off=[0,0];
 root.innerHTML='<div class="board-meta"><span id="bgTurn">Aq taslar</span><span id="dice">Zar taslań</span></div><div class="panel"><div id="bgBoard" class="game-grid" style="grid-template-columns:repeat(6,1fr)"></div><div class="toolbar"><button class="secondary" id="barBtn">Bar: 0</button><button class="secondary" id="bearOff">Úyden shıǵarıw</button><span class="spacer"></span><span class="pill" id="offCount">Shıǵarılǵan: 0</span></div></div><div class="toolbar"><button class="primary" id="roll">Zar taslaw</button><button class="secondary" id="finishTurn">Júrisińdi juwmaqlaw</button></div><div class="notice" id="status">Zar taslap, tas tańlań. Aq taslar 24-noqatqa qaray júridi.</div>';
 const el=$('#bgBoard');for(let i=0;i<24;i++){const x=document.createElement('button');x.className='game-card';x.dataset.i=i;x.onclick=()=>tap(i);el.append(x);}
 const sideIndex=s=>s===1?0:1;
 function homeReady(side){if(bar[sideIndex(side)]>0)return false;for(let i=0;i<24;i++){if(points[i]*side>0&&(side===1?i<18:i>5))return false;}return true;}
 function legalMoves(fromOnly=null){const out=[];for(let k=0;k<dice.length;k++){if(used[k])continue;const d=dice[k];if(bar[sideIndex(turn)]>0){const to=turn===1?24-d:d-1;if(to>=0&&to<24&&points[to]*turn>=-1)out.push({from:-2,to,die:d,k});continue;}for(let from=0;from<24;from++){if(fromOnly!==null&&from!==fromOnly)continue;if(points[from]*turn<=0)continue;const to=from+turn*d;if(to>=0&&to<24){if(points[to]*turn>=-1)out.push({from,to,die:d,k});}else if(homeReady(turn)){const inRange=turn===1?from>=18:from<=5;const overshoot=turn===1?to>23:to<0;const farther=points.some((v,i)=>v*turn>0&&(turn===1?i>from:i<from));if(inRange&&(!overshoot||!farther))out.push({from,to:null,die:d,k,off:true});}}}return out;}
 function render(){el.querySelectorAll('button').forEach((x,i)=>{const v=points[i];x.textContent=(i+1)+'\n'+(v>0?'●'.repeat(Math.min(v,5)):v<0?'○'.repeat(Math.min(-v,5)):'—');x.classList.toggle('active',i===selected);x.classList.toggle('hint',selected>=0&&legalMoves(selected).some(m=>m.to===i));});$('#barBtn').textContent='Bar: '+bar[sideIndex(turn)];$('#barBtn').classList.toggle('active',selected===-2);$('#offCount').textContent='Aq '+off[0]+' · Qara '+off[1];$('#bgTurn').textContent=turn===1?'Aq taslar júrisi':'Qara taslar júrisi';$('#dice').textContent=dice.length?dice.map((d,i)=>used[i]?'✓'+d:d).join(' · '):'Zar taslań';}
 function applyMove(m){const idx=sideIndex(turn);if(m.from===-2)bar[idx]--;else points[m.from]-=turn;if(m.off)off[idx]++;else{if(points[m.to]===-turn){points[m.to]=0;bar[sideIndex(-turn)]++;}points[m.to]+=turn;}used[m.k]=true;selected=-1;if(off[idx]>=15){ended=true;finish('backgammon',turn===1?'win':'loss');$('#status').textContent=(turn===1?'Aq':'Qara')+' jeńdi! 15 tas shıǵarıldı.';return;}if(used.every(Boolean)||!legalMoves().length)endTurn();else render();}
 function endTurn(){turn=-turn;dice=[];used=[];selected=-1;render();if(state.mode==='ai'&&turn===-1)setTimeout(aiTurn,350);}
 $('#roll').onclick=()=>{if(ended||dice.length|| (state.mode==='ai'&&turn===-1))return;const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);dice=a===b?[a,a,a,a]:[a,b];used=dice.map(()=>false);render();if(!legalMoves().length){$('#status').textContent='Júrip bolmaydı. Gezegiń ótedi.';setTimeout(endTurn,500);}};
 $('#barBtn').onclick=()=>{if(bar[sideIndex(turn)]>0)selected=-2;render();};
 $('#bearOff').onclick=()=>{if(selected<0)return;const m=legalMoves(selected).find(x=>x.off);if(m)applyMove(m);else $('#status').textContent='Tas shıǵarıw ushın aldın barlıq taslarıń úy aymaǵında bolıwı kerek.';};
 $('#finishTurn').onclick=()=>{if(!dice.length)return;endTurn();};
 function tap(i){if(ended||!dice.length)return;if(selected===-2){const m=legalMoves(-999).find(x=>x.from===-2&&x.to===i);if(m){applyMove(m);return;}}if(selected>=0){const m=legalMoves(selected).find(x=>x.to===i);if(m){applyMove(m);return;}}if(points[i]*turn>0)selected=i;else selected=-1;render();}
 function aiTurn(){if(ended||turn!==-1)return;const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);dice=a===b?[a,a,a,a]:[a,b];used=dice.map(()=>false);render();function step(){if(ended||turn!==-1)return;const ms=legalMoves();if(!ms.length||used.every(Boolean)){endTurn();return;}ms.sort((x,y)=>((points[y.to]===1)?5:0)+((y.off)?3:0)-(((points[x.to]===1)?5:0)+((x.off)?3:0)));applyMove(ms[0]);if(!ended&&turn===-1)setTimeout(step,280);}step();}
 render();
}
function dominoStart(root){
 const tiles=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)tiles.push([a,b]);const shuffle=a=>a.sort(()=>Math.random()-.5);shuffle(tiles);let hands=[tiles.splice(0,7),tiles.splice(0,7)],stock=tiles,chain=[],turn=0,ended=false,passes=0;
 root.innerHTML='<div class="board-meta"><span id="domTurn">Seniń gezegiń</span><span id="domScore">Qolıńda 7 tas</span></div><div class="panel"><b>Taxta</b><div id="chain" class="choice-row" style="min-height:45px;margin-top:10px"></div></div><div class="panel"><b id="handTitle">Seniń taslarıń</b><div id="hand" class="choice-row" style="margin-top:10px"></div></div><div class="toolbar"><button class="secondary" id="draw">Qorǵannan tas alıw</button><span class="spacer"></span><span class="pill" id="stockCount">Qorǵan: 14</span></div><div class="notice" id="status">Eki ushı sáykes tas qoy.</div>';
 function render(){ $('#chain').innerHTML=chain.map(t=>'<span class="pill">'+t[0]+'|'+t[1]+'</span>').join(' ')||'Domino tasın birinshi qoy';$('#hand').innerHTML=hands[turn].map((t,i)=>'<button class="secondary" data-tile="'+i+'">'+t[0]+' | '+t[1]+'</button>').join('');$('#hand').querySelectorAll('[data-tile]').forEach(x=>x.onclick=()=>play(+x.dataset.tile));$('#domTurn').textContent=turn===0?'1-oyınshı gezegi':'2-oyınshı gezegi';$('#handTitle').textContent=turn===0?'1-oyınshı tasları':'2-oyınshı tasları';$('#domScore').textContent='Qolında '+hands[turn].length+' tas';$('#stockCount').textContent='Qorǵan: '+stock.length;}
 function place(tile,left){if(!chain.length){chain=[tile];return true;}const end=left?chain[0][0]:chain[chain.length-1][1];if(tile[1]===end){if(left)chain.unshift([tile[0],tile[1]]);else chain.push([tile[0],tile[1]]);return true;}if(tile[0]===end){const rev=[tile[1],tile[0]];if(left)chain.unshift(rev);else chain.push(rev);return true;}return false;}
 function advance(){turn=state.mode==='ai'?1:1-turn;render();if(state.mode==='ai'&&turn===1)setTimeout(ai,400);}
 function play(i){if(ended)return;const t=hands[turn][i];if(place(t,true)||place(t,false)){hands[turn].splice(i,1);passes=0;if(!hands[turn].length){ended=true;finish('domino',turn===0?'win':'loss');$('#status').textContent=(turn===0?'1-oyınshı':'2-oyınshı')+' jeńdi!';return;}advance();}else $('#status').textContent='Bul tas taxtanıń ushına sáykes kelmeydi.';}
 $('#draw').onclick=()=>{if(ended||!stock.length)return;hands[turn].push(stock.pop());render();};
 function ai(){if(ended||turn!==1)return;let i=hands[1].findIndex(t=>chain.length===0||t.includes(chain[0][0])||t.includes(chain[chain.length-1][1]));if(i<0&&stock.length){hands[1].push(stock.pop());i=hands[1].findIndex(t=>t.includes(chain[0]?.[0])||t.includes(chain[chain.length-1]?.[1]));}if(i>=0){const t=hands[1].splice(i,1)[0];if(!place(t,false))place(t,true);passes=0;if(!hands[1].length){ended=true;finish('domino','loss');$('#status').textContent='AI jeńdi.';return;}}else{passes++;if(passes>=2){ended=true;finish('domino','draw');$('#status').textContent='Eki tárep te júrip bolmaydı. Teń nátiyje.';return;}}turn=0;render();}
 render();
}
function battleshipStart(root){
 let fleets=[new Set(),new Set()],shots=[new Set(),new Set()],turn=0,ended=false;const ships=[4,3,3,2,2,2,1,1,1,1];
 function randomFleet(){const set=new Set();for(const len of ships){let ok=false,tries=0;while(!ok&&tries++<300){const horizontal=Math.random()<.5,r=Math.floor(Math.random()*10),c=Math.floor(Math.random()*10),cells=[];for(let k=0;k<len;k++){const rr=r+(horizontal?0:k),cc=c+(horizontal?k:0);if(rr>=10||cc>=10){cells.length=0;break;}cells.push(rr*10+cc);}if(cells.length&&cells.every(x=>!set.has(x))){cells.forEach(x=>set.add(x));ok=true;}}}return set;}
 fleets=[randomFleet(),randomFleet()];
 root.innerHTML='<div class="board-meta"><span id="bsTurn">1-oyınshı gezegi</span><span class="pill" id="bsScore">Atıw: 0</span></div><div class="section-head"><h2>Qarsılas flotına atıw</h2><span class="muted">10×10</span></div><div class="board-wrap"><div id="bsBoard" class="board" style="grid-template-columns:repeat(10,1fr);grid-template-rows:repeat(10,1fr);gap:2px"></div></div><div class="notice" id="status">Torǵa basıp, qarsılas kemelerin izlep tap.</div>';
 const el=$('#bsBoard');for(let i=0;i<100;i++){const x=document.createElement('button');x.className='cell';x.textContent='·';x.onclick=()=>shoot(i);el.append(x);}
 function render(){el.querySelectorAll('button').forEach((x,i)=>{x.textContent=shots[turn].has(i)?(fleets[1-turn].has(i)?'✹':'·'):'·';x.classList.toggle('hint',shots[turn].has(i)&&fleets[1-turn].has(i));});$('#bsScore').textContent='Atıw: '+shots[turn].size;$('#bsTurn').textContent=turn===0?'1-oyınshı gezegi':'2-oyınshı gezegi';}
 function switchTurn(){turn=1-turn;render();if(state.mode==='ai'&&turn===1)setTimeout(ai,400);}
 function shoot(i){if(ended||shots[turn].has(i))return;const shooter=turn,target=1-turn;shots[shooter].add(i);const hit=fleets[target].has(i);render();$('#status').textContent=hit?'Tiydi! Taǵı bir ret atıwǵa boladı.':'Tiymegen. Gezegińiz ótedi.';if([...fleets[target]].every(x=>shots[shooter].has(x))){ended=true;finish('battleship',shooter===0?'win':'loss');$('#status').textContent=(shooter===0?'1-oyınshı':'2-oyınshı')+' jeńdi! Qarsılas flotı joq etildi.';return;}if(!hit)switchTurn();}
 function ai(){if(ended||turn!==1)return;let i;do{i=Math.floor(Math.random()*100)}while(shots[1].has(i));const hit=fleets[0].has(i);shots[1].add(i);render();$('#status').textContent=hit?'AI tiyizdi. AI taǵı atadı.':'AI tiyizbedi. Seniń gezegiń.';if([...fleets[0]].every(x=>shots[1].has(x))){ended=true;finish('battleship','loss');$('#status').textContent='AI seniń flotıńdı jeńdi.';return;}if(!hit){turn=0;render();}}
 render();
}
$('#homeBtn').onclick=home;
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
home();

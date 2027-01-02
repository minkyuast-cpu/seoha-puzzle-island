(()=>{
'use strict';
const words=[
 {name:'강아지',cat:'동물',phrase:'멍멍! 강아지'},
 {name:'고양이',cat:'동물',phrase:'야옹! 고양이'},
 {name:'토끼',cat:'동물',phrase:'깡충깡충, 토끼'},
 {name:'코끼리',cat:'동물',phrase:'긴 코, 코끼리'},
 {name:'사자',cat:'동물',phrase:'어흥! 사자'},
 {name:'기린',cat:'동물',phrase:'목이 길어요. 기린'},
 {name:'오리',cat:'동물',phrase:'꽥꽥! 오리'},
 {name:'곰',cat:'동물',phrase:'곰'},
 {name:'사과',cat:'음식',phrase:'빨간 사과'},
 {name:'바나나',cat:'음식',phrase:'노란 바나나'},
 {name:'자동차',cat:'탈것',phrase:'부릉부릉! 자동차'},
 {name:'버스',cat:'탈것',phrase:'버스'},
 {name:'컵',cat:'물건',phrase:'물을 마시는 컵'},
 {name:'신발',cat:'물건',phrase:'발에 신는 신발'},
 {name:'공',cat:'물건',phrase:'데굴데굴, 공'},
 {name:'우산',cat:'물건',phrase:'비 오는 날, 우산'}
].concat([{"name":"소","phrase":"소","cat":"동물"},{"name":"돼지","phrase":"돼지","cat":"동물"},{"name":"양","phrase":"양","cat":"동물"},{"name":"말","phrase":"말","cat":"동물"},{"name":"수탉","phrase":"수탉","cat":"동물"},{"name":"개구리","phrase":"개구리","cat":"동물"},{"name":"원숭이","phrase":"원숭이","cat":"동물"},{"name":"호랑이","phrase":"호랑이","cat":"동물"},{"name":"늑대","phrase":"늑대","cat":"동물"},{"name":"부엉이","phrase":"부엉이","cat":"동물"},{"name":"염소","phrase":"염소","cat":"동물"},{"name":"암탉","phrase":"암탉","cat":"동물"},{"name":"쥐","phrase":"쥐","cat":"동물"},{"name":"까마귀","phrase":"까마귀","cat":"동물"},{"name":"물범","phrase":"물범","cat":"동물"},{"name":"돌고래","phrase":"돌고래","cat":"동물"},{"name":"펭귄","phrase":"펭귄","cat":"동물"},{"name":"판다","phrase":"판다","cat":"동물"},{"name":"얼룩말","phrase":"얼룩말","cat":"동물"},{"name":"사슴","phrase":"사슴","cat":"동물"},{"name":"여우","phrase":"여우","cat":"동물"},{"name":"다람쥐","phrase":"다람쥐","cat":"동물"},{"name":"고슴도치","phrase":"고슴도치","cat":"동물"},{"name":"거북이","phrase":"거북이","cat":"동물"},{"name":"금붕어","phrase":"금붕어","cat":"동물"},{"name":"나비","phrase":"나비","cat":"동물"},{"name":"벌","phrase":"벌","cat":"동물"},{"name":"달팽이","phrase":"달팽이","cat":"동물"},{"name":"딸기","phrase":"딸기","cat":"음식"},{"name":"포도","phrase":"포도","cat":"음식"},{"name":"수박","phrase":"수박","cat":"음식"},{"name":"오렌지","phrase":"오렌지","cat":"음식"},{"name":"복숭아","phrase":"복숭아","cat":"음식"},{"name":"배","phrase":"배","cat":"음식"},{"name":"파인애플","phrase":"파인애플","cat":"음식"},{"name":"체리","phrase":"체리","cat":"음식"},{"name":"키위","phrase":"키위","cat":"음식"},{"name":"레몬","phrase":"레몬","cat":"음식"},{"name":"토마토","phrase":"토마토","cat":"음식"},{"name":"당근","phrase":"당근","cat":"음식"},{"name":"오이","phrase":"오이","cat":"음식"},{"name":"브로콜리","phrase":"브로콜리","cat":"음식"},{"name":"옥수수","phrase":"옥수수","cat":"음식"},{"name":"감자","phrase":"감자","cat":"음식"},{"name":"호박","phrase":"호박","cat":"음식"},{"name":"버섯","phrase":"버섯","cat":"음식"},{"name":"식빵","phrase":"식빵","cat":"음식"},{"name":"밥","phrase":"밥","cat":"음식"},{"name":"달걀프라이","phrase":"달걀프라이","cat":"음식"},{"name":"치즈","phrase":"치즈","cat":"음식"},{"name":"우유","phrase":"우유","cat":"음식"},{"name":"케이크","phrase":"케이크","cat":"음식"},{"name":"아이스크림","phrase":"아이스크림","cat":"음식"},{"name":"쿠키","phrase":"쿠키","cat":"음식"},{"name":"도넛","phrase":"도넛","cat":"음식"},{"name":"고구마","phrase":"고구마","cat":"음식"},{"name":"비행기","phrase":"비행기","cat":"탈것"},{"name":"기차","phrase":"기차","cat":"탈것"},{"name":"자전거","phrase":"자전거","cat":"탈것"},{"name":"헬리콥터","phrase":"헬리콥터","cat":"탈것"},{"name":"소방차","phrase":"소방차","cat":"탈것"},{"name":"구급차","phrase":"구급차","cat":"탈것"},{"name":"돛단배","phrase":"돛단배","cat":"탈것"},{"name":"굴착기","phrase":"굴착기","cat":"탈것"},{"name":"덤프트럭","phrase":"덤프트럭","cat":"탈것"},{"name":"경찰차","phrase":"경찰차","cat":"탈것"},{"name":"킥보드","phrase":"킥보드","cat":"탈것"},{"name":"트랙터","phrase":"트랙터","cat":"탈것"},{"name":"열기구","phrase":"열기구","cat":"탈것"},{"name":"오토바이","phrase":"오토바이","cat":"탈것"},{"name":"티셔츠","phrase":"티셔츠","cat":"물건"},{"name":"양말","phrase":"양말","cat":"물건"},{"name":"모자","phrase":"모자","cat":"물건"},{"name":"바지","phrase":"바지","cat":"물건"},{"name":"가방","phrase":"가방","cat":"물건"},{"name":"우비","phrase":"우비","cat":"물건"},{"name":"장갑","phrase":"장갑","cat":"물건"},{"name":"칫솔","phrase":"칫솔","cat":"물건"},{"name":"숟가락","phrase":"숟가락","cat":"물건"},{"name":"포크","phrase":"포크","cat":"물건"},{"name":"그릇","phrase":"그릇","cat":"물건"},{"name":"의자","phrase":"의자","cat":"물건"},{"name":"침대","phrase":"침대","cat":"물건"},{"name":"시계","phrase":"시계","cat":"물건"},{"name":"파프리카","phrase":"파프리카","cat":"음식"},{"name":"블루베리","phrase":"블루베리","cat":"음식"},{"name":"하마","phrase":"하마","cat":"동물"},{"name":"이구아나","phrase":"이구아나","cat":"동물"}]).map((w,i)=>({...w,id:i,c:i%13,r:Math.floor(i/13)}));
for(const [name,cat,atlas,c,r] of window.extraWords){
  words.push({id:words.length,name,cat,phrase:name,atlas,c,r});
}
const atlasStyle=w=>w.atlas?'--atlas:url(./'+w.atlas+'.jpg);--cols:7;--rows:4;':'';
const total=9, seq=[4,1,3,5,7,0,2,6,8];
const $=s=>document.querySelector(s);
const app=$('#app'), modal=$('#modal'), toast=$('#toast'), soundButton=$('#sound'), installButton=$('#install');
let state={completed:[],sessions:{},sound:true,help:true,seen:[]};
try {const old=JSON.parse(localStorage.getItem('seoha-puzzle-v1'));if(old&&typeof old==='object')state={...state,...old};}catch(e){}
state.completed=Array.isArray(state.completed)?state.completed.filter(i=>Number.isInteger(i)&&i>=0&&i<words.length):[];
state.sessions=state.sessions&&typeof state.sessions==='object'?state.sessions:{};
let current=null, filter='전체', selected=null, activeDrag=null, installPrompt=null, previewTimer=null, toastTimer=null, hintTimer=null;
if(state.grid!==3){state.sessions={};state.grid=3;save()}
function save(){try{localStorage.setItem('seoha-puzzle-v1',JSON.stringify(state));}catch(e){}}
function fullStyle(id){const w=words[id];return atlasStyle(w)+'--c:'+w.c+';--r:'+w.r}
function shape(i){
 const col=i%3,row=Math.floor(i/3),k=i%2?1:-1;
 let path='M0 0';
 for(let side=0;side<4;side++){
 const point=(a,b=0)=>[[a,b],[100-b,a],[100-a,100-b],[b,100-a]][side].join(' ');
 if([row>0,col<2,row<2,col>0][side]){
 const d=k*(side%2?1:-1);
 path+=' L'+point(34)+' C'+point(45,0)+' '+point(35,d*9)+' '+point(35,d*14)+' C'+point(35,d*31)+' '+point(65,d*31)+' '+point(65,d*14)+' C'+point(65,d*9)+' '+point(55,0)+' '+point(66);
 }
 path+=' L'+point(100);
 }
 return path+'Z'
}
let serial=0;
function jig(id,i){
 const w=words[id],path=shape(i),uid='cut'+serial++,x=w.c*300+(i%3)*100,y=w.r*300+Math.floor(i/3)*100;
 return '<svg class="jig" viewBox="-28 -28 156 156" aria-hidden="true"><defs><clipPath id="'+uid+'"><path d="'+path+'"/></clipPath></defs><image clip-path="url(#'+uid+')" href="./'+(w.atlas||'words')+'.jpg" x="-'+x+'" y="-'+y+'" width="'+(w.atlas?2100:3900)+'" height="'+(w.atlas?1200:2400)+'" preserveAspectRatio="none"/><path class="edge" d="'+path+'" fill="none" stroke-linejoin="round"/></svg>';
}
function picture(id){return '<div class="picture" style="'+fullStyle(id)+'" role="img" aria-label="'+words[id].name+'"></div>'}
function shuffled(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function session(id){if(!state.sessions[id]||!Array.isArray(state.sessions[id].placed)){state.sessions[id]={placed:[],order:shuffled([...Array(total).keys()])};}const s=state.sessions[id];s.placed=[...new Set(s.placed)].filter(n=>Number.isInteger(n)&&n>=0&&n<total);if(!Array.isArray(s.order)||s.order.length!==total)s.order=shuffled([...Array(total).keys()]);return s}
function updateSound(){soundButton.textContent=state.sound?'🔊':'🔇';soundButton.setAttribute('aria-pressed',String(state.sound));soundButton.setAttribute('aria-label',state.sound?'소리 끄기':'소리 켜기');}
function speak(text,force=false){
 playing?.pause();if(!state.sound&&!force)return;
 if(!('speechSynthesis' in window)){if(force)showToast('이 기기에서는 단어 읽기를 지원하지 않아요.');return;}
 try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';u.rate=.82;u.pitch=1.12;const voices=window.speechSynthesis.getVoices();const v=voices.find(v=>v.lang.toLowerCase().replace('_','-')==='ko-kr')||voices.find(v=>v.lang.toLowerCase().startsWith('ko'));if(v)u.voice=v;else if(force&&voices.length)showToast('한국어 음성이 설치되어 있지 않으면 발음이 어색할 수 있어요.');window.speechSynthesis.speak(u);}catch(e){if(force)showToast('소리를 재생할 수 없어요.');}
}
function showToast(msg){clearTimeout(toastTimer);toast.textContent=msg;toast.hidden=false;toastTimer=setTimeout(()=>toast.hidden=true,1700);}
function top(){window.scrollTo({top:0,behavior:'instant'});}
let query='', playing=null;
const sounds=[0,1,3,4,16,17,18,19,20,21,24,27,29];
function animalButton(id){return sounds.includes(id)?'<button class="call" data-call="'+id+'" aria-label="'+words[id].name+' 울음소리">🐾 소리</button>':''}
function bindCalls(){document.querySelectorAll('[data-call]').forEach(el=>el.onclick=()=>{
  if(!state.sound){showToast('위쪽 스피커를 눌러 소리를 켜 주세요.');return}
  window.speechSynthesis?.cancel();playing?.pause();
  const id=+el.dataset.call;
  playing=new Audio('./sounds/'+id+'.mp3');playing.volume=.72;playing.play().catch(()=>showToast('소리를 불러오지 못했어요.'));
})}
function catalogHome(){
 current=null;selected=null;closeModal();clearTimeout(previewTimer);
 const next=words.find(w=>!state.completed.includes(w.id));const n=state.completed.length;
 app.innerHTML='<section class="hero"><div class="hero-copy"><h1>서하야,<br><em>그림을 맞춰 볼까?</em></h1><p>' +words.length+'가지 그림과 이름을 만나요.<br>발바닥을 누르면 동물 소리도 들려요.</p><button id="start" class="primary">🧩 '+(n===words.length?'다시 퍼즐 놀기':'퍼즐 시작하기')+'</button></div><div class="hero-art" aria-hidden="true">'+[102,103,100,101].map(id=>'<div class="mini">'+picture(id)+'<span class="mini-label">'+words[id].name+'</span></div>').join('')+'</div></section>'+
 '<section class="collection" aria-label="도감 수집 현황"><div class="collection-row"><h2>⭐ 나의 그림 도감</h2><div class="col-progress">'+n+' / '+words.length+'장 완성</div></div><div class="progress" role="progressbar" aria-label="도감 완성" aria-valuemin="0" aria-valuemax="'+words.length+'" aria-valuenow="'+n+'"><div class="progress-fill" style="width:'+n/words.length*100+'%"></div></div></section>'+
 '<section class="catalog" id="catalog"><div class="catalog-head"><h2>그림 도감</h2><input id="search" type="search" placeholder="단어 찾기" aria-label="단어 찾기"></div><div class="tabs" role="group" aria-label="단어 종류">'+[['전체','🌈'],['동물','🐾'],['음식','🍎'],['탈것','🚗'],['물건','🧸'],['바다','🐳'],['악기','🎹'],['울음소리','🐾']].map(([name,icon])=>'<button class="tab '+(filter===name?'active':'')+'" data-filter="'+name+'" aria-pressed="'+(filter===name)+'">'+icon+' '+name+'</button>').join('')+'</div><div class="cards" id="cards"></div></section>';
 $('#start').onclick=()=>start(next?next.id:0,next===undefined);
 app.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{query='';$('#search').value='';filter=b.dataset.filter;app.querySelectorAll('[data-filter]').forEach(t=>{t.classList.toggle('active',t.dataset.filter===filter);t.setAttribute('aria-pressed',String(t.dataset.filter===filter))});renderCards();});
 $('#search').value=query;
 $('#search').oninput=e=>{query=e.target.value.trim();filter='전체';app.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter===filter);b.setAttribute('aria-pressed',String(b.dataset.filter===filter))});renderCards()};
 renderCards();top();
}
function renderCards(){
 $('#cards').innerHTML=words.filter(w=>w.name.includes(query)&&(filter==='전체'||w.cat===filter||(filter==='동물'&&w.cat==='바다')||filter==='울음소리'&&sounds.includes(w.id))).map(w=>{
 const done=state.completed.includes(w.id),count=state.sessions[w.id]?.placed?.length||0;
 return '<article class="word-card"><button class="word-start" data-word="'+w.id+'" aria-label="'+w.name+' 퍼즐 시작"><div class="card-art">'+picture(w.id)+'<span class="status-label '+(done?'done':'')+'">'+(done?'⭐ 완성':count?count+'/9':'🧩 9조각')+'</span></div></button><div class="word-bottom"><button class="word-start" data-word="'+w.id+'" aria-label="'+w.name+' 퍼즐"><span class="word-name">'+w.name+'</span></button>'+animalButton(w.id)+'<button class="speak" data-speak="'+w.id+'" aria-label="'+w.name+' 듣기">🔊</button></div></article>';
 }).join('');
 if(!$('#cards').children.length)$('#cards').innerHTML='<p class="empty">찾는 단어가 없어요.</p>';bindCalls();
 app.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>start(+b.dataset.word));
 app.querySelectorAll('[data-speak]').forEach(b=>b.onclick=()=>speak(words[+b.dataset.speak].name,true));
}
function start(id,replay=false){
 closeModal();current=id;selected=null;
 if(replay||session(id).placed.length>=total){state.sessions[id]={placed:[],order:shuffled([...Array(total).keys()])};}
 save();renderGame(true);speak(words[id].name);
}
function targetFor(s){return seq.find(i=>!s.placed.includes(i))}
function getChoices(s,target){const rest=s.order.filter(i=>!s.placed.includes(i));if(!state.help)return rest;if(target===undefined)return [];const others=rest.filter(i=>i!==target).slice(0,2);return s.order.filter(i=>i===target||others.includes(i));}
function renderGame(resetScroll=false){
 if(current===null)return;const id=current,w=words[id],s=session(id),target=targetFor(s),n=s.placed.length,done=n===total;
 app.innerHTML='<section class="game-shell"><div class="game-top"><button class="back" id="back">⌂ 도감</button><div class="game-count">🧩 '+n+' / 9조각</div></div><div class="game-panel"><div class="game-identity"><div class="word-heading"><h1>'+w.name+'</h1><button class="speak big-speak" id="wordSpeak" aria-label="'+w.name+' 듣기">🔊</button>'+animalButton(id)+'</div><button class="help-toggle '+(state.help?'on':'')+'" id="helpToggle" aria-pressed="'+state.help+'">도움 '+(state.help?'켜짐':'꺼짐')+'</button></div><div class="game-layout"><div class="board-col"><div class="board-wrap"><div class="board '+(done?'full':'')+'" id="board" aria-label="'+w.name+' 9조각 퍼즐">'+[...Array(total).keys()].map(i=>'<button class="cell '+(s.placed.includes(i)?'placed':state.help&&i===target?'target':'')+'" data-cell="'+i+'" aria-label="'+(s.placed.includes(i)?'맞춘 조각':(state.help&&i===target?'여기에 조각을 맞춰요':'빈 자리'))+'" '+(s.placed.includes(i)?'disabled':'')+'>'+jig(id,i)+'</button>').join('')+'</div><div class="board-preview" id="previewImage" style="'+fullStyle(id)+'" hidden></div></div><div class="game-progress"><div class="progress" role="progressbar" aria-label="맞춘 조각" aria-valuemin="0" aria-valuemax="9" aria-valuenow="'+n+'"><div class="progress-fill" style="width:'+n/9*100+'%"></div></div><span>'+n+'/9</span></div><div class="board-controls"><button class="soft-button" id="previewBtn">👀 그림 보기</button><button class="soft-button" id="hintBtn">'+(done?'🔁 다시 풀기':'💡 힌트')+'</button></div></div><div class="tray-col"><h2>'+ (done?'다 맞췄어요! ⭐':'조각을 골라요')+'</h2><p class="guide-text">'+(done?'참 잘했어요, 서하야!':state.help?'노란 칸에 맞는 조각을 찾아서 톡!':'조각을 고른 후 들어갈 자리를 톡!')+'</p><div class="tray '+(!state.help?'free-tray':'')+'" id="tray">'+getChoices(s,target).map(i=>'<button class="piece '+(!state.help?'free':'')+' '+(selected===i?'selected':'')+'" data-piece="'+i+'" aria-label="퍼즐 조각 '+(i+1)+'">'+jig(id,i)+'</button>').join('')+'</div>'+(done?'<button class="primary" id="nextDirect">다음 퍼즐</button>':'')+'</div></div></div></section>';
 bindCalls();$('#back').onclick=home;
 $('#wordSpeak').onclick=()=>speak(w.name,true);
 $('#helpToggle').onclick=()=>{state.help=!state.help;selected=null;save();renderGame();};
 $('#previewBtn').onclick=()=>{clearTimeout(previewTimer);$('#previewImage').hidden=false;speak(w.name);previewTimer=setTimeout(()=>{const node=$('#previewImage');if(node)node.hidden=true},1600)};
 $('#hintBtn').onclick=()=>{if(done){start(id,true);return;}if(!state.help){selected=target;renderGame();const cell=app.querySelector('[data-cell="'+target+'"]');cell.classList.add('target');showToast('빛나는 칸에 조각을 놓아요!');}else{const piece=app.querySelector('[data-piece="'+target+'"]');if(piece){piece.classList.add('hint');clearTimeout(hintTimer);hintTimer=setTimeout(()=>piece.classList.remove('hint'),2600);}}};
 if(done){$('#nextDirect').onclick=()=>nextPuzzle(id);return;}
 app.querySelectorAll('[data-cell]:not([disabled])').forEach(cell=>cell.onclick=()=>{if(selected!==null)place(selected,+cell.dataset.cell);else showToast('먼저 퍼즐 조각을 골라요.')});
 app.querySelectorAll('[data-piece]').forEach(piece=>{
   piece.addEventListener('pointerdown',beginDrag);
   piece.addEventListener('pointermove',moveDrag);
   piece.addEventListener('pointerup',endDrag);
   piece.addEventListener('pointercancel',cancelDrag);
   piece.addEventListener('click',e=>{if(e.detail===0)choose(+piece.dataset.piece)});
 });
 if(resetScroll)top();
}
function choose(i){if(current===null)return;const s=session(current);if(s.placed.includes(i))return;if(state.help){place(i,targetFor(s));}else{selected=i;app.querySelectorAll('[data-piece]').forEach(p=>p.classList.toggle('selected',+p.dataset.piece===i));showToast('어디에 들어갈까요?')}}
function place(piece,cell){
 if(current===null)return;const s=session(current);if(cell===undefined||s.placed.includes(cell)||s.placed.includes(piece))return;
 if(piece!==cell){showToast('다른 조각도 골라볼까?');if(state.help){const hint=app.querySelector('[data-piece="'+targetFor(s)+'"]');hint?.classList.add('hint')}return;}
 s.placed.push(piece);selected=null;const done=s.placed.length===total;
 if(done&&!state.completed.includes(current)){state.completed.push(current);}
 save();renderGame();if(done){celebrate(current);}else if(s.placed.length===3||s.placed.length===6){showToast('잘했어, 서하야! ⭐');speak('잘했어!');}
}
function beginDrag(e){if(e.button!==0&&e.pointerType==='mouse')return;if(activeDrag)return;const el=e.currentTarget;activeDrag={id:e.pointerId,piece:+el.dataset.piece,x:e.clientX,y:e.clientY,el,ghost:null};try{el.setPointerCapture(e.pointerId)}catch(_){}}
function moveDrag(e){const d=activeDrag;if(!d||e.pointerId!==d.id)return;if(!d.ghost&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>8){const g=document.createElement('div');g.className='drag-ghost';const rect=$('#board').getBoundingClientRect();g.style.width=rect.width/3+'px';g.style.height=rect.height/3+'px';g.innerHTML=jig(current,d.piece);document.body.appendChild(g);d.ghost=g;d.el.classList.add('dragging');}if(d.ghost){d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px'}}
function endDrag(e){const d=activeDrag;if(!d||d.id!==e.pointerId)return;const moved=!!d.ghost;const cell=moved?document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cell]'):null;cancelDrag(e);if(moved){if(cell)place(d.piece,+cell.dataset.cell);else showToast('조각을 그림 위에 놓아요.');}else choose(d.piece)}
function cancelDrag(){if(!activeDrag)return;activeDrag.ghost?.remove();activeDrag.el.classList.remove('dragging');activeDrag=null}
function closeModal(){modal.hidden=true;modal.innerHTML='';}
function openModal(html){modal.innerHTML='<section class="modal" role="dialog" aria-modal="true">'+html+'</section>';modal.hidden=false;}
function celebrate(id){const w=words[id];speak('와! 서하야, '+w.name+' 퍼즐 완성! '+w.phrase);
 openModal('<div class="reward">🏆</div><h2>참 잘했어요!</h2>'+picture(id)+'<h2>'+w.name+'</h2><button class="speak big-speak" id="rewardSpeak" aria-label="단어 듣기">🔊</button><p>도감에 별을 모았어요!</p><button class="primary" id="next">다음 퍼즐 🧩</button><button class="soft-button" id="finishHome">그림 도감 보기</button>');
 $('#rewardSpeak').insertAdjacentHTML('afterend',animalButton(id));bindCalls();$('#rewardSpeak').onclick=()=>speak(w.phrase,true);$('#next').onclick=()=>nextPuzzle(id);$('#finishHome').onclick=home;
 for(let i=0;i<45;i++){const c=document.createElement('i');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=['#ffd54c','#36bf9c','#f78ba3','#4bafff','#ac8ef5'][i%5];c.style.animationDelay=Math.random()*.4+'s';c.style.animationDuration=1.7+Math.random()*1.2+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),3300);}
}
function nextPuzzle(id){closeModal();const ordered=[...words.slice(id+1),...words.slice(0,id+1)];let next=ordered.find(w=>!state.completed.includes(w.id));if(!next)next=words[(id+1)%words.length];start(next.id);}
function isInstalled(){return window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}
function updateInstall(){if(isInstalled()){installButton.classList.add('installed');installButton.innerHTML='✓ <span>설치됨</span>';}else{installButton.classList.remove('installed');installButton.innerHTML='⬇ <span>설치하기</span>';}}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;updateInstall();});
window.addEventListener('appinstalled',()=>{installPrompt=null;updateInstall();showToast('퍼즐섬이 설치됐어요!')});
installButton.onclick=async()=>{
 if(isInstalled()){showToast('이미 설치되어 있어요!');return;}
 if(installPrompt){try{await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;}catch(e){showInstallHelp()}return;}
 showInstallHelp();
};
function showInstallHelp(){
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1);
 openModal('<div class="reward">📱</div><h2>놀이섬 설치하기</h2><p>홈 화면에 추가하면 앱처럼 바로 열 수 있어요.</p><div class="install-steps">'+(ios?'<p>1. Safari에서 이 페이지 열기</p><p>2. 공유 버튼 누르기</p><p>3. 홈 화면에 추가 선택하기</p>':'<p>1. Chrome 또는 기본 브라우저에서 열기</p><p>2. 오른쪽 위 메뉴(⋮) 누르기</p><p>3. 앱 설치 또는 홈 화면에 추가 선택하기</p>')+'</div><button class="primary" id="installClose" style="margin-top:17px">알겠어요</button>');
 $('#installClose').onclick=closeModal;
}
soundButton.onclick=()=>{state.sound=!state.sound;playing?.pause();if(!state.sound&&'speechSynthesis' in window)window.speechSynthesis.cancel();save();updateSound();if(state.sound)speak('안녕, 서하야!')};
$('#homeLogo').onclick=home;
modal.onclick=e=>{if(e.target===modal)closeModal()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const lengthOfRound=20;
const easy=words.slice(0,16).concat(words.filter(w=>'소 돼지 개구리 원숭이 펭귄 나비 딸기 포도 수박 당근 우유 기차 비행기 모자 하마'.split(' ').includes(w.name)));
let transition,locked=false;
const spots=[[142,47],[176,47],[210,47],[244,47],[125,81],[159,81],[193,81],[227,81],[261,81],[108,115],[142,115],[176,115],[210,115],[244,115],[278,115],[125,149],[159,149],[193,149],[227,149],[261,149]];
function orchard(n,harvest=false){
 return `<svg class="orchard" viewBox="0 0 386 232" aria-hidden="true">
 <defs>
 <g id="fruit"><path d="M0 -6Q0 -15 -4 -16" stroke="#714126" stroke-width="3" fill="none"/><path fill="#eff867" d="M0 -10Q2 -19 12 -16Q9 -9 0 -10"/>
 <path fill="#ff4644" stroke="#fff4c7" stroke-width="1.6" d="M0 -8C-18 -16 -17 17 -2 13Q0 12 2 13C17 17 18 -16 0 -8"/><ellipse cx="-6" cy="-2" rx="2.6" ry="4" fill="#ffbba2"/></g>
 </defs>
 <circle cx="44" cy="45" r="24" fill="#ffe472" stroke="#fff3ac" stroke-width="6"/>
 <path fill="#a3db81" d="M0 193Q60 130 164 188Q300 128 386 163V232H0Z"/>
 <path fill="#d3ec88" d="M0 185Q123 153 386 207V232H0Z"/>
 <ellipse fill="#89be61" cx="193" cy="210" rx="79" ry="9"/>
 <g style="transform-origin:193px 211px;transform:scale(${.78+n*.011});transition:transform .4s">
 <path fill="#a56542" d="M165 212Q185 202 174 135H211Q202 201 222 212Z"/>
 <path fill="#178963" d="M95 114Q60 66 119 52Q125 10 168 19Q198 -15 233 19Q278 11 282 58Q339 79 302 122Q319 159 278 166Q251 196 194 173Q134 197 111 164Q66 155 95 114"/>
 <path fill="#53bd63" d="M92 106Q69 59 123 51Q136 8 172 23Q198 -10 231 23Q270 15 279 58Q332 78 294 117Q312 153 265 153Q240 177 193 156Q138 180 118 150Q76 148 92 106"/>
 <path d="M118 69Q125 59 139 60M150 41Q154 34 164 34M281 80Q289 84 290 91" stroke="#94e481" stroke-width="7" stroke-linecap="round" fill="none"/>
 ${spots.map(([x,y],i)=>`<g transform="translate(${x} ${y})">${i<n?`<use href="#fruit" class="ripe" style="--dx:${193-x}px;--dy:${193-y}px;--delay:${i*.065}s"/>`:'<circle r="7" fill="#ffffff69"/><circle r="3" fill="#fff2a4"/>'}</g>`).join('')}</g>
 <g fill="#fff8de"><circle cx="45" cy="203" r="7"/><circle cx="336" cy="187" r="6"/><circle cx="318" cy="206" r="4"/></g>
 <g fill="#ffb82c"><circle cx="45" cy="203" r="3"/><circle cx="336" cy="187" r="3"/></g>
 ${harvest?'<path d="M147 193H239L229 224H157Z" fill="#d68837"/><path d="M149 195H237M159 213H227" stroke="#ffcc6a" stroke-width="7" stroke-linecap="round"/><path d="M185 205q8 12 16 0" stroke="#76402b" stroke-width="3" fill="none"/>':''}
 </svg>`;
}
function resetPlay(){
 clearTimeout(transition); clearTimeout(hintTimer);clearTimeout(previewTimer);
 playing?.pause(); window.speechSynthesis?.cancel();locked=false;closeModal();top();
}
function home(){
 resetPlay();current=null;
 const n=state.round?.at||0;
 app.innerHTML=`<section class="garden"><div class="scene">${orchard(n)}<strong class="count">🍎 ${n} / 20</strong></div>
 <h1>서하의 사과나무</h1><p>이름을 듣고 그림을 찾으면 사과가 열려요!</p>
 <button class="grow" id="listen">▶　${n?'이어서 놀기':'듣고 찾기'}</button>
 <p>🧺 지금까지 ${state.baskets||0}바구니 수확했어요</p>
 <button class="book" id="book">그림 도감 · 퍼즐 보기</button></section>`;
 $('#book').onclick=catalogHome;
 $('#listen').onclick=()=>{
   if(!state.sound){state.sound=true;updateSound()}
   if(!state.round){
     const pool=shuffled(words.filter(w=>!easy.includes(w)&&w.name!=='배'));
     const targets=shuffled(easy).slice(0,state.baskets?10:16);
     for(const w of pool)if(targets.length<20&&!targets.some(t=>t.name===w.name))targets.push(w);
     const positions=shuffled(Array.from({length:20},(_,i)=>i%3));
     state.round={at:0,items:shuffled(targets).map((t,i)=>{
       const choices=[];
       for(const w of shuffled(easy)){
         if(w.cat!==t.cat&&!choices.some(v=>v.cat===w.cat)&&w.name!==t.name)choices.push(w);
         if(choices.length===2)break;
       }
       choices.splice(positions[i],0,t);
       return {target:t.id,ids:choices.map(w=>w.id)};
     })};
   }
   save();ask();
 };
}
function ask(){
 resetPlay();
 const round=state.round, n=round.at, {target,ids}=round.items[n],name=words[target].name;
 app.innerHTML=`<section class="garden quiz"><div class="scene">${orchard(n)}<strong class="count">🍎 ${n} / 20</strong></div>
 <button class="repeat" id="repeat" aria-label="${name} 다시 듣기">🔊　${name} <small>다시 듣기</small></button>
 <div class="choices">${ids.map(id=>`<button class="choice" data-id="${id}">${picture(id)}</button>`).join('')}</div>
 <p id="tip">그림을 톡 눌러 봐!</p><button class="book" id="rest">잠깐 쉬기</button></section>`;
 const read=()=>{if(!locked){if(!state.sound){state.sound=true;save();updateSound()}speak(name,true)}};
 $('#repeat').onclick=read;
 if(state.sound)read();
 let misses=0;
 const cards=[...app.querySelectorAll('.choice')];
 for(const card of cards)card.onclick=()=>{
   if(locked||card.disabled)return;
   if(+card.dataset.id!==target){
     card.disabled=true;misses++;$('#tip').textContent='한 번 더 찾아볼까?';
     if(misses===2)cards.find(c=>!c.disabled).classList.add('hintMe');
     speak(name);return;
   }
   locked=true;card.className='choice right';
   round.at++;const done=round.at===lengthOfRound;
   if(done){state.baskets=(state.baskets||0)+1;state.round=null}
   save();
   $('#tip').textContent=['찾았다!','참 잘했어!','멋지다!','딩동댕!','사과가 열렸어!'] [n%5];
   $('.scene').innerHTML=orchard(n+1)+'<strong class="count">🍎 '+(n+1)+' / 20</strong>';
   const fruit=app.querySelectorAll('.ripe')[n];fruit.classList.add('pop');
   if((n+1)%5===0)celebrate();
   speak(['맞아!','잘했어!','멋져!'][n%3]);
   transition=setTimeout(done?finish:ask,(n+1)%5===0?1650:1300);
 };
 $('#rest').onclick=home;
}
function celebrate(){
 for(let i=0;i<26;i++){
  const bit=document.createElement('i');bit.className='petal';
  bit.style.cssText='left:'+Math.random()*99+'%;background:'+['#ffc531','#ff6661','#59dfa6','#ffaada'][i%4]+';animation-delay:'+Math.random()*.3+'s';
  $('.garden').append(bit);bit.onanimationend=()=>bit.remove();
 }
}
function finish(){
 resetPlay();
 app.innerHTML=`<section class="garden harvest"><div class="scene">${orchard(20,true)}</div>
 <h1>서하야, 다 찾았어!</h1><p>사과 20개를 모았어요</p><p>🧺 나의 수확 기록　${state.baskets}바구니</p>
 <button class="grow" id="again">한 번 더 놀기</button><p><button class="book" id="end">오늘은 여기까지</button></p></section>`;
 celebrate();speak('우와! 서하야, 사과 스무 개를 다 모았어!');
 $('#again').onclick=()=>{home();$('#listen').click()};$('#end').onclick=home;
}
// A short slide should still activate the button under the first fingertip.
if(isInstalled()){
 document.documentElement.classList.add('installed-app');
 let press=null;
 app.addEventListener('touchstart',e=>{
   const button=e.target.closest('.garden button:enabled');
   if(!button)return;
   if(e.cancelable)e.preventDefault();
   if(press||e.touches.length!==1)return;
   const t=e.changedTouches[0];
   press={button,id:t.identifier,x:t.clientX,y:t.clientY};
   button.classList.add('held');
 },{passive:false});
 function release(e){
   if(!press)return;
   const t=Array.from(e.changedTouches).find(t=>t.identifier===press.id);
   if(!t)return;
   const {button,x,y}=press;
   press=null;
   button.classList.remove('held');
   if(e.type==='touchcancel'||!button.isConnected)return;
   if(e.cancelable)e.preventDefault();
   if(Math.hypot(t.clientX-x,t.clientY-y)<=48||button.contains(document.elementFromPoint(t.clientX,t.clientY)))button.click();
 }
 app.addEventListener('touchend',release,{passive:false});
 app.addEventListener('touchcancel',release);
}
updateSound();updateInstall();home();
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(()=>{});}

})();

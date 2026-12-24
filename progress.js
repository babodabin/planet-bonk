// Planet Bonk — 매일 목표(DAILY) · 기록 지키기(BACKUP)
(function(){
  const el=(tag, cls, text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!==undefined) e.textContent=text; return e; };

  // ───────── 매일 목표: 날짜마다 3개. 다 깨면 덤으로 별가루 더 ─────────
  const KEY='pb-daily', NAMES=['Moon','Mercury','Mars','Venus','Earth'], NEED=[8,8,6,5,4], REWARD=[20,30,40], ALL_BONUS=50;
  const dayKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  function today(){ return dayKey(new Date()); }
  function yesterday(){ const d=new Date(); d.setDate(d.getDate()-1); return dayKey(d); }
  // 같은 날은 누구나 같은 목표 (날짜로 정함)
  function goalsFor(day){
    let h=2166136261; for(const ch of day){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619); }
    const rnd=n=>{ h=Math.imul(h^(h>>>15),2246822507); h^=h>>>13; return (h>>>0)%n; };
    const t=rnd(5);
    const easy=[{ k:'bonk', t, n:NEED[t] }, { k:'game', n:3 }][rnd(4)===0?1:0];
    const mid=[{ k:'dust', n:100 }, { k:'ship', n:3 }, { k:'bonk', t:(t+2)%5, n:NEED[(t+2)%5]+2 }][rnd(3)];
    const hard=[{ k:'score', n:50+rnd(4)*10 }, { k:'level', n:6 }, { k:'ship1', n:2 }][rnd(3)];
    return [easy, mid, hard];
  }
  function text(g){
    if(g.k==='bonk') return 'Bonk '+NAMES[g.t]+' '+g.n+' times';
    if(g.k==='game') return 'Finish '+g.n+' games';
    if(g.k==='dust') return 'Collect '+g.n+' Stardust in games';
    if(g.k==='ship') return 'Hit '+g.n+' spacecraft';
    if(g.k==='ship1') return 'Hit '+g.n+' spacecraft in one game';
    if(g.k==='score') return 'Score '+g.n+' in one game';
    return 'Reach LEVEL '+g.n;
  }
  const int=v=>Number.isFinite(v) && v>0 ? Math.floor(v) : 0;
  let st=null, dirty=false, earn=()=>{}, todayApi=null;
  // 새 행성 모습 알림: 오늘의 목표 3개를 다 하거나 트로피를 받으면 모습 하나 (게임 화면·메뉴에서 꺼내 보여 줌)
  const lookNews=[];
  function giveLook(){ const L=window.PBSpace && PBSpace.addLook ? PBSpace.addLook() : null; if(L) lookNews.push(L); }
  window.PBLookNews={ take:()=>lookNews.splice(0) };
  function state(){
    const day=today();
    if(!st){
      let s=null; try{ s=JSON.parse(localStorage.getItem(KEY)); }catch(e){}
      st = s && typeof s==='object' && typeof s.day==='string' ? s : { day:'', p:[0,0,0], done:[false,false,false], bonus:false, streak:0, last:'' };
      st.p=[0,1,2].map(i=>int((st.p||[])[i])); st.done=[0,1,2].map(i=>!!(st.done||[])[i]); st.streak=int(st.streak);
    }
    if(st.day!==day) st={ day, p:[0,0,0], done:[false,false,false], bonus:false, streak: st.last===yesterday() ? st.streak : 0, last:st.last||'' };
    return st;
  }
  function save(){ if(!dirty) return; dirty=false; try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){} }
  // 게임에서 일어난 일을 알림. 이번에 깬 목표가 있으면 받은 별가루 수를 돌려줌
  function on(kind, v){
    const s=state(), goals=goalsFor(s.day);
    let won=0;
    goals.forEach((g,i)=>{
      if(s.done[i]) return;
      let p=s.p[i];
      if(kind==='bonk' && g.k==='bonk' && g.t===v) p++;
      else if(kind==='game' && g.k==='game') p++;
      else if(kind==='dust' && g.k==='dust') p+=v;
      else if(kind==='ship' && g.k==='ship') p++;
      else if(kind==='ship1' && g.k==='ship1') p=Math.max(p,v);
      else if(kind==='score' && g.k==='score') p=Math.max(p,v);
      else if(kind==='level' && g.k==='level') p=Math.max(p,v);
      if(p===s.p[i]) return;
      s.p[i]=Math.min(g.n,p); dirty=true;
      if(p>=g.n){
        s.done[i]=true; won+=REWARD[i];
        if(s.last!==s.day){ s.streak=(s.last===yesterday() ? s.streak : 0)+1; s.last=s.day; }
      }
    });
    if(s.done.every(Boolean) && !s.bonus){ s.bonus=true; won+=ALL_BONUS+Math.min(5,s.streak)*10; dirty=true; giveLook(); }
    if(won){ earn(won); save(); }
    return won;
  }
  function label(){ return 'DAILY  '+state().done.filter(Boolean).length+' / 3'; }
  function open(){
    const s=state(), goals=goalsFor(s.day), wrap=el('div','dy-list');
    goals.forEach((g,i)=>{
      const row=el('div','dy-row'+(s.done[i]?' done':''));
      const top=el('div','dy-top'); top.append(el('span','',text(g)), el('b','', s.done[i] ? 'DONE' : '✦ '+REWARD[i]));
      const bar=el('div','sp-bar'), fill=el('i'); fill.style.width=Math.min(100, s.p[i]/g.n*100)+'%'; bar.appendChild(fill);
      row.append(top, bar, el('div','dy-num', s.p[i]+' / '+g.n));
      wrap.appendChild(row);
    });
    const streak=s.last===s.day || s.last===yesterday() ? s.streak : 0;
    const bonus=ALL_BONUS+Math.min(5, s.last===s.day ? streak : streak+1)*10;
    wrap.appendChild(el('div','dy-note', s.bonus ? 'All done! New goals tomorrow.' : 'Finish all 3 for a bonus of ✦ '+bonus+'.'));
    if(streak>0) wrap.appendChild(el('div','dy-streak', streak+(streak===1?' DAY':' DAYS IN A ROW')));
    // 오늘의 판 (2026-12-10): 하루 한 번, 모두 같은 시작
    let close=()=>{};
    if(todayApi){
      const t=todayApi.info(), box=el('div','dy-row'), top=el('div','dy-top');
      top.append(el('span','',"TODAY'S GAME"), el('b','', t.played ? 'DONE' : 'ONCE A DAY'));
      box.append(top, el('div','dy-num', t.played ? 'Your score today: '+t.best+'. A new start comes tomorrow.' : 'Everyone gets the same start today. One try a day.'));
      if(!t.played){ const b=el('button','sp-buy',"PLAY TODAY'S GAME"); b.type='button'; b.id='today-btn'; b.style.marginTop='8px'; b.addEventListener('click', ()=>{ close(); todayApi.start(); }); box.appendChild(b); }
      wrap.appendChild(box);
    }
    { const sh=shower(), box=el('div','dy-row'), top=el('div','dy-top'), s=sh||nextShower();
      top.append(el('span','','METEOR SHOWER'), el('b','', sh ? 'TODAY!' : showerWhen(s)));
      box.append(top, el('div','dy-num', sh ? 'The '+s[0]+' are falling today! Every game has more sparkles and rainbow sparkles.' : 'Next: the '+s[0]+'. On those days every game has more sparkles.'));
      if(sh) box.style.borderColor='#ffd98a';
      wrap.appendChild(box); }
    // 우주 퀴즈 (2026-12-10): 하루 3문제, 맞히면 ✦ 10
    if(typeof PBSpace!=='undefined' && PBSpace.quizQ){ const qb=el('div','dy-row'); wrap.appendChild(qb); quizBox(qb, s.day); }
    close=JPI.modal('DAILY GOALS', wrap);
  }

  // 진짜 유성우 날 (2026-12-10): 해마다 같은 날짜쯤 별똥별이 많이 떨어짐. 그날 게임은 반짝이·무지개 반짝이가 더 많고 별똥별이 지나감
  //  [이름, 월, 시작일, 끝일] — 가장 많이 떨어지는 날 앞뒤
  const SHOWERS=[['QUADRANTIDS',1,2,4],['LYRIDS',4,21,23],['ETA AQUARIIDS',5,5,7],['PERSEIDS',8,11,13],['ORIONIDS',10,20,22],['LEONIDS',11,16,18],['GEMINIDS',12,13,15]];
  const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  function shower(d){ d=d||new Date(); const m=d.getMonth()+1, day=d.getDate(); return SHOWERS.find(s=>s[1]===m && day>=s[2] && day<=s[3])||null; }
  function nextShower(d){ d=new Date((d||new Date()).getTime()); for(let i=0;i<370;i++){ d.setDate(d.getDate()+1); const s=shower(d); if(s) return s; } return SHOWERS[0]; }
  const showerWhen=s=>MON[s[1]-1]+' '+s[2]+'–'+s[3];
  const QUIZ_N=3, QUIZ_DUST=10;
  function quizState(day){ let v=null; try{ v=JSON.parse(localStorage.getItem('pb-quiz')); }catch(e){} return v && v.day===day ? v : { day, n:0, ok:0 }; }
  function quizBox(box, day){
    box.textContent='';
    const q=quizState(day), top=el('div','dy-top');
    top.append(el('span','','SPACE QUIZ'), el('b','', q.n>=QUIZ_N ? 'DONE' : (q.n+1)+' / '+QUIZ_N));
    box.appendChild(top);
    if(q.n>=QUIZ_N){ box.appendChild(el('div','dy-num', 'Quiz done for today: '+q.ok+' / '+QUIZ_N+' right. New questions tomorrow.')); return; }
    const Q=PBSpace.quizQ(day, q.n);
    box.appendChild(el('div','dy-num', 'Which one is this? ✦ '+QUIZ_DUST+' for a right answer.'));
    const qt=el('div','dy-quiz', Q.text); qt.style.cssText='margin:8px 0;line-height:1.45;color:#e8eef0'; box.appendChild(qt);
    const row=el('div',''); row.style.cssText='display:flex;gap:6px;flex-wrap:wrap';
    Q.choices.forEach(c=>{
      const b=el('button','sp-buy',c.name); b.type='button'; b.style.flex='1';
      b.addEventListener('click', ()=>{
        const cur=quizState(day); if(cur.n!==q.n) return;   // 두 번 눌림 막기
        const right=c.tier===Q.answer;
        cur.n++; if(right){ cur.ok++; earn(QUIZ_DUST); }
        try{ localStorage.setItem('pb-quiz', JSON.stringify(cur)); }catch(e){}
        row.querySelectorAll('button').forEach(x=>{ x.disabled=true; });
        const res=el('div','dy-num', right ? 'RIGHT!  ✦ '+QUIZ_DUST : 'The answer: '+Q.choices.find(x=>x.tier===Q.answer).name);
        res.style.cssText='margin-top:8px;color:'+(right?'#9fe0ff':'#ffb090');
        const nx=el('button','sp-buy', cur.n>=QUIZ_N ? 'OK' : 'NEXT'); nx.type='button'; nx.style.marginTop='8px';
        nx.addEventListener('click', ()=>quizBox(box, day));
        box.append(res, nx);
      });
      row.appendChild(b);
    });
    box.appendChild(row);
  }

  // ───────── 트로피(업적): 한 번 깨면 끝. 받을 때 별가루 ─────────
  //  n: 모든 판을 합친 수 (bonk 박치기 · junk 부순 쓰레기 · hole 없앤 블랙홀 · spark 주운 반짝이)
  //  나머지는 그때그때 상태를 봄 (최고 점수 · 최고 레벨 · 우주선 · MY SPACE 행성 · 우주선 LV)
  const TKEY='pb-trophy';
  const TROPHIES=[
    { id:'lv5',  text:'Reach LEVEL 5',  get:x=>x.bestLevel, n:5,  r:20 },
    { id:'lv9',  text:'Reach LEVEL 9',  get:x=>x.bestLevel, n:9,  r:40 },
    { id:'lv13', text:'Reach LEVEL 13, where the Sun joins', get:x=>x.bestLevel, n:13, r:100 },   // 이 게임은 태양이 레벨 13부터
    { id:'sc100', text:'Score 100 in one game', get:x=>x.best, n:100, r:30 },
    { id:'sc250', text:'Score 250 in one game', get:x=>x.best, n:250, r:80 },
    { id:'b100', text:'Bonk 100 planets', get:x=>x.n.bonk, n:100, r:30 },
    { id:'b1000', text:'Bonk 1000 planets', get:x=>x.n.bonk, n:1000, r:100 },
    { id:'spark', text:'Pick up 100 Stardust sparkles', get:x=>x.n.spark, n:100, r:30 },
    { id:'junk', text:'Break 20 pieces of space junk', get:x=>x.n.junk, n:20, r:30 },
    { id:'hole', text:'Beat 5 black holes', get:x=>x.n.hole, n:5, r:50 },
    { id:'ships', text:'Meet all 8 spacecraft', get:x=>x.ships, n:8, r:60 },
    { id:'rare', text:'Meet a very rare spacecraft', get:x=>x.rare, n:1, r:50 },
    { id:'ship10', text:'Upgrade your ship to LV 10', get:x=>x.shipLv, n:10, r:60 },
    { id:'all10', text:'Bring all 10 planets to MY SPACE', get:x=>x.owned, n:10, r:100 },
    { id:'orion', text:'Find everything in the Orion Nebula', get:x=>x.orion, n:6, r:150 },
    { id:'combo', text:'Make 50 combos', get:x=>x.n.combo, n:50, r:60 },
    { id:'constel', text:'Complete the Orion constellation', get:x=>x.constel||0, n:6, r:200 }
  ];
  let tst=null, tdirty=false, tlook=()=>({});
  function tstate(){
    if(tst) return tst;
    let v=null; try{ v=JSON.parse(localStorage.getItem(TKEY)); }catch(e){}
    const n=v && v.n && typeof v.n==='object' ? v.n : {};
    tst={ n:{ bonk:int(n.bonk), junk:int(n.junk), hole:int(n.hole), spark:int(n.spark), combo:int(n.combo) },
      done:Array.isArray(v&&v.done) ? v.done.filter(id=>TROPHIES.some(t=>t.id===id)) : [] };
    return tst;
  }
  function tsave(){ if(!tdirty) return; tdirty=false; try{ localStorage.setItem(TKEY, JSON.stringify(tstate())); }catch(e){} }
  // 새로 깬 트로피 목록을 돌려줌 (별가루는 여기서 바로 줌)
  function tcheck(){
    const s=tstate(), x=Object.assign({ n:s.n }, tlook()), got=[];
    for(const t of TROPHIES){
      if(s.done.includes(t.id) || !((t.get(x)||0)>=t.n)) continue;
      s.done.push(t.id); got.push(t); earn(t.r); tdirty=true; giveLook();
    }
    tsave();
    return got;
  }
  function tadd(kind, v){
    const s=tstate();
    if(!(kind in s.n)) return [];
    s.n[kind]+=v||1; tdirty=true;
    return tcheck();
  }
  function topen(){
    tcheck();
    const s=tstate(), x=Object.assign({ n:s.n }, tlook()), wrap=el('div','dy-list');
    wrap.appendChild(el('div','dy-note', s.done.length+' / '+TROPHIES.length+' TROPHIES'));
    // 아직 못 받은 것을 위에, 받은 것은 아래로
    for(const t of [...TROPHIES.filter(t=>!s.done.includes(t.id)), ...TROPHIES.filter(t=>s.done.includes(t.id))]){
      const ok=s.done.includes(t.id), p=Math.min(t.n, t.get(x)||0);
      const row=el('div','dy-row'+(ok?' done':''));
      const top=el('div','dy-top'); top.append(el('span','',(ok?'🏆 ':'')+t.text), el('b','', ok ? 'DONE' : '✦ '+t.r));
      row.appendChild(top);
      if(!ok && t.n>1){ const bar=el('div','sp-bar'), f=el('i'); f.style.width=Math.min(100,p/t.n*100)+'%'; bar.appendChild(f); row.append(bar, el('div','dy-num', p+' / '+t.n)); }
      wrap.appendChild(row);
    }
    JPI.modal('TROPHIES', wrap);
  }

  // ───────── 기록 지키기: 모든 기록을 글자 코드로 만들어 두었다가 되살림 ─────────
  // 순위표에 올린 기록(pb-best 등)은 기기마다 다르므로 넣지 않음
  const num=(v,max)=>typeof v==='number' && Number.isFinite(v) && v>=0 && v<=max;
  const isInt=(v,max)=>num(v,max) && Math.floor(v)===v;
  const map=(v,ok)=>v && typeof v==='object' && !Array.isArray(v) && Object.keys(v).length<200 && Object.entries(v).every(([k,x])=>/^[a-z0-9]{1,16}$/i.test(k) && ok(x));
  const tiers=v=>Array.isArray(v) && v.length<=10 && v.every(t=>isInt(t,9));
  const coord=v=>typeof v==='number' && Number.isFinite(v) && Math.abs(v)<10000;
  const CHECK={
    'pb-record':v=>isInt(v,1e6), 'pb-record-easy':v=>isInt(v,1e6), 'pb-record-vhard':v=>isInt(v,1e6), 'pb-dust':v=>isInt(v,1e7), 'pb-guide':tiers, 'pb-seen':tiers, 'pb-own':tiers, 'pb-total':v=>isInt(v,1e9),
    'pb-lv':v=>map(v,x=>isInt(x,10)), 'pb-skin':v=>map(v,x=>isInt(x,20)), 'pb-looks':v=>map(v,x=>isInt(x,1023)), 'pb-ships':v=>map(v,x=>isInt(x,1e6)),
    'pb-last':v=>v && isInt(v.s,1e6) && isInt(v.l,1000),
    'pb-history':v=>Array.isArray(v) && v.length<=15 && v.every(g=>g && isInt(g.s,1e6) && isInt(g.l,1000) && (g.m===undefined || /^(easy|hard|vhard)$/.test(g.m)) && /^\d{4}-\d\d-\d\d$/.test(g.d)),
    'pb-ship':v=>PBShip.valid(v),
    'pb-trophy':v=>v && typeof v==='object' && map(v.n, x=>isInt(x,1e7)) && Array.isArray(v.done) && v.done.length<=50 && v.done.every(x=>typeof x==='string' && x.length<12),
    'pb-sky':v=>v && typeof v==='object' && isInt(v.lv,10) && isInt(v.bg,10) && Array.isArray(v.deco) && v.deco.length<=10 && v.deco.every(x=>typeof x==='string' && x.length<10),
    'pb-cday':v=>typeof v==='string' && /^\d{4}-\d\d-\d\d$/.test(v),
    'pb-quiz':v=>v && typeof v==='object' && /^\d{4}-\d\d-\d\d$/.test(v.day) && isInt(v.n,10) && isInt(v.ok,10),
    'pb-today':v=>v && typeof v==='object' && /^\d{4}-\d\d-\d\d$/.test(v.day) && isInt(v.best,1e6) && typeof v.played==='boolean',
    'pb-pages':v=>Array.isArray(v) && v.length<=10 && v.every(x=>typeof x==='string' && x.length<20),
    'pb-daily':v=>v && /^\d{4}-\d\d-\d\d$/.test(v.day) && /^(\d{4}-\d\d-\d\d)?$/.test(v.last||'') && isInt(v.streak,100000) && Array.isArray(v.p) && v.p.length===3 && v.p.every(x=>isInt(x,1e6)) && Array.isArray(v.done) && v.done.length===3,
    'pb-save':v=>v && Array.isArray(v.balls) && v.balls.length<=200 && v.balls.every(b=>b && isInt(b.tier,9) && coord(b.x) && coord(b.y) && coord(b.vx) && coord(b.vy) && isInt(b.id,1e9))
      && Array.isArray(v.queue) && v.queue.length===4 && v.queue.every(t=>isInt(t,9)) && isInt(v.level,1000) && v.level>=1 && isInt(v.popped,1e6)
      && coord(v.until) && isInt(v.record,1e6) && isInt(v.ballSeq,1e9) && (v.gd===undefined || isInt(v.gd,1e6)) && (v.sh===undefined || isInt(v.sh,9)) && (v.seed===undefined || isInt(v.seed,1e9)) && (v.rs===undefined || (Number.isInteger(v.rs) && Math.abs(v.rs)<2**32))
  };
  // 글자 그대로 저장하는 설정 · 첫 판 안내 표시도 같이 지킴 (되살린 뒤 소리 설정이 바뀌거나 시범이 다시 나오던 것, 2026-12-09 출시 점검)
  const RAW=[[/^pb-(music|sfx|vibe|cards)$/, /^(on|off)$/], [/^pb-vol$/, /^(low|mid|high)$/], [/^pb-sink$/, /^(normal|slow|off|easy|hard|vhard)$/], [/^pb-lang$/, /^(en|ko)$/],
    [/^pb-(tut|help)-[a-z0-9]{1,16}$/, /^1$/], [/^pb-tut-soft$/, /^[0-9]$/]];   // tut-soft는 남은 안내 횟수(숫자)
  const rawOk=(k,v)=>typeof v==='string' && RAW.some(([kr,vr])=>kr.test(k) && vr.test(v));
  function rawNow(){ const o={}; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i), v=localStorage.getItem(k); if(rawOk(k,v)) o[k]=v; } return o; }
  function sum(s){ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return (h>>>0).toString(36); }
  function makeCode(){
    const o={};
    for(const k of Object.keys(CHECK)){
      try{ const v=JSON.parse(localStorage.getItem(k)); if(v!==null && CHECK[k](v)) o[k]=v; }catch(e){}
    }
    const name=localStorage.getItem('pb-name'); if(name && PBRank.validName(name)==='') o['pb-name']=name;
    o.raw=rawNow();
    const json=JSON.stringify(o);
    return 'PB1.'+btoa(json).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')+'.'+sum(json);
  }
  function readCode(raw){
    const m=/PB1\.([A-Za-z0-9_-]+)\.([a-z0-9]+)/.exec(String(raw).replace(/\s+/g,''));
    if(!m || m[1].length>200000) return null;
    try{
      const json=atob(m[1].replace(/-/g,'+').replace(/_/g,'/'));
      if(sum(json)!==m[2]) return null;
      const o=JSON.parse(json), out={};
      if(!o || typeof o!=='object') return null;
      for(const k of Object.keys(CHECK)) if(o[k]!==undefined && CHECK[k](o[k])) out[k]=o[k];
      if(typeof o['pb-name']==='string' && PBRank.validName(o['pb-name'])==='') out['pb-name']=o['pb-name'];
      if(o.raw && typeof o.raw==='object' && !Array.isArray(o.raw)){ out.raw={}; for(const [k,v] of Object.entries(o.raw).slice(0,60)) if(rawOk(k,v)) out.raw[k]=v; }
      return out['pb-guide'] || out['pb-record']!==undefined ? out : null;   // 빈 코드로 기록을 지우는 일 방지
    }catch(e){ return null; }
  }
  function apply(o){
    // 코드에 없는 기록은 지워서, 저장했을 때와 똑같이 만듦
    for(const k of Object.keys(CHECK)) if(o[k]===undefined) localStorage.removeItem(k);
    // 설정·안내 표시: 새 코드(raw가 있는 코드)일 때만 그대로 맞춤 (예전 코드로 되살리면 지금 설정은 그대로 둠)
    if(o.raw){ for(const k of Object.keys(rawNow())) if(!(k in o.raw)) localStorage.removeItem(k); for(const [k,v] of Object.entries(o.raw)) localStorage.setItem(k, v); }
    for(const [k,v] of Object.entries(o)) if(k!=='raw') localStorage.setItem(k, k==='pb-name' ? v : JSON.stringify(v));
  }
  function summary(o){
    const lv=o['pb-lv']||{}, grown=Object.values(lv).reduce((a,b)=>a+Math.max(0,b-1),0);
    return 'Best '+Math.max(o['pb-record']||0, o['pb-record-easy']||0, o['pb-record-vhard']||0)+' · ✦ '+(o['pb-dust']||0)+' · '+(o['pb-guide']||[]).length+' / 10 planets · '+grown+' grown levels';
  }
  async function copy(area){
    try{ await navigator.clipboard.writeText(area.value); return true; }catch(e){}
    try{ area.focus(); area.select(); return document.execCommand('copy'); }catch(e){ return false; }
  }
  function openBackup(flush){
    flush();
    const wrap=el('div','bk'), code=makeCode(), area=el('textarea','bk-code');
    area.readOnly=true; area.value=code; area.rows=3;
    const msg=el('div','bk-msg'), row=el('div','bk-row');
    const c=el('button','bk-btn','COPY CODE'); c.type='button';
    c.addEventListener('click', async()=>{ msg.textContent=await copy(area) ? 'Copied. Paste it somewhere safe, like your notes.' : 'Press and hold the code to copy it.'; });
    row.appendChild(c);
    if(navigator.share){
      const sh=el('button','bk-btn line','SEND'); sh.type='button';
      sh.addEventListener('click', ()=>{ navigator.share({ title:'Planet Bonk backup', text:code }).catch(()=>{}); });
      row.appendChild(sh);
    }
    const inp=el('textarea','bk-code'); inp.rows=3; inp.placeholder='Paste a backup code here';
    inp.setAttribute('autocapitalize','off'); inp.setAttribute('autocorrect','off'); inp.spellcheck=false;
    const r=el('button','bk-btn line','RESTORE'); r.type='button';
    const msg2=el('div','bk-msg'); let ready=null;
    inp.addEventListener('input', ()=>{ ready=null; r.textContent='RESTORE'; msg2.textContent=''; });
    r.addEventListener('click', ()=>{
      const o=readCode(inp.value);
      if(!o){ ready=null; r.textContent='RESTORE'; msg2.textContent='This code is not right. Copy the whole code and try again.'; return; }
      if(ready!==inp.value){ ready=inp.value; r.textContent='YES, REPLACE'; msg2.textContent=summary(o)+'. This replaces everything on this phone.'; return; }
      apply(o); location.reload();
    });
    wrap.append(el('p','','Your progress lives only on this phone. If you delete the app icon, it can be lost. Keep this code to bring it back.'),
      area, row, msg, el('div','sp-label','BRING BACK'), inp, r, msg2);
    JPI.modal('BACKUP', wrap);
  }

  window.PBDaily = { on, save, label, open, day:()=>state().day, shower:()=>shower(), init(fn, today){ earn=fn; todayApi=today||null; state(); } };
  window.PBTrophy = { add:tadd, check:tcheck, open:topen, count:()=>tstate().done.length, total:TROPHIES.length, init(look){ tlook=look; } };
  window.PBBackup = { open:openBackup, makeCode, readCode };
})();

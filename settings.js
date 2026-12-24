// Planet Bonk — 설정(배경음악·효과음·진동)과 안내 창
(function(){
  const KEYS = { music:'pb-music', sfx:'pb-sfx', vibe:'pb-vibe', cards:'pb-cards' };
  // 같은 곳을 0.3초 안에 또 누르면 무시 (빠르게 여러 번 눌러 두 번 사거나 창이 겹쳐 뜨는 것 방지)
  let lastTap={ x:-99, y:-99, t:-1e9 };
  document.addEventListener('click', e=>{
    if(!e.isTrusted) return;
    // 처리한 시각이 아니라 실제로 누른 시각으로 셈: 폰이 버벅여 두 번째 누름이 늦게 처리돼도 연타로 알아봄 (2026-12-25 출시 점검)
    const now=e.timeStamp || performance.now();
    // 막은 누름도 시간을 다시 잼: 빠르게 계속 누르는 동안은 첫 번만 처리 (3연타에 두 번 사던 것 고침, 2026-12-09 출시 점검)
    if(now-lastTap.t<300 && Math.abs(e.clientX-lastTap.x)<24 && Math.abs(e.clientY-lastTap.y)<24){ lastTap.t=now; e.stopImmediatePropagation(); e.preventDefault(); return; }
    lastTap={ x:e.clientX, y:e.clientY, t:now };
  }, true);

  function on(name){ try{ return localStorage.getItem(KEYS[name])!=='off'; }catch(e){ return true; } }
  function set(name, val){ try{ localStorage.setItem(KEYS[name], val?'on':'off'); }catch(e){} }

  // 소리 크기: 기본은 작게
  const VOLS=['low','mid','high'];
  function volume(){ try{ const v=localStorage.getItem('pb-vol'); return VOLS.includes(v) ? v : 'low'; }catch(e){ return 'low'; } }

  // 난이도: 쏠 때마다 중력이 행성을 당기는 정도 (기본 HARD). 예전 설정(normal·slow·off)은 HARD·EASY·EASY로 읽음 (2026-12-25)
  const SINKS=['easy','hard','vhard'], SINK_LABEL={ easy:'EASY', hard:'HARD', vhard:'VERY HARD' }, SINK_OLD={ normal:'hard', slow:'easy', off:'easy' };
  function sinking(){ try{ const v=localStorage.getItem('pb-sink'); return SINKS.includes(v) ? v : SINK_OLD[v]||'hard'; }catch(e){ return 'hard'; } }

  const diffLabel=d=>SINK_LABEL[d]||SINK_LABEL.hard;

  const canVibrate = typeof navigator!=='undefined' && typeof navigator.vibrate==='function';
  function vibrate(pattern){
    if(!canVibrate || !on('vibe')) return;
    try{ navigator.vibrate(pattern); }catch(e){}
  }

  let openCount = 0;
  function isOpen(){ return openCount>0; }

  const CSS = `
  .jpi-modal{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;
    background:rgba(0,0,0,0.82);padding:20px;}
  .jpi-box{width:min(88vw,340px);max-height:86vh;overflow-y:auto;touch-action:pan-y;
    background:#050505;border:2px solid rgba(255,255,255,0.85);border-radius:8px;
    box-shadow:0 0 18px rgba(255,255,255,0.3);padding:22px 20px 18px;
    display:flex;flex-direction:column;gap:18px;}
  .jpi-title{font-family:'Special Elite',monospace;color:#e8eaea;font-size:22px;letter-spacing:0.14em;
    text-align:center;text-shadow:0 0 12px rgba(255,255,255,0.3);}
  .jpi-list{display:flex;flex-direction:column;gap:12px;}
  .jpi-row{display:flex;justify-content:space-between;align-items:center;
    font-family:-apple-system,'Apple SD Gothic Neo',sans-serif;font-size:15px;color:#c8cccc;}
  .jpi-toggle{min-height:44px;font-family:'Special Elite',monospace;font-size:14px;letter-spacing:0.12em;min-width:80px;
    padding:7px 12px;border-radius:6px;border:1px solid #3a3f3f;background:transparent;color:#7a8080;cursor:pointer;}
  .jpi-toggle.on{color:#000;background:#e8eaea;border-color:#e8eaea;box-shadow:0 0 10px rgba(255,255,255,0.35);}
  .jpi-toggle:disabled{cursor:default;font-family:-apple-system,'Apple SD Gothic Neo',sans-serif;
    font-size:12px;letter-spacing:0;color:#8a9292;}
  .jpi-help{font-family:-apple-system,'Apple SD Gothic Neo',sans-serif;font-size:14px;line-height:1.65;
    color:#c8cccc;display:flex;flex-direction:column;gap:9px;}
  .jpi-help p{position:relative;padding-left:14px;}
  .jpi-help p::before{content:'•';position:absolute;left:0;color:#6c7171;}
  .jpi-close{min-height:44px;align-self:center;font-family:'Special Elite',monospace;font-size:15px;letter-spacing:0.16em;
    color:#000;background:#e8eaea;border:none;border-radius:4px;padding:9px 30px;cursor:pointer;
    box-shadow:0 0 14px rgba(255,255,255,0.35), 0 0 0 16px #050505;
    position:sticky;bottom:0;z-index:2;}
  /* 위 position:sticky — 창 내용이 길어도 닫기 버튼은 늘 창 아래에 보임 (작은 화면에서 스크롤해야 보이던 것, 2026-12-09 출시 점검) */
  .jpi-extra{min-height:44px;margin-top:6px;font-family:'Special Elite',monospace;font-size:14px;letter-spacing:0.14em;
    color:#c8cccc;background:transparent;border:1px solid #3a3f3f;border-radius:6px;padding:9px;cursor:pointer;}
  .jpi-close:active,.jpi-toggle:active,.jpi-extra:active{transform:translateY(1px);}
  `;
  function injectCss(){
    if(document.getElementById('jpi-modal-css')) return;
    const s=document.createElement('style'); s.id='jpi-modal-css'; s.textContent=CSS;
    document.head.appendChild(s);
  }

  function modal(title, body, onClose, closeLabel){
    injectCss();
    const back=document.createElement('div'); back.className='jpi-modal';
    const box=document.createElement('div'); box.className='jpi-box';
    const h=document.createElement('div'); h.className='jpi-title'; h.textContent=title;
    const close=document.createElement('button'); close.className='jpi-close'; close.textContent=closeLabel||'CLOSE';
    box.append(h, body, close);
    back.appendChild(box);
    openCount++;
    function done(){
      if(!back.parentNode) return;
      back.remove(); openCount--;
      if(onClose) onClose();
    }
    close.addEventListener('click', done);
    back.addEventListener('click', e=>{ if(e.target===back) done(); });
    document.body.appendChild(back);
    return done;
  }

  // onChange(name, value): 화면마다 배경음악을 켜고 끄는 등 즉시 반영할 일을 처리
  // help: { title, lines } 를 주면 맨 아래에 게임 방법 버튼이 생김
  function openSettings(onChange, help, extras){
    const list=document.createElement('div'); list.className='jpi-list';
    // cards: 게임 중 처음 만난 행성·우주선 설명 카드 (끄면 게임이 멈추지 않고 MY SPACE·도감에만 들어감)
    const rows=[['music','Music'],['sfx','Sound effects'],['vibe','Vibration'],['cards','Explain new planets']];
    for(const [key,label] of rows){
      const row=document.createElement('div'); row.className='jpi-row';
      const name=document.createElement('span'); name.textContent=label;
      const btn=document.createElement('button'); btn.className='jpi-toggle';
      const unsupported = key==='vibe' && !canVibrate;
      function render(){
        const v=on(key);
        btn.textContent = unsupported ? 'Not supported' : (v?'ON':'OFF');
        btn.classList.toggle('on', v && !unsupported);
      }
      if(unsupported) btn.disabled=true;
      btn.addEventListener('click', ()=>{
        const v=!on(key);
        set(key, v); render();
        if(key==='vibe' && v) vibrate(40);
        if(onChange) onChange(key, v);
      });
      render();
      row.append(name, btn);
      list.appendChild(row);
    }
    const vr=document.createElement('div'); vr.className='jpi-row';
    const vn=document.createElement('span'); vn.textContent='Volume';
    const vb=document.createElement('button'); vb.className='jpi-toggle'; vb.textContent=volume().toUpperCase();
    vb.addEventListener('click', ()=>{
      const v=VOLS[(VOLS.indexOf(volume())+1)%VOLS.length];
      try{ localStorage.setItem('pb-vol', v); }catch(e){}
      vb.textContent=v.toUpperCase();
      if(onChange) onChange('volume', v);
    });
    vr.append(vn, vb); list.insertBefore(vr, list.children[2]||null);
    const sr=document.createElement('div'); sr.className='jpi-row';
    const sn=document.createElement('span'); sn.textContent='Difficulty (next game)';
    const sb=document.createElement('button'); sb.className='jpi-toggle'; sb.textContent=SINK_LABEL[sinking()];
    sb.addEventListener('click', ()=>{
      const v=SINKS[(SINKS.indexOf(sinking())+1)%SINKS.length];
      try{ localStorage.setItem('pb-sink', v); }catch(e){}
      sb.textContent=SINK_LABEL[v];
      if(onChange) onChange('sinking', v);
    });
    sr.append(sn, sb); list.insertBefore(sr, vr.nextSibling);
    // 시험 모드 (2026-12-12 형): 모든 센 별·지구 쏘기를 열어 실험. 끔 → 스킬 낮게 → 스킬 높게. 다음 판부터
    const TESTS=['off','low','high'], tlabel={ off:'OFF', low:'SKILLS LOW', high:'SKILLS HIGH' };
    const tcur=()=>{ try{ const v=localStorage.getItem('pb-test'); return TESTS.includes(v) ? v : 'off'; }catch(e){ return 'off'; } };
    const tr=document.createElement('div'); tr.className='jpi-row';
    const tn=document.createElement('span'); tn.textContent='Test mode (next game)';
    const tb=document.createElement('button'); tb.className='jpi-toggle';
    const trender=()=>{ tb.textContent=tlabel[tcur()]; tb.classList.toggle('on', tcur()!=='off'); };
    tb.addEventListener('click', ()=>{ const v=TESTS[(TESTS.indexOf(tcur())+1)%TESTS.length]; try{ if(v==='off') localStorage.removeItem('pb-test'); else localStorage.setItem('pb-test', v); }catch(e){} trender(); if(onChange) onChange('test', v); });
    trender(); tr.append(tn, tb); list.appendChild(tr);
    // 언어: 영어 / 한국어. 바꾸면 화면을 다시 불러옴 (lang.js가 글자를 바꿈, 2026-12-08)
    const lr=document.createElement('div'); lr.className='jpi-row';
    const ln=document.createElement('span'); ln.textContent='Language';
    const lb=document.createElement('button'); lb.className='jpi-toggle on'; lb.textContent=window.LANG==='ko' ? '한국어' : 'English';
    lb.addEventListener('click', ()=>{
      try{ localStorage.setItem('pb-lang', window.LANG==='ko' ? 'en' : 'ko'); }catch(e){}
      if(onChange) onChange('lang');
      location.reload();
    });
    lr.append(ln, lb); list.insertBefore(lr, list.firstChild);
    if(help){
      const b=document.createElement('button'); b.className='jpi-extra'; b.textContent=help.title;
      b.addEventListener('click', ()=>openHelp(help.title, help.lines));
      list.appendChild(b);
    }
    for(const x of extras||[]){
      const b=document.createElement('button'); b.className='jpi-extra'; b.textContent=x.title;
      b.addEventListener('click', x.run);
      list.appendChild(b);
    }
    return modal('SETTINGS', list);
  }

  function openHelp(title, lines, onClose){
    const body=document.createElement('div'); body.className='jpi-help';
    for(const line of lines){ const p=document.createElement('p'); p.textContent=line; body.appendChild(p); }
    return modal(title, body, onClose);
  }

  // 모드별로 처음 한 번만 자동 안내. 이미 봤으면 onClose를 바로 실행
  function helpOnce(id, title, lines, onClose){
    const key='pb-help-'+id;
    let seen=false;
    try{ seen = localStorage.getItem(key)==='1'; }catch(e){}
    if(seen){ if(onClose) onClose(); return false; }
    try{ localStorage.setItem(key, '1'); }catch(e){}
    openHelp(title, lines, onClose);
    return true;
  }

  window.JPI = { on, set, volume, sinking, diffLabel, vibrate, canVibrate, isOpen, modal, openSettings, openHelp, helpOnce };
})();

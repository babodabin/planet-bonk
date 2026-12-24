// Planet Bonk — 별가루 · 키우기 · 나의 공간(MY SPACE)
// 게임(index.html)이 PBSpace.init(api)로 행성 그리기 함수 등을 넘겨줌
(function(){
  // ───────── 저장 ─────────
  const K = { dust:'pb-dust', lv:'pb-lv', skin:'pb-skin', ships:'pb-ships', oldGrow:'pb-grow' };
  function load(key, fallback){
    try{ const v=JSON.parse(localStorage.getItem(key)); return v===null || v===undefined ? fallback : v; }catch(e){ return fallback; }
  }
  function store(key, v){ try{ localStorage.setItem(key, JSON.stringify(v)); }catch(e){} }
  const asObj = v => v && typeof v==='object' && !Array.isArray(v) ? v : {};
  let dust = Math.max(0, Math.floor(Number(load(K.dust,0))||0));
  let lv = asObj(load(K.lv,{})), skin = asObj(load(K.skin,{})), ships = asObj(load(K.ships,{}));
  // 모아서 얻는 행성 모습: 행성마다 10가지, 얻은 것은 비트로 저장 (pb-looks: { p3: 0b0000000101 })
  let looks = asObj(load('pb-looks',{}));
  let dirty = false;
  function save(){ if(!dirty) return; dirty=false; store(K.dust, dust); store(K.ships, ships); }

  // v1.3에서 박치기로 키운 레벨을 그대로 옮겨 옴 (한 번만)
  (function migrate(){
    const g = load(K.oldGrow, null);
    if(!Array.isArray(g)) return;
    const steps=[10,30,80,200], ease=[1,1,0.8,0.7,0.6,0.5,0.4,0.3,0.2,0.1];
    g.forEach((n,t)=>{
      let l=1; for(let i=0;i<4;i++) if(n>=Math.ceil(steps[i]*ease[t])) l=i+2;
      if(l>(lv['p'+t]||1)) lv['p'+t]=l;
    });
    store(K.lv, lv);
    try{ localStorage.removeItem(K.oldGrow); }catch(e){}
  })();

  // ───────── 우주선과 특별한 것 (게임 중에 지나감) ─────────
  const SHIPS = {
    sputnik:{ name:'Sputnik 1', type:'First satellite · 1957', fact:'Sputnik 1 was the first satellite people ever put into orbit.' },
    apollo: { name:'Apollo 11', type:'Crewed Moon mission · 1969', fact:'Apollo 11 carried the first people to walk on the Moon.' },
    voyager:{ name:'Voyager 1', type:'Space probe · 1977', fact:'Voyager 1 is farther from Earth than anything else people have made.' },
    hubble: { name:'Hubble', type:'Space telescope · 1990', fact:'Hubble has photographed space from Earth orbit since 1990.' },
    iss:    { name:'Space Station', type:'International Space Station', fact:'People have lived on the International Space Station without a break since 2000.' },
    webb:   { name:'James Webb', type:'Space telescope · 2021', fact:'The James Webb telescope works about 1.5 million km away from Earth.' },
    rocket: { name:'Reusable Rocket', type:'Modern rocket', fact:'A reusable rocket can land its booster and fly it again.' },
    halley: { name:"Halley's Comet", type:'Comet', fact:"Halley's Comet comes back about every 76 years. Next time: 2061." },
    // 아주 희귀한 것: 우주선을 4종 이상 만난 뒤에만 지나가고, 하나 찾을 때마다 더 드물어짐
    mir:    { name:'Mir', type:'Old space station · 1986–2001', fact:'Mir circled Earth for 15 years. People lived on it, and in 2001 it came down into the Pacific Ocean.', rare:true },
    skylab: { name:'Skylab', type:'Old space station · 1973–1979', fact:'Skylab was the first American space station. It fell back to Earth in 1979.', rare:true },
    oumuamua:{ name:'Oumuamua', type:'Visitor from another star · 2017', fact:'Oumuamua was the first object ever seen passing through our solar system from another star.', rare:true }
  };
  const ALL_IDS = Object.keys(SHIPS), SHIP_IDS = ALL_IDS.filter(id=>!SHIPS[id].rare), RARE_IDS = ALL_IDS.filter(id=>SHIPS[id].rare), SHIP_MAX=3;
  // 게임에서 지나갈 것 고르기. 핼리 혜성은 다른 것의 1/3, 희귀한 것은 아주 드물게
  //  (한 판에 약 6~7번 지나감 → 하루 30분이면 첫 희귀한 것 약 4일, 둘째 약 8일, 셋째 약 15일)
  const RARE_P = 0.012, HALLEY_W = 0.35;
  function pickFlyer(r){
    const met=shipsMet(), rareMet=RARE_IDS.filter(id=>ships[id]).length;
    if(met>=4 && r()<RARE_P*Math.pow(0.5, rareMet)){ const left=RARE_IDS.filter(id=>!ships[id]), pool=left.length ? left : RARE_IDS; return pool[Math.floor(r()*pool.length)]; }
    let x=r()*(SHIP_IDS.length-1+HALLEY_W);
    for(const id of SHIP_IDS){ x-=id==='halley' ? HALLEY_W : 1; if(x<0) return id; }
    return SHIP_IDS[0];
  }

  // ───────── 위성: 행성을 키우면 하나씩 생김 (수성·금성은 실제로 위성이 없음) ─────────
  // 키울수록 알게 되는 진짜 사실: LV 2·4·6·8·10에 하나씩 (2026-12-08)
  const LV_FACTS = {"p0": ["The Moon is about 384,000 km away from Earth.", "The Moon has no air, so there is no wind, and footprints there can last for millions of years.", "The Moon's pull causes most of the ocean tides on Earth.", "Scientists think the Moon formed from pieces thrown out when a huge object hit the young Earth.", "From one sunrise to the next, a day on the Moon lasts about 29.5 Earth days."],
    "p1": ["Mercury moves around the Sun faster than any other planet: about 47 km every second.", "Days on Mercury reach about 430°C, and nights fall to about −180°C.", "Mercury has almost no air to hold its heat.", "Even so close to the Sun, there may be ice in craters at its poles that are always in shadow.", "From sunrise to sunrise, one day on Mercury lasts about 176 Earth days."],
    "p2": ["A day on Mars is a little longer than ours: about 24 hours and 40 minutes.", "Mars has the biggest canyon in the solar system, Valles Marineris.", "Mars is tilted like Earth, so it has seasons too.", "Gravity on Mars is only about 38% of Earth's.", "Robots have been driving on Mars since 1997."],
    "p3": ["Venus is the brightest planet in our night sky.", "The air on Venus is so heavy that standing there would feel like being 900 m deep in the ocean.", "The ground on Venus is about 465°C: hot enough to melt lead.", "Venus has no moons.", "The clouds of Venus are made of sulfuric acid."],
    "p4": ["Earth is the densest planet in the solar system.", "Earth's magnetic field protects us from harmful particles from the Sun.", "Earth is about 4.5 billion years old.", "The highest point on Earth, Mount Everest, is about 8,849 m tall.", "Earth travels around the Sun at about 30 km every second."],
    "p5": ["Neptune was found in 1846 by using math, before anyone saw it.", "Neptune is blue because of methane gas in its air.", "Only one spacecraft has visited Neptune: Voyager 2, in 1989.", "Neptune has faint, dark rings.", "Neptune gives off more heat than it gets from the Sun."],
    "p6": ["Because Uranus is tipped over, each pole gets about 42 years of sunlight, then 42 years of darkness.", "The air of Uranus can get as cold as about −224°C, the coldest of any planet.", "Uranus is blue-green because of methane gas.", "Only Voyager 2 has visited Uranus, in 1986.", "One trip around the Sun takes Uranus about 84 Earth years."],
    "p7": ["Saturn's rings are very wide, but in many places only about 10 m thick.", "Winds on Saturn can blow at about 1,800 km/h.", "At Saturn's north pole there is a giant six-sided storm.", "A day on Saturn lasts only about 10.5 hours.", "The Cassini spacecraft studied Saturn for 13 years, until 2017."],
    "p8": ["Jupiter has more than 90 known moons.", "Jupiter has faint rings that are hard to see.", "Jupiter's magnetic field is the strongest of all the planets.", "More than 1,300 Earths could fit inside Jupiter.", "Jupiter is made mostly of hydrogen and helium, like the Sun."],
    "p9": ["The Sun is about 4.6 billion years old.", "The surface of the Sun is about 5,500°C.", "About 1.3 million Earths could fit inside the Sun.", "The Sun spins too: about once every 27 days.", "In about 5 billion years, the Sun will swell into a red giant."]};
  const FACT_LV = [2,4,6,8,10];
  // 우주 퀴즈 (2026-12-10): 내가 찾은 행성의 사실에서 행성 이름을 가리고 "어느 행성일까?" 3개 중에서 고르기
  //  문제는 찾은 행성의 첫 사실 + 키워서 알게 된 사실에서 나옴. 날짜·순서로 정해져서 창을 다시 열어도 같은 문제
  const QUIZ_EN=['Moon','Mercury','Mars','Venus','Earth','Neptune','Uranus','Saturn','Jupiter','Sun'];
  const QUIZ_KO=[/달(?=[은는이가의에을를도과와로\s,.])/g,/수성/g,/화성/g,/금성/g,/지구/g,/해왕성/g,/천왕성/g,/토성/g,/목성/g,/태양(?!계)/g];
  const QUIZ_JOSA=[[/____(?:은|는)(?=[\s,.]|$)/g,'은/는'],[/____(?:이|가)(?=[\s,.]|$)/g,'이/가'],[/____(?:을|를)(?=[\s,.]|$)/g,'을/를'],[/____(?:과|와)(?=[\s,.]|$)/g,'과/와'],[/____(?:으로|로)(?=[\s,.]|$)/g,'으로/로']];
  function quizQ(day, n){
    const seedOf=k=>{ let h=2166136261; for(let i=0;i<k.length;i++){ h^=k.charCodeAt(i); h=Math.imul(h,16777619); } return (h>>>0)%999999937+1; };
    const rnd=api.seeded(seedOf('quiz-'+day+'-'+n)), mix=api.seeded(seedOf('quiz-'+day));
    const own=[]; for(let t=0;t<10;t++) if(api.isOwned(t)) own.push(t);
    if(!own.length) own.push(0);
    const pool=[];
    own.forEach(t=>{ const id='p'+t; (LV_FACTS[id]||[]).forEach((f,i)=>{ if(i===0 || levelOf(id)>=FACT_LV[i]) pool.push([t,f]); }); });
    for(let i=pool.length-1;i>0;i--){ const j=Math.floor(mix()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }   // 하루 동안 같은 문제가 또 나오지 않게
    const [t,f]=pool[n%pool.length];
    let text=(typeof window.T==='function' ? window.T(f) : f);
    text=text.replace(new RegExp('\\b(?:[Tt]he )?'+QUIZ_EN[t]+'\\b','g'),'____').replace(QUIZ_KO[t],'____');
    // 이름 뒤 글자(은·는, 이·가 …)로 답이 보이지 않게 둘 다 적음 (형 2026-12-22: 은/는)
    for(const [re,both] of QUIZ_JOSA) text=text.replace(re, '____'+both);
    const others=own.filter(x=>x!==t); for(let x=0;x<10;x++) if(others.length<2 && x!==t && !others.includes(x)) others.push(x);
    const pick=[]; while(pick.length<2){ const x=others.splice(Math.floor(rnd()*others.length),1)[0]; pick.push(x); }
    const choices=[t, ...pick]; for(let i=choices.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [choices[i],choices[j]]=[choices[j],choices[i]]; }
    return { text, answer:t, choices:choices.map(x=>({ tier:x, name:api.PLANETS[x].name.toUpperCase() })) };
  }
  const MOONS = {
    p2:[['Phobos','#9a8678','Phobos is slowly moving closer to Mars.'],['Deimos','#b5a596','Deimos is the smaller of the two moons of Mars.']],
    p5:[['Triton','#d9c9c4','Triton orbits Neptune backwards.']],
    p6:[['Titania','#b9b2ad','Titania is the largest moon of Uranus.'],['Miranda','#cfd3d6','Miranda has some of the tallest cliffs known.']],
    p7:[['Titan','#e0b25a','Titan has a thick atmosphere.'],['Rhea','#c9c9c9',"Rhea is Saturn's second-largest moon."],['Enceladus','#f2f7fa','Enceladus sprays water ice into space.']],
    p8:[['Io','#e6d36a','Io is the most volcanic world we know.'],['Europa','#d8cdbd','Europa probably hides an ocean under its ice.'],['Ganymede','#a99c8c','Ganymede is the largest moon in the solar system.'],['Callisto','#7d7468','Callisto is covered in craters.']]
  };

  // ───────── 먼 천체(왜소행성) · 다른 우주의 행성. tier는 빌려 쓰는 표면, tint는 색 ─────────
  // 망원경 LV을 올릴 때마다 이 순서대로 하나씩 찾음 (가까운 것부터)
  const FAR = [
    { id:'ceres', name:'Ceres', tier:1, tint:[0.9,0.92,0.95], at:[0.045,0.5], type:'Dwarf planet', size:'About 0.07× as wide as Earth', facts:['Ceres is the biggest object in the asteroid belt between Mars and Jupiter.','It was the first one found, in 1801.'] },
    { id:'pluto', name:'Pluto', tier:0, tint:[1.12,0.98,0.82], at:[0.09,0.07], type:'Dwarf planet', size:'About 0.19× as wide as Earth', facts:['Pluto has a heart-shaped plain of ice.','One trip around the Sun takes Pluto about 248 Earth years.'] },
    { id:'haumea', name:'Haumea', tier:0, tint:[0.95,1,1.1], at:[0.08,0.95], type:'Dwarf planet', size:'About 0.13× as wide as Earth', facts:['Haumea spins so fast that it is shaped like an egg.'] },
    { id:'makemake', name:'Makemake', tier:1, tint:[1.25,0.95,0.8], at:[0.93,0.94], type:'Dwarf planet', size:'About 0.11× as wide as Earth', facts:['Makemake is one of the brightest objects beyond Neptune.'] },
    { id:'eris', name:'Eris', tier:0, tint:[1.05,1.08,1.15], at:[0.92,0.06], type:'Dwarf planet', size:'About 0.18× as wide as Earth', facts:['Finding Eris in 2005 led to the new group called dwarf planets.'] }
  ];
  const EXO = [
    ['b',1,[1.2,0.8,0.65],'1.1','1.5'],['c',3,[1,0.8,0.7],'1.1','2.4'],['d',2,[0.8,0.85,1.1],'0.8','4'],
    ['e',4,[0.85,1,0.9],'0.9','6'],['f',5,[0.8,1.15,1.1],'1.0','9'],['g',6,[0.75,0.85,1],'1.1','12'],['h',0,[0.85,0.95,1.2],'0.8','19']
  ].map(([c,tier,tint,w,days],i)=>({ id:'t1'+c, name:'TRAPPIST-1 '+c, tier, tint, type:'Exoplanet · '+(i+1)+(['st','nd','rd'][i]||'th')+' from its star',
    size:'About '+w+'× as wide as Earth', facts:['A year here lasts about '+days+' Earth days.','Its real colors are unknown. This look is imaginary.'] }));

  // 아주 희귀한 별 두 개: 어느 탐험에서나 아주 가끔 찾음 (먼 탐험일수록 잘 찾음). OTHER STARS 페이지 구석에 보임 (2026-12-08)
  const STARS = [
    { id:'crab', name:'Crab Nebula', type:'What is left of an exploded star', at:[0.13,0.1],
      facts:['People saw this star explode in the year 1054. For weeks it was bright enough to see in the daytime.','In its middle, a tiny dead star spins about 30 times every second.'] },
    { id:'acen', name:'Alpha Centauri A & B', type:'Twin stars · about 4.4 light-years away', at:[0.87,0.9],
      facts:['Two suns that circle each other once every 80 years.','They are the closest stars to our Sun that you can see without a telescope.'] }
  ];
  // 탐험에서 돌아올 때 찾을 확률: 1% + 먼 정도(최대 9%), 하나 찾을 때마다 절반
  function findStar(min){
    const left=STARS.filter(x=>!lv[x.id]);
    if(!left.length) return '';
    const p=(0.01+0.09*Math.min(1, (min||0)/720))*Math.pow(0.5, STARS.length-left.length);
    if(Math.random()>=p) return '';
    const x=left[Math.floor(Math.random()*left.length)];
    lv[x.id]=1; store(K.lv, lv); return x.name;
  }
  function drawStar(c, id, x, y, r, s){
    c.save();
    if(id==='crab'){
      // 초신성 잔해: 주황·파랑 구름 + 가운데에서 깜빡이는 작은 별
      const cols=['255,140,70','120,160,255','255,200,120','200,90,140'];
      for(let i=0;i<8;i++){
        const a=i*0.8+0.3, q=r*(0.2+0.35*((i*37)%10)/10), px=x+Math.cos(a)*q, py=y+Math.sin(a)*q*0.75, rr=r*(0.45+0.08*(i%3));
        const g=c.createRadialGradient(px,py,0,px,py,rr); g.addColorStop(0,'rgba('+cols[i%4]+',0.42)'); g.addColorStop(1,'rgba('+cols[i%4]+',0)');
        c.fillStyle=g; c.beginPath(); c.arc(px,py,rr,0,Math.PI*2); c.fill();
      }
      c.globalAlpha=0.55+0.45*Math.abs(Math.sin(s*6)); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,Math.max(1.2,r*0.09),0,Math.PI*2); c.fill();
    }else{
      // 쌍둥이 별: 노란 별과 주황 별이 서로 돌아감
      const a=s*0.5, d=r*0.42;
      [[Math.cos(a),Math.sin(a),'255,236,170',0.42],[-Math.cos(a),-Math.sin(a),'255,180,110',0.34]].forEach(([dx,dy,col,k])=>{
        const px=x+dx*d, py=y+dy*d*0.6, rr=r*k;
        const g=c.createRadialGradient(px,py,rr*0.3,px,py,rr*2.2); g.addColorStop(0,'rgba('+col+',0.5)'); g.addColorStop(1,'rgba('+col+',0)');
        c.fillStyle=g; c.beginPath(); c.arc(px,py,rr*2.2,0,Math.PI*2); c.fill();
        c.fillStyle='rgb('+col+')'; c.beginPath(); c.arc(px,py,rr,0,Math.PI*2); c.fill();
      });
    }
    c.restore();
  }
  function openStar(id){
    const st=STARS.find(x=>x.id===id), wrap=el('div','pb-card'), cv=document.createElement('canvas'), d=Math.min(window.devicePixelRatio||1,2);
    cv.style.width=cv.style.height='120px'; cv.width=cv.height=120*d;
    let on=true; const paint=now=>{ if(!on) return; const c=cv.getContext('2d'); c.setTransform(d,0,0,d,0,0); c.clearRect(0,0,120,120); drawStar(c, id, 60, 60, 46, now/1000); requestAnimationFrame(paint); };
    requestAnimationFrame(paint);
    const facts=el('div','pb-facts'); for(const f of st.facts) facts.appendChild(el('p','',f));
    const note=el('div','pb-fact','VERY RARE! Found on a ship trip.'); note.style.color='#ffd98a';
    wrap.append(cv, el('div','pb-name',st.name.toUpperCase()), el('div','pb-type',st.type), facts, note);
    if(POWER[id]){ const p=el('div','pb-fact',POWER[id]); p.style.color='#7ab8ff'; wrap.appendChild(p); }
    JPI.modal('MY SPACE', wrap, ()=>{ on=false; });
  }

  // ───────── 오리온 성운 (2026-12-08): TRAPPIST-1 7개를 다 찾으면 열림. 하나 찾을 때마다 성운이 밝아지고, 6개면 완성 ─────────
  //  망원경(왜소행성 5개 다음 LV)으로 밝은 별·말머리 성운, 우주선 탐험 ORION(LV 10)으로 성운 안쪽을 찾음
  const ORION = [
    { id:'betel', name:'Betelgeuse', how:'scope', at:[0.3,0.17], type:'Red supergiant star · about 550 light-years away',
      facts:['Betelgeuse is so big that, in place of our Sun, it would reach past the orbit of Mars.','One day it will explode as a supernova.'] },
    { id:'rigel', name:'Rigel', how:'scope', at:[0.72,0.84], type:'Blue supergiant star · about 860 light-years away',
      facts:['Rigel shines tens of thousands of times brighter than our Sun.','It is usually the brightest star in Orion.'] },
    { id:'belt', name:"Orion's Belt", how:'scope', at:[0.5,0.46], type:'Three stars in a row',
      facts:['Its three stars are called Alnitak, Alnilam and Mintaka.','They are easy to find in the winter night sky.'] },
    { id:'horse', name:'Horsehead Nebula', how:'scope', at:[0.22,0.58], type:'Dark cloud of dust · about 1,400 light-years away',
      facts:['It is a thick cloud of dust shaped like a horse head.','Glowing gas behind it makes its dark shape stand out.'] },
    { id:'trap', name:'Trapezium', how:'trip', at:[0.52,0.68], type:'Four young stars in the middle of the nebula',
      facts:['These young, hot stars light up the whole Orion Nebula.','They are only about 300,000 years old: babies, for stars.'] },
    { id:'disk', name:'Baby solar systems', how:'trip', at:[0.7,0.6], type:'Disks of dust around new stars',
      facts:['Many new stars in Orion have flat disks of gas and dust around them.','Planets may form in them, like Earth once did around our Sun.'] }
  ];
  // ───────── 오리온자리 (2026-12-10): 오리온 성운이 열리면 생기는 페이지. 찾은 별은 빛나고, 양쪽 별을 다 찾으면 선으로 이어짐 ─────────
  //  베텔게우스·리겔·오리온 벨트는 오리온 성운에서 찾은 것 그대로. 벨라트릭스·메이사·사이프는 망원경을 더 올려서 찾음 (형 선택)
  const ORI_STARS = [
    { id:'bella', name:'Bellatrix', how:'scope', type:'Blue giant star · about 250 light-years away',
      facts:['Bellatrix marks one shoulder of Orion, the hunter.','Its name means "female warrior".'] },
    { id:'meissa', name:'Meissa', how:'scope', type:'Hot blue star · about 1,100 light-years away',
      facts:['Meissa marks the head of Orion.','A huge ring of glowing gas surrounds it.'] },
    { id:'saiph', name:'Saiph', how:'scope', type:'Blue supergiant star · about 650 light-years away',
      facts:['Saiph marks one knee of Orion.','It is about as bright as Rigel, but much of its light is ultraviolet, which our eyes cannot see.'] }
  ];
  // 별자리 그림: 자리(가로·세로 비율)와 색. 벨트는 별 셋이 한 묶음
  const CONST_PTS = { meissa:[[0.5,0.13]], betel:[[0.3,0.26]], bella:[[0.7,0.29]], belt:[[0.42,0.54],[0.5,0.515],[0.58,0.49]], saiph:[[0.34,0.84]], rigel:[[0.7,0.8]] };
  const CONST_COL = { meissa:'200,215,255', betel:'255,140,90', bella:'170,200,255', belt:'190,210,255', saiph:'170,195,255', rigel:'150,185,255' };
  const CONST_LINES = [['meissa',0,'betel',0],['meissa',0,'bella',0],['betel',0,'bella',0],['betel',0,'belt',0],['bella',0,'belt',2],['belt',0,'belt',1],['belt',1,'belt',2],['belt',0,'saiph',0],['belt',2,'rigel',0]];
  const constFound=()=>Object.keys(CONST_PTS).filter(found).length;
  function drawConst(c, s, hits){
    const v=view, P=(a)=>({ x:v.vw*(0.12+0.76*a[0]), y:v.top+(v.bottom-v.top)*a[1] });
    const done=constFound()===6;
    // 칼 자리: 오리온 성운 (찾은 만큼 밝게)
    const sw=P([0.5,0.66]), g=c.createRadialGradient(sw.x,sw.y,0,sw.x,sw.y,26*v.k), al=0.15+0.5*orionFound()/ORION.length;
    g.addColorStop(0,'rgba(220,120,170,'+al.toFixed(2)+')'); g.addColorStop(1,'rgba(220,120,170,0)'); c.fillStyle=g; c.beginPath(); c.arc(sw.x,sw.y,26*v.k,0,Math.PI*2); c.fill();
    c.strokeStyle=done ? 'rgba(255,217,138,'+(0.55+0.25*Math.sin(s*2)).toFixed(2)+')' : 'rgba(160,190,255,0.45)'; c.lineWidth=1.3*v.k;
    for(const [a,i,b,j] of CONST_LINES){
      if(!found(a) || !found(b)) continue;
      const p=P(CONST_PTS[a][i]), q=P(CONST_PTS[b][j]); c.beginPath(); c.moveTo(p.x,p.y); c.lineTo(q.x,q.y); c.stroke();
    }
    for(const id in CONST_PTS){
      const ok=found(id);
      CONST_PTS[id].forEach((a,i)=>{
        const p=P(a);
        if(ok){
          const r=(id==='betel'||id==='rigel' ? 4.2 : 3)*v.k, tw=1+0.12*Math.sin(s*3+p.x);
          const gg=c.createRadialGradient(p.x,p.y,0,p.x,p.y,r*4.5*tw); gg.addColorStop(0,'rgba('+CONST_COL[id]+',0.75)'); gg.addColorStop(1,'rgba('+CONST_COL[id]+',0)');
          c.fillStyle=gg; c.beginPath(); c.arc(p.x,p.y,r*4.5*tw,0,Math.PI*2); c.fill();
          c.fillStyle='rgb('+CONST_COL[id]+')'; c.beginPath(); c.arc(p.x,p.y,r,0,Math.PI*2); c.fill();
        }else if(i===0 || id!=='belt') unknown(c, p.x, p.y, 7);
        if(i===0 || ok) hits.push({ kind:'const', id, x:p.x, y:p.y, r:14*v.k });
      });
    }
    c.fillStyle=done ? '#ffd98a' : '#9aa8b0'; c.font=Math.round(13*v.k)+'px "Special Elite", monospace'; c.textAlign='center'; c.textBaseline='middle';
    c.fillText(done ? 'ORION IS COMPLETE!' : constFound()+' / 6 STARS FOUND', v.vw/2, v.bottom-26*v.k);
  }
  function openConstStar(id){
    const o=ORI_STARS.find(x=>x.id===id), wrap=el('div','pb-card'), cv=document.createElement('canvas'), d=Math.min(window.devicePixelRatio||1,2);
    cv.style.width=cv.style.height='120px'; cv.width=cv.height=120*d;
    let on=true; const paint=now=>{ if(!on) return; const c=cv.getContext('2d'); c.setTransform(d,0,0,d,0,0); c.clearRect(0,0,120,120);
      const col=CONST_COL[id], tw=1+0.1*Math.sin(now/300), g=c.createRadialGradient(60,60,0,60,60,44*tw); g.addColorStop(0,'rgba('+col+',0.9)'); g.addColorStop(0.3,'rgba('+col+',0.35)'); g.addColorStop(1,'rgba('+col+',0)');
      c.fillStyle=g; c.beginPath(); c.arc(60,60,44*tw,0,Math.PI*2); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(60,60,8,0,Math.PI*2); c.fill(); requestAnimationFrame(paint); };
    requestAnimationFrame(paint);
    const facts=el('div','pb-facts'); for(const f of o.facts) facts.appendChild(el('p','',f));
    wrap.append(cv, el('div','pb-name',o.name.toUpperCase()), el('div','pb-type',o.type), facts, el('div','pb-size', constFound()+' / 6 STARS OF ORION'));
    JPI.modal('MY SPACE', wrap, ()=>{ on=false; });
  }
  // ───────── 생일 별자리 (황도 12궁, 2026-12-11 형: "친숙한 걸로") — 그 별자리 생일 기간에만 게임에 파란 별자리 반짝이가 나오고,
  //  맞히면 별 하나 (하루에 하나까지). 다 모으면 그 별자리 모습의 센 아이템이 열림. 하나씩 업데이트로 추가
  //  (생일 기간에는 태양 쪽에 있어 밤에 안 보임 → 카드에 "밤에 잘 보이는 때"를 같이 적음. 처음엔 1월로 했다가 생일 날짜로 옮김)
  const SEASON = [
    { id:'taurus', from:[4,20], to:[5,20], name:'Taurus', power:'taurus',
      about:'Taurus, the bull: the star sign for birthdays from April 20 to May 20. In those days, hit the blue star sparkle in games to find its stars: one a day. Then it sits behind the Sun, so look for it on winter evenings (January).',
      stars:[
        { id:'tau_pleia', name:'Pleiades', at:[0.88,0.34], big:2, col:'190,210,255', type:'Star cluster on the shoulder · about 440 light-years away', facts:['The Seven Sisters: a group of young blue stars. Most people can see 6 or 7 of them.'] },
        { id:'tau_ald', name:'Aldebaran', at:[0.38,0.5], big:1.4, col:'255,150,90', type:'Orange giant star · about 65 light-years away', facts:['The bright orange eye of the bull. It is about 44 times wider than our Sun.'] },
        { id:'tau_ain', name:'Ain', at:[0.52,0.39], col:'255,215,160', type:'Giant star · about 150 light-years away', facts:['Its name means "eye". A giant planet circles it.'] },
        { id:'tau_gam', name:'Prima Hyadum', at:[0.6,0.6], col:'255,220,170', type:'Tip of the V · about 150 light-years away', facts:['The V-shaped face is the Hyades, the closest star cluster to us.'] },
        { id:'tau_eln', name:'Elnath', at:[0.36,0.12], col:'180,205,255', type:'Tip of one horn · about 130 light-years away', facts:['Its name means "the butting one", like a bull pushing with its horns.'] },
        { id:'tau_zet', name:'Tianguan', at:[0.13,0.3], col:'190,210,255', type:'Tip of the other horn · about 440 light-years away', facts:['The Crab Nebula is right next to it in the sky.'] }
      ],
      lines:[['tau_gam','tau_ald'],['tau_gam','tau_ain'],['tau_ald','tau_zet'],['tau_ain','tau_eln'],['tau_gam','tau_pleia']] },
    // 염소자리 (v1.50). 거리·이름 뜻은 2026-12-22에 위키백과로 확인
    { id:'capri', from:[12,22], to:[1,19], name:'Capricorn', power:'capri',
      about:'Capricorn, the sea goat: the star sign for birthdays from December 22 to January 19. In those days, hit the blue star sparkle in games to find its stars: one a day. Then it sits behind the Sun, so look for it on September evenings.',
      stars:[
        { id:'cap_den', name:'Deneb Algedi', at:[0.07,0.27], big:1.4, col:'235,240,255', type:'Brightest star of Capricorn · about 39 light-years away', facts:['Its name means "tail of the goat".','It is two stars that take turns passing in front of each other.'] },
        { id:'cap_alg', name:'Algedi', at:[0.9,0.13], big:1.2, col:'255,225,150', type:'Tip of the horn · about 100 light-years away', facts:['Look closely and you see two stars side by side. They only look close: the other one is about 7 times farther away.'] },
        { id:'cap_dab', name:'Dabih', at:[0.84,0.29], big:1.2, col:'255,205,140', type:'Head of the goat · about 390 light-years away', facts:['It looks like one star, but it is really a family of at least five.'] },
        { id:'cap_nas', name:'Nashira', at:[0.21,0.37], col:'240,240,230', type:'Near the tail · about 135 light-years away', facts:['Its old Arabic name is about good luck.'] },
        { id:'cap_zet', name:'Zeta Capricorni', at:[0.3,0.6], col:'255,220,150', type:'Belly of the goat · about 390 light-years away', facts:['A tiny white dwarf, the core of a dead star, travels with it.'] },
        { id:'cap_ome', name:'Omega Capricorni', at:[0.6,0.8], col:'255,180,120', type:'Lowest corner · about 550 light-years away', facts:['This orange giant is faint. You need a very dark sky to see it.'] }
      ],
      lines:[['cap_alg','cap_dab'],['cap_dab','cap_ome'],['cap_ome','cap_zet'],['cap_zet','cap_den'],['cap_den','cap_nas'],['cap_nas','cap_alg']] }
  ];
  const seasonDone=C=>C.stars.every(st=>!!lv[st.id]);
  // 지금 하는 판이 시험 판인지는 게임이 알려 줌 (설정만 바꿔서는 하던 진짜 판에 센 별이 생기지 않게, 2026-12-22)
  let testNow=''; const testLv=()=>testNow==='high' ? 2 : testNow==='low' ? 1 : 0;
  // 오늘이 그 별자리 생일 기간인지 (염소자리처럼 해를 넘는 기간도 됨)
  function inSeason(C, d){ d=d||new Date(); const v=(d.getMonth()+1)*100+d.getDate(), a=C.from[0]*100+C.from[1], b=C.to[0]*100+C.to[1]; return a<=b ? v>=a && v<=b : v>=a || v<=b; }
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const seasonWhen=C=>MONTHS[C.from[0]-1]+' '+C.from[1]+' to '+MONTHS[C.to[0]-1]+' '+C.to[1];
  const seasonFound=C=>C.stars.filter(st=>!!lv[st.id]).length;
  function dayKeyNow(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  // 오늘 게임에 파란 별자리 반짝이가 나올지: 이달 별자리가 있고, 아직 다 못 모았고, 오늘 별을 아직 안 찾았을 때
  function constToday(){
    const C=SEASON.find(c=>inSeason(c));
    if(!C || seasonDone(C) || load('pb-cday','')===dayKeyNow()) return null;
    return { id:C.id, name:C.name.toUpperCase() };
  }
  function addConstStar(){
    const C=SEASON.find(c=>inSeason(c)); if(!C) return null;
    const st=C.stars.find(x=>!lv[x.id]); if(!st) return null;
    lv[st.id]=1; store(K.lv, lv); store('pb-cday', dayKeyNow());
    return { cname:C.name.toUpperCase(), star:st.name.toUpperCase(), n:seasonFound(C), total:C.stars.length, done:seasonDone(C) };
  }
  function drawSeason(c, s, hits, C){
    const v=view, P=a=>({ x:v.vw*(0.1+0.8*a[0]), y:v.top+(v.bottom-v.top)*(0.08+0.8*a[1]) }), done=seasonDone(C);
    c.strokeStyle=done ? 'rgba(255,217,138,'+(0.55+0.25*Math.sin(s*2)).toFixed(2)+')' : 'rgba(160,190,255,0.45)'; c.lineWidth=1.3*v.k;
    for(const [a,b] of C.lines){ if(!lv[a] || !lv[b]) continue; const st1=C.stars.find(x=>x.id===a), st2=C.stars.find(x=>x.id===b), p=P(st1.at), q=P(st2.at); c.beginPath(); c.moveTo(p.x,p.y); c.lineTo(q.x,q.y); c.stroke(); }
    for(const st of C.stars){
      const p=P(st.at);
      if(lv[st.id]){
        const r=3*(st.big||1)*v.k, tw=1+0.12*Math.sin(s*3+p.x);
        if(st.id==='tau_pleia'){ [[0,0],[-5,-3],[5,-2],[-2,4],[4,5],[-6,3],[1,-6]].forEach(([dx,dy])=>{ c.fillStyle='rgba('+st.col+',0.9)'; c.beginPath(); c.arc(p.x+dx*v.k,p.y+dy*v.k,1.4*v.k,0,Math.PI*2); c.fill(); }); }
        const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,r*4.5*tw); g.addColorStop(0,'rgba('+st.col+',0.7)'); g.addColorStop(1,'rgba('+st.col+',0)'); c.fillStyle=g; c.beginPath(); c.arc(p.x,p.y,r*4.5*tw,0,Math.PI*2); c.fill();
        if(st.id!=='tau_pleia'){ c.fillStyle='rgb('+st.col+')'; c.beginPath(); c.arc(p.x,p.y,r,0,Math.PI*2); c.fill(); }
      }else unknown(c, p.x, p.y, 7);
      hits.push({ kind:'season', id:st.id, cid:C.id, x:p.x, y:p.y, r:14*v.k });
    }
    c.fillStyle=done ? '#ffd98a' : '#9aa8b0'; c.font=Math.round(13*v.k)+'px "Special Elite", monospace'; c.textAlign='center'; c.textBaseline='middle';
    c.fillText(done ? C.name.toUpperCase()+' IS COMPLETE!' : seasonFound(C)+' / '+C.stars.length+' STARS FOUND', v.vw/2, v.bottom-26*v.k);
  }
  function openSeasonStar(cid, id){
    const C=SEASON.find(x=>x.id===cid), st=C.stars.find(x=>x.id===id), wrap=el('div','pb-card');
    if(!lv[id]){
      const cv=document.createElement('canvas'); cv.style.width=cv.style.height='90px'; api.lockedIcon(cv, 90);
      wrap.append(cv, el('div','pb-fact','A star of '+C.name+'. From '+seasonWhen(C)+', hit the blue star sparkle in a game to find it (one a day).'));
      JPI.modal('???', wrap); return;
    }
    const cv=document.createElement('canvas'), d=Math.min(window.devicePixelRatio||1,2); cv.style.width=cv.style.height='120px'; cv.width=cv.height=120*d;
    let on=true; const paint=now=>{ if(!on) return; const c=cv.getContext('2d'); c.setTransform(d,0,0,d,0,0); c.clearRect(0,0,120,120);
      const tw=1+0.1*Math.sin(now/300), g=c.createRadialGradient(60,60,0,60,60,44*tw); g.addColorStop(0,'rgba('+st.col+',0.9)'); g.addColorStop(0.3,'rgba('+st.col+',0.35)'); g.addColorStop(1,'rgba('+st.col+',0)');
      c.fillStyle=g; c.beginPath(); c.arc(60,60,44*tw,0,Math.PI*2); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(60,60,8,0,Math.PI*2); c.fill(); requestAnimationFrame(paint); };
    requestAnimationFrame(paint);
    const facts=el('div','pb-facts'); for(const f of st.facts) facts.appendChild(el('p','',f));
    wrap.append(cv, el('div','pb-name',st.name.toUpperCase()), el('div','pb-type',st.type), facts, el('div','pb-size', seasonFound(C)+' / '+C.stars.length+' STARS OF '+C.name.toUpperCase()));
    if(seasonDone(C) && POWER[C.power]){ const p=el('div','pb-fact',POWER[C.power]); p.style.color='#7ab8ff'; wrap.appendChild(p); }
    JPI.modal('MY SPACE', wrap, ()=>{ on=false; });
  }
  // 모은 별을 게임에서 쏘면 (판마다 1번, 판 오른쪽 아래 별 버튼) — 2026-12-10
  const POWER={ crab:'Power shot in games: explodes and shrinks every planet near it. Once a game.',
    acen:'Power shot in games: splits into two stars that each shrink a planet. Once a game.',
    betel:'Power shot in games: a big explosion that shrinks every planet in a wide circle. Once a game.',
    rigel:'Power shot in games: flies through planets and shrinks up to 4 of them. Once a game.',
    belt:'Power shot in games: three stars fly side by side, each shrinking a planet. Once a game.',
    trap:'Power shot in games: shrinks the 4 planets closest to where it hits. Once a game.',
    taurus:'Power shot in games: BULL CHARGE. The bull of stars charges, shrinks the first planet it hits and sends it flying into others. Once a game.',
    capri:'Power shot in games: GOAT CLIMB. The sea goat leaps up from planet to planet and shrinks the 3 biggest planets, one after another. Once a game.' };
  const orionFound=()=>ORION.filter(o=>found(o.id)).length;
  // 탐험 ORION에서 돌아오면 성운 안쪽 것을 하나 찾음 (순서대로)
  function discoverOrion(){ const o=ORION.find(x=>x.how==='trip' && !found(x.id)); if(!o) return ''; lv[o.id]=1; store(K.lv, lv); return o.name; }
  function drawOrionThing(c, id, x, y, k, s){
    const glow=(px,py,r,col)=>{ const g=c.createRadialGradient(px,py,0,px,py,r); g.addColorStop(0,'rgba('+col+',0.9)'); g.addColorStop(0.35,'rgba('+col+',0.35)'); g.addColorStop(1,'rgba('+col+',0)'); c.fillStyle=g; c.beginPath(); c.arc(px,py,r,0,Math.PI*2); c.fill(); };
    if(id==='betel'){ glow(x,y,20*k,'255,120,70'); c.fillStyle='#ffb08a'; c.beginPath(); c.arc(x,y,5*k,0,Math.PI*2); c.fill(); }
    else if(id==='rigel'){ glow(x,y,18*k,'140,180,255'); c.fillStyle='#e6f0ff'; c.beginPath(); c.arc(x,y,4*k,0,Math.PI*2); c.fill(); }
    else if(id==='belt'){ for(let i=-1;i<=1;i++){ const px=x+i*14*k, py=y-i*5*k; glow(px,py,10*k,'170,200,255'); c.fillStyle='#fff'; c.beginPath(); c.arc(px,py,2.4*k,0,Math.PI*2); c.fill(); } }
    else if(id==='horse'){ glow(x,y,22*k,'230,90,110'); c.fillStyle='#08060a'; c.beginPath(); c.ellipse(x,y+3*k,7*k,10*k,0.3,0,Math.PI*2); c.ellipse(x+5*k,y-7*k,6*k,4*k,-0.6,0,Math.PI*2); c.fill(); }
    else if(id==='trap'){ glow(x,y,16*k,'200,230,255'); [[-3,-3],[3,-2],[-2,3],[4,3]].forEach(([dx,dy])=>{ c.fillStyle='#fff'; c.beginPath(); c.arc(x+dx*k,y+dy*k,1.6*k,0,Math.PI*2); c.fill(); }); }
    else if(id==='disk'){ c.save(); c.translate(x,y); c.rotate(0.4+s*0.2); c.strokeStyle='rgba(255,190,130,0.8)'; c.lineWidth=1.5*k; c.beginPath(); c.ellipse(0,0,10*k,3.5*k,0,0,Math.PI*2); c.stroke(); c.restore(); c.fillStyle='#ffe9c0'; c.beginPath(); c.arc(x,y,2.2*k,0,Math.PI*2); c.fill(); }
  }
  function openOrion(id){
    const o=ORION.find(x=>x.id===id), wrap=el('div','pb-card'), cv=document.createElement('canvas'), d=Math.min(window.devicePixelRatio||1,2);
    cv.style.width=cv.style.height='120px'; cv.width=cv.height=120*d;
    let on=true; const paint=now=>{ if(!on) return; const c=cv.getContext('2d'); c.setTransform(d,0,0,d,0,0); c.clearRect(0,0,120,120); drawOrionThing(c, id, 60, 60, 2.4, now/1000); requestAnimationFrame(paint); };
    requestAnimationFrame(paint);
    const facts=el('div','pb-facts'); for(const f of o.facts) facts.appendChild(el('p','',f));
    wrap.append(cv, el('div','pb-name',o.name.toUpperCase()), el('div','pb-type',o.type), facts, el('div','pb-size', orionFound()+' / '+ORION.length+' FOUND IN ORION'));
    if(POWER[id]){ const p=el('div','pb-fact',POWER[id]); p.style.color='#7ab8ff'; wrap.appendChild(p); }
    JPI.modal('MY SPACE', wrap, ()=>{ on=false; });
  }

  // ───────── 내 하늘 (MY SKY, 2026-12-08): 별가루로 LV을 올리면 게임 배경과 꾸미기가 하나씩 열림. 기본은 지금 우주 그대로 ─────────
  const SKY_KEY='pb-sky';
  const SKY_BG=[['DEEP SPACE',1],['PURPLE NEBULA',2],['MILKY WAY',4],['RED SUN',6],['ORION NEBULA',8],['GALAXY CORE',10]];
  const SKY_DECO=[['twinkle','TWINKLING STARS',3],['shoot','SHOOTING STARS',5],['hole','BLACK HOLE',7],['ships','SPACECRAFT',9]];
  const SKY_COST=[300,500,800,1200,1600,2000,2500,3000,4000];
  let sky=(()=>{ const v=asObj(load(SKY_KEY,{})); return { lv:Math.max(1,Math.min(10,v.lv|0||1)), bg:Math.max(0,Math.min(SKY_BG.length-1,v.bg|0)), deco:Array.isArray(v.deco) ? v.deco.filter(x=>SKY_DECO.some(d=>d[0]===x)) : [] }; })();
  const skyNow=()=>({ bg: sky.lv>=SKY_BG[sky.bg][1] ? sky.bg : 0, deco: new Set(sky.deco.filter(id=>sky.lv>=SKY_DECO.find(d=>d[0]===id)[2])) });
  // 배경 그림 (게임 배경 캐시와 내 하늘 미리보기가 같이 씀). 어두운 바탕·별은 게임 쪽에서 먼저 그림
  function paintSky(c, W, H, seeded){
    const now=skyNow(), rnd=seeded(31);
    const glow=(x,y,r,col)=>{ const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,col); g.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=g; c.fillRect(0,0,W,H); };
    if(now.bg===1){ glow(W*0.3,H*0.3,W*0.9,'rgba(150,60,170,0.16)'); glow(W*0.85,H*0.75,W*0.8,'rgba(220,80,150,0.10)'); }
    else if(now.bg===2){
      c.save(); c.translate(W/2,H/2); c.rotate(-1.0);
      const g=c.createLinearGradient(0,-W*0.35,0,W*0.35); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(0.5,'rgba(190,180,255,0.13)'); g.addColorStop(1,'rgba(0,0,0,0)');
      c.fillStyle=g; c.fillRect(-H,-W*0.35,H*2,W*0.7);
      for(let i=0;i<420;i++){ const x=(rnd()-0.5)*H*1.6, y=(rnd()+rnd()+rnd()-1.5)*W*0.16; c.fillStyle='rgba(235,230,255,'+(0.15+rnd()*0.5).toFixed(2)+')'; c.fillRect(x,y,0.9,0.9); }
      c.restore();
    }
    else if(now.bg===3){ glow(W*0.92,H*0.07,W*0.8,'rgba(255,90,60,0.2)'); c.fillStyle='rgba(224,96,60,0.32)'; c.beginPath(); c.arc(W*0.92,H*0.07,W*0.11,0,Math.PI*2); c.fill(); }
    else if(now.bg===4){ for(let i=0;i<14;i++){ const x=W*(0.1+rnd()*0.8), y=H*(0.15+rnd()*0.7), r=(60+rnd()*110); const col=['190,70,140','90,80,190','60,130,170','200,110,80'][i%4]; glow(x,y,r,'rgba('+col+',0.09)'); } }
    else if(now.bg===5){
      c.save(); c.translate(W*0.5,H*0.26); c.rotate(-0.3); c.scale(1,0.33);
      for(let i=0;i<6;i++){ const g=c.createRadialGradient(0,0,0,0,0,W*(0.15+i*0.09)); g.addColorStop(0,'rgba(255,215,150,'+(0.22-i*0.03).toFixed(2)+')'); g.addColorStop(1,'rgba(255,170,90,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,W*(0.15+i*0.09),0,Math.PI*2); c.fill(); }
      c.fillStyle='rgba(10,6,4,0.5)'; c.fillRect(-W*0.6,-W*0.012,W*1.2,W*0.024);
      c.restore();
    }
    if(now.deco.has('hole')){
      // 멀리 있는 블랙홀: 게임 속 진짜 블랙홀(보라색)과 헷갈리지 않게 작고 흐리게
      const x=W*0.12, y=H*0.12, r=W*0.026;
      c.save(); c.translate(x,y); c.scale(1,0.45); c.strokeStyle='rgba(255,170,90,0.22)'; c.lineWidth=r*0.45; c.beginPath(); c.arc(0,0,r*1.9,0,Math.PI*2); c.stroke(); c.restore();
      glow(x,y,r*2.4,'rgba(255,190,120,0.09)'); c.fillStyle='rgba(0,0,0,0.85)'; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill();
    }
  }
  function openSky(){
    const wrap=el('div','pb-card'), cv=document.createElement('canvas'), body=el('div','sp-fill'), d=Math.min(window.devicePixelRatio||1,2);
    cv.style.width='120px'; cv.style.height='213px'; cv.style.borderRadius='6px'; cv.style.border='1px solid #2a2f2f'; cv.width=120*d; cv.height=213*d;
    const preview=()=>{ const c=cv.getContext('2d'); c.setTransform(d*120/360,0,0,d*213/640,0,0); c.fillStyle='#04060c'; c.fillRect(0,0,360,640);
      const r=api.seeded(7); for(let i=0;i<120;i++){ c.fillStyle='rgba(255,255,255,'+(0.25+r()*0.6).toFixed(2)+')'; c.fillRect(r()*360,r()*640,1.4,1.4); } paintSky(c,360,640,api.seeded); };
    function render(){
      body.innerHTML='';
      const g=el('div','sp-grow'), c=sky.lv<10 ? SKY_COST[sky.lv-1] : 0;
      g.appendChild(el('div','','LV '+sky.lv+' / 10'));
      if(c){ const b=el('button','sp-buy','GROW  ✦ '+c); b.type='button'; b.disabled=dust<c;
        b.addEventListener('click', ()=>{ if(!spend(c)) return; sky.lv++; store(SKY_KEY, sky); api.sound(740,0.3,'sine',0.16); renderTop(); render(); });
        g.append(b, el('div','sp-have', dust<c ? 'You have ✦ '+dust+'. Play to collect '+(c-dust)+' more.' : 'You have ✦ '+dust)); }
      else g.appendChild(el('div','sp-done','FULLY GROWN'));
      body.appendChild(g);
      body.appendChild(el('div','sp-label','BACKGROUND'));
      const bgs=el('div','sp-skins');
      SKY_BG.forEach(([name,need],i)=>{ const ok=sky.lv>=need, b=el('button', skyNow().bg===i?'on':'', ok ? name : name+' · LV '+need); b.type='button'; b.disabled=!ok;
        b.addEventListener('click', ()=>{ sky.bg=i; store(SKY_KEY, sky); render(); }); bgs.appendChild(b); });
      body.appendChild(bgs);
      body.appendChild(el('div','sp-label','DECORATIONS'));
      const dc=el('div','sp-skins');
      SKY_DECO.forEach(([id,name,need])=>{ const ok=sky.lv>=need, on=sky.deco.includes(id), b=el('button', on && ok ? 'on' : '', ok ? name : name+' · LV '+need); b.type='button'; b.disabled=!ok;
        b.addEventListener('click', ()=>{ sky.deco=on ? sky.deco.filter(x=>x!==id) : sky.deco.concat(id); store(SKY_KEY, sky); render(); }); dc.appendChild(b); });
      body.appendChild(dc);
      preview();
    }
    wrap.append(cv, el('div','pb-name','MY SKY'), el('div','pb-fact','The background of your games. Grow MY SKY with Stardust to open more backgrounds and decorations.'), body);
    render();
    JPI.modal('MY SKY', wrap);
  }

  // MY SPACE 페이지: 처음엔 태양계 하나. 나머지는 열릴 때 하나씩 나타남
  //  격납고 = 첫 우주선을 만나면 / 다른 별 = 태양계 행성 10개를 모두 모으면 (TRAPPIST-1 행성은 우주선 탐험으로 찾음)
  //  (오리온 성운 · 은하 중심은 나중에 업데이트로 추가: drawNebula · drawCore는 남겨 둠)
  const WORLDS = [
    { id:'solar', name:'SOLAR SYSTEM' },
    { id:'hangar', name:'HANGAR', about:'Your ship and the spacecraft you have met. Tap your ship to upgrade it or send it on a trip.' },
    { id:'trappist', name:'OTHER STARS', about:'TRAPPIST-1: a real star with seven planets, about 40 light-years away. Send your ship there to find them.' },
    { id:'orion', name:'ORION NEBULA', about:'A cloud where new stars are born, about 1,300 light-years away. Find its stars with your telescope and your ship.' },
    ...SEASON.map(C=>({ id:C.id, name:C.name.toUpperCase(), about:C.about })),
    { id:'constel', name:'ORION CONSTELLATION', about:'Orion, the hunter: one of the easiest star patterns to find in the night sky. Find its stars to join the lines.' }
  ];

  // ───────── 키우기 규칙 ─────────
  const EARTH = 'p4';
  // 키우는 값 (2026-12-08 다시 맞춤: 한 판에 별가루 500~700개를 벌어서 전에는 1주면 다 키웠음 → 다 키우는 데 약 2달)
  //  태양계 행성은 모두 LV 10까지. 앞 LV은 싸고 뒤로 갈수록 비쌈
  const STEP = [80,160,300,500,800,1200,1700,2400,3300];
  const EXO_STEP = [120,240,450,750], SMALL_STEP = [150,300];
  // 망원경: LV = 1 + 찾은 왜소행성 수. LV을 올리면 다음 왜소행성을 찾음
  const SCOPE_COST = [200,300,400,500,600,1500,2000,2500,3000,3500,4000,4500];
  const scopeLv=()=>1+FAR.filter(f=>found(f.id)).length+ORION.filter(o=>o.how==='scope' && found(o.id)).length+ORI_STARS.filter(o=>found(o.id)).length;
  // 망원경으로 다음에 찾을 것: 왜소행성 다음, 오리온 성운이 열리면 오리온의 별들
  const scopeNext=()=>FAR.find(f=>!found(f.id)) || (worldOpen('orion') ? ORION.find(o=>o.how==='scope' && !found(o.id)) || ORI_STARS.find(o=>!found(o.id)) : null);
  // 게임에서 만나기 어려운 큰 행성은 별가루로도 찾을 수 있음 (막다른 길 방지)
  const FIND_PLANET = [0,40,60,80,0,150,200,250,300,400];
  let api = null;
  function maxLv(id){ return /^p\d$/.test(id) ? 10 : SHIPS[id] ? SHIP_MAX : FAR.some(f=>f.id===id) ? 3 : 5; }
  function levelOf(id){ return Math.min(maxLv(id), Math.max(1, lv[id]||1)); }
  function costOf(id){
    const l=levelOf(id);
    if(l>=maxLv(id)) return 0;
    if(SHIPS[id] || FAR.some(f=>f.id===id)) return SMALL_STEP[l-1];
    if(EXO.some(e=>e.id===id)) return EXO_STEP[l-1];
    return STEP[l-1];
  }
  function found(id){
    if(/^p\d$/.test(id)) return id===EARTH || api.isOwned(+id[1]);
    if(SHIPS[id]) return (ships[id]||0)>0;
    return !!lv[id];
  }
  // 키운 보람
  function bonkBonus(t){ return Math.floor((levelOf('p'+t)-1)/2); }
  function shipBonus(id){ return (levelOf(id)-1)*5; }
  function shieldsAt(l){ return l>=8 ? 2 : l>=4 ? 1 : 0; }
  // 내 지구 쏘기: LV 3 판마다 1번 · LV 6 2번 · LV 10 3번 (LV 10이면 한 번에 행성 3개까지 작게) — 2026-12-10 형
  function earthShotsAt(l){ return l>=10 ? 3 : l>=6 ? 2 : l>=3 ? 1 : 0; }
  function perk(id){
    if(SHIPS[id]){ const b=shipBonus(id); return 'Bonus: +'+b+' ✦ each time you hit it'+(levelOf(id)<SHIP_MAX ? '. Next: +'+(b+5) : ''); }
    if(!/^p\d$/.test(id)) return '';
    const t=+id[1], l=levelOf(id), cap=Math.floor((maxLv(id)-1)/2), b=bonkBonus(t);
    let s='Bonus: +'+b+' ✦ each '+api.PLANETS[t].name+' bonk'+(b<cap ? '. Next at LV '+(b*2+3) : '');
    if(id===EARTH){ const n=shieldsAt(l); s+='\nShields each game: '+n+(n<2 ? '. Next at LV '+(n ? 8 : 4) : '');
      const e=earthShotsAt(l); s+='\nEarth shots each game: '+e+(e<3 ? '. Next at LV '+(e===0 ? 3 : e===1 ? 6 : 10) : ''); }
    return s;
  }
  function spend(n){ if(dust<n) return false; dust-=n; dirty=true; save(); return true; }
  function earn(n){ dust+=n; dirty=true; }
  function grow(id){
    const c=costOf(id);
    if(!c || !spend(c)) return false;
    lv[id]=levelOf(id)+1; store(K.lv, lv);
    return true;
  }
  function exoProgress(){ let n=0; for(const e of EXO) if(found(e.id)) n+=levelOf(e.id); return n; }
  const shipsMet=()=>SHIP_IDS.filter(id=>(ships[id]||0)>0).length;
  function worldOpen(id){
    if(id==='solar') return true;
    if(id==='hangar') return shipsMet()>0;
    if(id==='trappist') return api.ownedCount()>=api.PLANETS.length || EXO.some(e=>found(e.id)) || STARS.some(x=>lv[x.id]);
    { const C=SEASON.find(x=>x.id===id); if(C) return inSeason(C) || C.stars.some(st=>!!lv[st.id]); }
    if(id==='orion' || id==='constel') return EXO.every(e=>found(e.id)) || ORION.some(o=>found(o.id));
    return false;
  }
  let pages=[WORLDS[0]];   // 지금 열린 페이지들 (MY SPACE를 열 때·위쪽 글을 고칠 때 다시 셈)
  // 아직 안 본 새 페이지는 아래 점이 금색
  let seen=(()=>{ const v=load('pb-pages',null); return Array.isArray(v) ? v.filter(x=>typeof x==='string') : ['solar']; })();
  // TRAPPIST-1 탐험에서 돌아오면 아직 못 찾은 행성 하나를 찾음 (순서대로). 찾은 이름, 다 찾았으면 ''
  function discover(){
    const e=EXO.find(x=>!found(x.id));
    if(!e) return '';
    lv[e.id]=1; store(K.lv, lv); return e.name;
  }

  // ───────── 우주선 그리기 (로고 없이 단순한 모양). 가운데가 원점, s = 절반 크기 ─────────
  function drawShip(c, id, s, t){
    c.save(); c.lineWidth=Math.max(0.8,s*0.1); c.lineCap='round'; c.strokeStyle='#d5dada'; c.fillStyle='#aab2b8';
    const line=(x1,y1,x2,y2)=>{ c.beginPath(); c.moveTo(x1*s,y1*s); c.lineTo(x2*s,y2*s); c.stroke(); };
    const box=(x,y,w,h,col)=>{ c.fillStyle=col; c.fillRect(x*s,y*s,w*s,h*s); };
    const disc=(x,y,r,col)=>{ c.fillStyle=col; c.beginPath(); c.arc(x*s,y*s,r*s,0,Math.PI*2); c.fill(); };
    if(id==='sputnik'){
      line(-0.1,-0.1,-1,-0.7); line(-0.1,0.1,-1,0.7); line(0,-0.2,-0.9,-0.95); line(0,0.2,-0.9,0.95);
      disc(0.2,0,0.45,'#c3c9ce'); disc(0.05,-0.15,0.12,'#f2f5f7');
    }else if(id==='apollo'){
      box(-0.6,-0.3,0.9,0.6,'#b9bfc4');
      c.fillStyle='#8d959b'; c.beginPath(); c.moveTo(0.3*s,-0.3*s); c.lineTo(0.95*s,0); c.lineTo(0.3*s,0.3*s); c.fill();
      c.fillStyle='#6b7278'; c.beginPath(); c.moveTo(-0.6*s,-0.12*s); c.lineTo(-0.95*s,-0.3*s); c.lineTo(-0.95*s,0.3*s); c.lineTo(-0.6*s,0.12*s); c.fill();
    }else if(id==='voyager'){
      line(0,0,-1,0.75); line(0,0,0.9,0.7); line(0,0,-0.3,0.95);
      c.fillStyle='#e3e7ea'; c.beginPath(); c.ellipse(0.05*s,-0.15*s,0.62*s,0.3*s,-0.25,0,Math.PI*2); c.fill();
      disc(0.05,-0.15,0.1,'#8d959b'); box(-0.18,0.1,0.36,0.22,'#c4a45a');
    }else if(id==='hubble'){
      box(-0.85,-0.26,1.5,0.52,'#b9bfc4'); box(0.65,-0.2,0.25,0.4,'#7d858b');
      box(-0.3,-0.95,0.4,0.6,'#4a78b8'); box(-0.3,0.35,0.4,0.6,'#4a78b8');
    }else if(id==='iss'){
      line(-1,0,1,0); box(-0.3,-0.16,0.6,0.32,'#c3c9ce'); box(-0.08,-0.5,0.16,1,'#aab2b8');
      for(const x of [-0.95,-0.62,0.42,0.75]){ box(x,-0.75,0.2,0.65,'#b98d3e'); box(x,0.1,0.2,0.65,'#b98d3e'); }
    }else if(id==='webb'){
      c.fillStyle='#8fa0b8'; c.beginPath(); c.moveTo(-1*s,0.45*s); c.lineTo(0,0.2*s); c.lineTo(1*s,0.45*s); c.lineTo(0,0.75*s); c.fill();
      c.fillStyle='#e3b64a';
      for(const [x,y] of [[0,-0.75],[-0.36,-0.54],[0.36,-0.54],[-0.36,-0.12],[0.36,-0.12],[0,0.09],[0,-0.33]]){
        c.beginPath(); for(let i=0;i<6;i++) c.lineTo((x+Math.cos(i*Math.PI/3)*0.2)*s, (y+Math.sin(i*Math.PI/3)*0.2)*s); c.fill();
      }
    }else if(id==='rocket'){
      const f=0.25+0.12*Math.sin((t||0)*18);
      c.fillStyle='#ff9d3c'; c.beginPath(); c.moveTo(-0.6*s,-0.14*s); c.lineTo((-0.75-f)*s,0); c.lineTo(-0.6*s,0.14*s); c.fill();
      c.fillStyle='#e3e7ea'; c.beginPath(); c.moveTo(-0.6*s,-0.2*s); c.lineTo(0.5*s,-0.2*s); c.quadraticCurveTo(0.9*s,-0.12*s,1*s,0); c.quadraticCurveTo(0.9*s,0.12*s,0.5*s,0.2*s); c.lineTo(-0.6*s,0.2*s); c.fill();
      c.fillStyle='#7d858b'; c.beginPath(); c.moveTo(-0.6*s,-0.2*s); c.lineTo(-0.8*s,-0.5*s); c.lineTo(-0.3*s,-0.2*s); c.moveTo(-0.6*s,0.2*s); c.lineTo(-0.8*s,0.5*s); c.lineTo(-0.3*s,0.2*s); c.fill();
    }else if(id==='mir'){
      // 가운데 모듈에서 여러 모듈이 뻗어 나간 모양
      line(-1,0,1,0); line(0,-0.95,0,0.95);
      box(-0.55,-0.14,1.1,0.28,'#c3c9ce'); box(-0.12,-0.7,0.24,1.4,'#b9bfc4');
      for(const [x,y,w,h] of [[-0.95,-0.5,0.3,0.36],[-0.95,0.14,0.3,0.36],[0.65,-0.5,0.3,0.36],[0.65,0.14,0.3,0.36],[-0.42,-0.98,0.3,0.26],[0.12,0.72,0.3,0.26]]) box(x,y,w,h,'#4f6f9e');
      disc(0,0,0.2,'#dfe4e7');
    }else if(id==='skylab'){
      // 긴 통 + 한쪽 큰 태양 전지판 + 바람개비 모양 전지판
      box(-0.9,-0.22,1.3,0.44,'#d9d2b8'); box(0.4,-0.14,0.35,0.28,'#aab2b8');
      box(-0.6,0.22,0.75,0.55,'#4f6f9e');
      c.save(); c.translate(0.95*s,0); c.rotate((t||0)*0.4);
      for(let i=0;i<4;i++){ c.rotate(Math.PI/2); c.fillStyle='#4f6f9e'; c.fillRect(0.08*s,-0.1*s,0.5*s,0.2*s); }
      c.restore(); disc(0.95,0,0.12,'#dfe4e7');
    }else if(id==='oumuamua'){
      // 길쭉한 붉은 돌, 천천히 뒹굴며 지나감
      c.save(); c.rotate(Math.sin((t||0)*0.8)*0.5);
      c.fillStyle='#9a5a44'; c.beginPath(); c.ellipse(0,0,1*s,0.3*s,0,0,Math.PI*2); c.fill();
      c.fillStyle='#c27a5c'; c.beginPath(); c.ellipse(-0.15*s,-0.08*s,0.65*s,0.14*s,0,0,Math.PI*2); c.fill();
      c.restore();
    }else{ // 핼리 혜성
      const g=c.createLinearGradient(0.5*s,0,-1.9*s,0); g.addColorStop(0,'rgba(190,225,255,0.75)'); g.addColorStop(1,'rgba(120,180,255,0)');
      c.fillStyle=g; c.beginPath(); c.moveTo(0.5*s,-0.28*s); c.lineTo(-1.9*s,-0.6*s); c.lineTo(-1.9*s,0.6*s); c.lineTo(0.5*s,0.28*s); c.fill();
      disc(0.5,0,0.32,'#eaf5ff');
    }
    c.restore();
  }

  // ───────── 색 바꾸기: 원래 색 / 노을(LV3) / 희귀(LV5) / 얼음(LV7) / 황금(LV10). 고른 모습은 게임 판에도 나옴 (2026-12-08) ─────────
  //  5번부터는 모아서 얻는 모습 (need 0): 무지개 반짝이 · 오늘의 목표 3개 · 트로피 · 우주선 탐험으로 하나씩 (형 아이디어 2026-12-08: 오래 하는 재미)
  //  [이름, 필요 LV(0=모아서), 색 띠(밝기→색), 아주 희귀(금색 테두리, 덜 나옴)]
  const SKINS = [['NATURAL',1],['DUSK',3],['RARE',5],['ICE',7],['GOLD',10],
    ['AURORA',0,[[0,[5,30,40]],[0.45,[30,180,120]],[0.75,[120,240,180]],[1,[200,150,255]]]],
    ['LAVA',0,[[0,[25,5,5]],[0.4,[150,20,10]],[0.75,[255,110,20]],[1,[255,230,120]]]],
    ['CRYSTAL',0,[[0,[90,80,150]],[0.5,[190,170,240]],[0.8,[235,240,255]],[1,[160,240,255]]]],
    ['NEON',0,[[0,[30,0,60]],[0.45,[255,40,200]],[0.8,[60,230,255]],[1,[240,255,255]]]],
    ['SPRING',0,[[0,[120,60,90]],[0.5,[255,150,190]],[1,[255,240,245]]]],
    ['AUTUMN',0,[[0,[60,25,10]],[0.45,[190,80,20]],[0.8,[240,170,40]],[1,[255,230,150]]]],
    ['OCEAN',0,[[0,[5,20,60]],[0.5,[20,100,200]],[0.85,[80,210,230]],[1,[220,250,255]]]],
    ['MIDNIGHT',0,[[0,[5,5,20]],[0.5,[40,40,110]],[0.85,[150,150,200]],[1,[230,230,250]]]],
    ['RAINBOW',0,'rainbow',true],
    ['GALAXY',0,[[0,[15,5,35]],[0.4,[90,30,140]],[0.7,[230,90,180]],[0.9,[255,220,240]],[1,[255,255,255]]],true]];
  const LOOK0=5;   // 모아서 얻는 모습이 시작하는 자리
  // 밝기에 따라 색 띠의 색을 칠함 (행성마다 밝기 범위가 달라서 가장 어두운 곳~가장 밝은 곳으로 늘려 씀)
  function gradTex(tex, stops){
    const s=tex.data; let lo=255, hi=0;
    for(let i=0;i<s.length;i+=4){ const l=0.3*s[i]+0.59*s[i+1]+0.11*s[i+2]; if(l<lo) lo=l; if(l>hi) hi=l; }
    const span=Math.max(1, hi-lo);
    return recolor(tex,(r,g,b)=>{
      const x=Math.max(0, Math.min(1, (0.3*r+0.59*g+0.11*b-lo)/span));
      if(stops==='rainbow'){ const h=x*6*1.5%6, c=0.85*255, k=c*(1-Math.abs(h%2-1)), m=40+x*60; const rgb=h<1?[c,k,0]:h<2?[k,c,0]:h<3?[0,c,k]:h<4?[0,k,c]:h<5?[k,0,c]:[c,0,k]; return [rgb[0]+m,rgb[1]+m,rgb[2]+m]; }
      let j=1; while(j<stops.length-1 && stops[j][0]<x) j++;
      const [a,ca]=stops[j-1], [b2,cb]=stops[j], t=Math.max(0, Math.min(1, (x-a)/((b2-a)||1)));
      return [ca[0]+(cb[0]-ca[0])*t, ca[1]+(cb[1]-ca[1])*t, ca[2]+(cb[2]-ca[2])*t];
    });
  }
  const hasLook=(id,i)=>i>=LOOK0 && ((looks[id]|0)>>(i-LOOK0)&1)===1;
  const lookOpen=(id,i)=>i<LOOK0 ? levelOf(id)>=SKINS[i][1] : hasLook(id,i);
  const lookCount=id=>SKINS.reduce((n,_,i)=>n+(lookOpen(id,i)?1:0),0);
  // 아직 없는 모습 하나를 가진 행성에 줌 (아주 희귀한 것은 1/3 확률로 덜 나옴). 줄 게 없으면 null
  function addLook(){
    const pool=[];
    for(let t=0;t<api.PLANETS.length;t++){ const id='p'+t; if(!found(id)) continue;
      for(let i=LOOK0;i<SKINS.length;i++) if(!hasLook(id,i)) pool.push({ id, t, i, w:SKINS[i][3] ? 0.35 : 1 }); }
    if(!pool.length) return null;
    let r=Math.random()*pool.reduce((a,x)=>a+x.w,0), pick=pool[pool.length-1];
    for(const x of pool){ r-=x.w; if(r<0){ pick=x; break; } }
    looks[pick.id]=(looks[pick.id]|0)|(1<<(pick.i-LOOK0)); store('pb-looks', looks);
    return { t:pick.t, name:SKINS[pick.i][0], planet:api.PLANETS[pick.t].name, rare:!!SKINS[pick.i][3] };
  }
  const canLook=()=>{ for(let t=0;t<api.PLANETS.length;t++){ const id='p'+t; if(found(id) && (looks[id]|0)!==(1<<(SKINS.length-LOOK0))-1) return true; } return false; };
  function recolor(tex, fn){
    const d=new Uint8ClampedArray(tex.data.length), s=tex.data;
    for(let i=0;i<s.length;i+=4){ const o=fn(s[i],s[i+1],s[i+2]); d[i]=o[0]; d[i+1]=o[1]; d[i+2]=o[2]; d[i+3]=255; }
    return { data:d, w:tex.w, h:tex.h };
  }
  const texCache = new Map();
  function texFor(b, sk){
    const key=b.id+':'+sk;
    if(texCache.has(key)) return texCache.get(key);
    let tex=api.texture(b.tier);
    if(b.tint) tex=recolor(tex,(r,g,bl)=>[r*b.tint[0],g*b.tint[1],bl*b.tint[2]]);
    if(sk===1) tex=recolor(tex,(r,g,bl)=>[r*0.62,g*0.48,bl*0.85]);
    if(sk===2) tex=recolor(tex,(r,g,bl)=>[bl*0.9+g*0.1,r*0.75+g*0.25,r*0.35+bl*0.4+g*0.35]);
    if(sk===3) tex=recolor(tex,(r,g,bl)=>{ const l=0.3*r+0.59*g+0.11*bl; return [l*0.7+45, l*0.85+55, l*0.95+80]; });
    if(sk===4) tex=recolor(tex,(r,g,bl)=>{ const l=0.3*r+0.59*g+0.11*bl; return [l*1.05+50, l*0.82+30, l*0.32+5]; });
    if(sk>=LOOK0 && SKINS[sk]) tex=gradTex(tex, SKINS[sk][2]);
    texCache.set(key, tex);
    return tex;
  }
  function skinOf(id){ const s=skin[id]||0; return SKINS[s] && lookOpen(id,s) ? s : 0; }
  function solarBody(t){ const f=api.FACTS[t]; return { id:'p'+t, tier:t, name:api.PLANETS[t].name, type:f.type, size:f.size, facts:f.facts }; }
  function bodyById(id){ return /^p\d$/.test(id) ? solarBody(+id[1]) : FAR.find(f=>f.id===id) || EXO.find(e=>e.id===id); }

  // ───────── 화면 ─────────
  const $ = id => document.getElementById(id);
  const ORBIT=[0,1,2,3,5,6,7,8,9];
  const R0=[7,8,9.5,11.5,30,14,15,15,19,21], T0=[16,22,28,34,0,42,50,58,66,76];
  let view=null, page=0, slide=0, lastS=0, raf=0, sprites=new Map();

  let buildBudget=1;   // 한 장면에 새로 만드는 행성 그림 수 (한꺼번에 만들면 화면이 굳음)
  function spriteFor(b, r){
    const sk=skinOf(b.id), key=b.id, old=sprites.get(key);
    if(old && old.r===r && old.sk===sk) return old;
    if(buildBudget<=0) return old || null;
    buildBudget--;
    const css=r*2*(b.tier===9 ? 1.75 : api.padOf(b.tier))/0.94;
    const cv=document.createElement('canvas');
    const s={ cv, css, r, sk, draw:api.planetPainter(cv, b.tier, css, true, texFor(b,sk)) };
    s.draw(0,0); sprites.set(key, s);
    return s;
  }
  // 키울수록 조금씩 커짐 (LV 5까지는 많이, 그 뒤로는 조금씩: LV 10이어도 너무 커지지 않게)
  function radius(base, id, k){ const l=levelOf(id); return base*k*(1+(id===EARTH ? 0.06 : 0.1)*(Math.min(l,5)-1)+(id===EARTH ? 0.02 : 0.03)*Math.max(0,l-5)); }

  function build(){
    const el=$('space'), cv=$('space-cv'), d=Math.min(window.devicePixelRatio||1, 2);
    const vw=el.clientWidth, vh=el.clientHeight;
    cv.width=Math.round(vw*d); cv.height=Math.round(vh*d);
    const top=document.querySelector('.sp-top').getBoundingClientRect().bottom+8;
    const bottom=document.querySelector('.sp-bottom').getBoundingClientRect().top-30;
    const k=Math.max(0.6, Math.min(1.4, Math.min(vw/400, (bottom-top)/560)));
    // 배경 별은 1배 해상도로 한 번만 그려 두고 늘려 씀 (크게 그리면 여는 순간 굳음)
    const bg=document.createElement('canvas'); bg.width=Math.round(vw); bg.height=Math.round(vh);
    const c=bg.getContext('2d');
    c.fillStyle='#03050a'; c.fillRect(0,0,vw,vh);
    const rnd=api.seeded(21);
    for(let i=0;i<190;i++){
      c.fillStyle='rgba(255,255,255,'+(0.12+rnd()*0.5).toFixed(2)+')';
      c.beginPath(); c.arc(rnd()*vw, rnd()*vh, 0.3+rnd()*0.9, 0, Math.PI*2); c.fill();
    }
    view={ vw, vh, d, top, bottom, k, bg, cx:vw/2, cy:(top+bottom)/2,
      rx:Math.min(vw/2-34*k, 330), ry:0, hits:[], n:0 };
    view.ry=Math.min((bottom-top)/2-34*k, view.rx*1.5);
  }

  function ring(c, v, f, color, dashed){
    c.lineWidth=1; c.strokeStyle=color; c.setLineDash(dashed ? [3,6] : []);
    c.beginPath(); c.ellipse(v.cx, v.cy, v.rx*f, v.ry*f, 0, 0, Math.PI*2); c.stroke(); c.setLineDash([]);
  }
  function unknown(c, x, y, r){
    c.fillStyle='#0a0d0d'; c.strokeStyle='#333a3a'; c.lineWidth=1.2;
    c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle='#667070'; c.font=Math.round(r*1.25)+'px "Special Elite", monospace'; c.textAlign='center'; c.textBaseline='middle';
    c.fillText('?', x, y+1);
  }
  function drawBody(c, o, s, n){
    const sp=spriteFor(o.b, o.r);
    if(!sp){ c.fillStyle=api.rgba(api.PLANETS[o.b.tier].color,0.35); c.beginPath(); c.arc(o.x,o.y,o.r,0,Math.PI*2); c.fill(); return; }
    if((n+o.b.tier)%3===0) sp.draw(s/(api.PERIOD[o.b.tier]||40), s);
    const list=(MOONS[o.b.id]||[]).slice(0, levelOf(o.b.id)-1);
    const moons=list.map((m,i)=>{ const a=s/(4+i*2.3)*Math.PI*2+i*2, q=o.r*1.55+i*4.5*view.k; return { x:o.x+Math.cos(a)*q, y:o.y+Math.sin(a)*q*0.4, back:Math.sin(a)<0, col:m[1] }; });
    const dot=m=>{ c.fillStyle=m.col; c.beginPath(); c.arc(m.x,m.y,Math.max(1.3,1.9*view.k),0,Math.PI*2); c.fill(); };
    moons.filter(m=>m.back).forEach(dot);
    c.drawImage(sp.cv, o.x-sp.css/2, o.y-sp.css/2, sp.css, sp.css);
    moons.filter(m=>!m.back).forEach(dot);
  }

  function drawSolar(c, s, hits){
    const v=view, all=[];
    ORBIT.forEach((t,i)=>{
      const f=0.36+0.64*i/(ORBIT.length-1), id='p'+t, ok=found(id);
      ring(c, v, f, ok ? api.rgba(api.PLANETS[t].color,0.2) : 'rgba(255,255,255,0.06)', !ok);
      const a=i*2.4+s/T0[t]*Math.PI*2;
      all.push({ id, b:solarBody(t), ok, r:radius(R0[t], id, v.k), x:v.cx+Math.cos(a)*v.rx*f, y:v.cy+Math.sin(a)*v.ry*f });
    });
    all.push({ id:EARTH, b:solarBody(4), ok:true, r:radius(R0[4], EARTH, v.k), x:v.cx, y:v.cy });
    // 먼 천체: 궤도 바깥 구석에 작고 어둡게
    for(const b of FAR){
      const x=v.vw*b.at[0]+Math.sin(s*0.1+b.at[1]*9)*2, y=v.top+(v.bottom-v.top)*b.at[1], ok=found(b.id);
      const r=3.6*v.k*(1+0.22*(levelOf(b.id)-1));
      if(ok){ c.save(); c.globalAlpha*=0.75; drawBody(c, { b, r, x, y }, s, v.n); c.restore(); }
      else unknown(c, x, y, 6);
      hits.push({ kind:'body', id:b.id, x, y, r:Math.max(r,8) });
    }
    // 내 우주선: 평소에는 지구 옆을 돌고, 탐험 중에는 목적지까지 갔다가 돌아옴
    {
      const er=radius(R0[4], EARTH, v.k), a=s*0.35, size=13*v.k*(1+0.05*(PBShip.level()-1));
      const home=q=>[v.cx+Math.cos(q)*(er+22*v.k), v.cy+Math.sin(q)*(er*0.55+14*v.k)];
      let [x,y]=home(a), [nx,ny]=home(a+0.05);
      const to=PBShip.tripTo(), pr=PBShip.progress();
      const hit=to && (all.find(o=>o.id===to) || hits.find(h=>h.id===to) || (to==='trappist' || to==='orion' ? { x:v.vw+40, y:v.top-20 } : null));
      if(hit && !PBShip.ready()){
        const k=1-Math.abs(pr*2-1), hx=x, hy=y, dir=pr<0.5 ? 1 : -1;
        nx=(hit.x-hx)*dir; ny=(hit.y-hy)*dir; x=hx+(hit.x-hx)*k; y=hy+(hit.y-hy)*k; nx+=x; ny+=y;
      }
      all.push({ id:'myship', ok:true, x, y, r:size, paint(){
        c.save(); c.translate(x,y); if(!PBShip.upright()) c.rotate(Math.atan2(ny-y,nx-x)+Math.PI/2); PBShip.draw(c, size, s, false); c.restore();
        if(PBShip.ready()){ c.fillStyle='#ffd98a'; c.font='18px "Special Elite", monospace'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('!', x, y-size-9); }
      } });
    }
    all.sort((p,q)=>p.y-q.y);
    for(const o of all){
      if(o.paint){ o.paint(); hits.push({ kind:'myship', id:'myship', x:o.x, y:o.y, r:Math.max(o.r,14) }); continue; }
      if(o.ok) drawBody(c, o, s, v.n); else unknown(c, o.x, o.y, 8.5);
      hits.push({ kind:'body', id:o.id, x:o.x, y:o.y, r:o.ok ? o.r : 9 });
    }
  }

  // 격납고: 가운데 내 우주선(탐험 상태), 아래에 만난 우주선·혜성 8칸
  function drawHangar(c, s, hits){
    const v=view, k=v.k, H=v.bottom-v.top;
    const st=PBShip.status(), size=30*k*(1+0.03*(PBShip.level()-1));
    const sx=v.cx, sy=v.top+H*0.2+Math.sin(s*1.2)*3;
    c.strokeStyle='rgba(255,255,255,0.08)'; c.lineWidth=1; c.setLineDash([3,6]);
    c.beginPath(); c.ellipse(sx, sy+size*1.25, size*1.5, size*0.32, 0, 0, Math.PI*2); c.stroke(); c.setLineDash([]);
    c.save(); c.globalAlpha=st.away ? 0.3 : 1; c.translate(sx,sy); PBShip.draw(c, size, s, false); c.restore();
    c.textAlign='center'; c.textBaseline='middle';
    c.font=Math.round(15*Math.min(1.1,k))+'px "Special Elite", monospace';
    c.fillStyle=st.ready ? '#ffd98a' : st.away ? '#9fc4ff' : '#c8cccc';
    c.fillText(st.text, sx, sy+size*1.25+22*k);
    if(st.ready){ c.font='22px "Special Elite", monospace'; c.fillText('!', sx, sy-size-12); }
    hits.push({ kind:'myship', id:'myship', x:sx, y:sy, r:size+8 });
    const small=Math.round(11*Math.min(1.1,k))+'px -apple-system, "Segoe UI", sans-serif';
    const label=(t,x,y,col)=>{ c.font=small; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=col; c.fillText(t, x, y); };
    label(shipsMet()+' / '+SHIP_IDS.length+' SPACECRAFT MET', sx, v.top+H*0.42, '#9a9f9f');
    // 희귀한 줄은 우주선을 4종 이상 만난 뒤에 보임 (그 전에는 지나가지 않음)
    const rareRow=shipsMet()>=4 || RARE_IDS.some(found);
    const slots=SHIP_IDS.map((id,i)=>({ id, i, x:v.vw*(0.125+0.25*(i%4)), y:v.top+H*(0.53+0.17*Math.floor(i/4)) }));
    if(rareRow){
      label('VERY RARE', sx, v.top+H*0.82, '#c9a95a');
      RARE_IDS.forEach((id,j)=>slots.push({ id, i:8+j, x:v.vw*(0.25+0.25*j), y:v.top+H*0.91 }));
    }
    slots.forEach(({id,i,x,y})=>{
      if(SHIPS[id].rare){ c.strokeStyle='rgba(224,185,90,0.35)'; c.lineWidth=1; c.beginPath(); c.arc(x, y, 20*k, 0, Math.PI*2); c.stroke(); }
      if(found(id)){
        const sz=(id==='halley' ? 12 : 16)*k*(1+0.15*(levelOf(id)-1));
        c.save(); c.translate(x, y+Math.sin(s*1.5+i)*2); c.rotate(-0.5+Math.sin(s*0.7+i)*0.1); drawShip(c, id, sz, s); c.restore();
        label(SHIPS[id].name, x, y+28*k, SHIPS[id].rare ? '#ffd98a' : '#c8cccc');
        hits.push({ kind:'ship', id, x, y, r:22*k });
      }else{
        unknown(c, x, y, 10*k);
        label('???', x, y+28*k, '#667070');
        hits.push({ kind:'shipUnknown', id, x, y, r:22*k });
      }
    });
  }

  function drawTrappist(c, s, open, hits){
    const v=view, R=24*v.k;
    const g=c.createRadialGradient(v.cx,v.cy,R*0.3,v.cx,v.cy,R*2.6);
    g.addColorStop(0,'rgba(255,110,70,0.55)'); g.addColorStop(1,'rgba(120,20,0,0)');
    c.fillStyle=g; c.beginPath(); c.arc(v.cx,v.cy,R*2.6,0,Math.PI*2); c.fill();
    c.fillStyle='#e0603c'; c.beginPath(); c.arc(v.cx,v.cy,R,0,Math.PI*2); c.fill();
    EXO.forEach((b,i)=>{
      const f=0.34+0.6*i/6, a=i*2.1+s/(14+i*7)*Math.PI*2, ok=!open || found(b.id);
      ring(c, v, f, 'rgba(255,150,120,0.14)', !ok);
      const x=v.cx+Math.cos(a)*v.rx*f, y=v.cy+Math.sin(a)*v.ry*f, r=radius(11, b.id, v.k);
      if(ok) drawBody(c, { b, r, x, y }, s, v.n); else unknown(c, x, y, 8.5);
      hits.push({ kind:'body', id:b.id, x, y, r:Math.max(r,9) });
    });
    // 구석의 아주 희귀한 별
    for(const st of STARS){
      const x=v.vw*st.at[0], y=v.top+(v.bottom-v.top)*st.at[1];
      if(lv[st.id]) drawStar(c, st.id, x, y, 22*v.k, s); else unknown(c, x, y, 7);
      hits.push({ kind:'star', id:st.id, x, y, r:16*v.k });
    }
  }
  // 오리온 성운 페이지: 찾은 수만큼 성운이 밝아짐 (0개 25% → 6개 100%)
  function drawOrion(c, s, hits){
    const v=view;
    c.save(); c.globalAlpha*=0.25+0.75*orionFound()/ORION.length; drawNebula(c, s); c.restore();
    for(const o of ORION){
      const x=v.vw*o.at[0], y=v.top+(v.bottom-v.top)*o.at[1];
      if(found(o.id)) drawOrionThing(c, o.id, x, y, v.k, s); else unknown(c, x, y, 8);
      hits.push({ kind:'orion', id:o.id, x, y, r:16*v.k });
    }
  }
  function drawNebula(c, s){
    const v=view, rnd=api.seeded(77);
    for(let i=0;i<14;i++){
      const a=rnd()*6.28, q=rnd()*0.75, x=v.cx+Math.cos(a)*v.rx*q, y=v.cy+Math.sin(a)*v.ry*q*0.7, r=(50+rnd()*80)*v.k;
      const col=['190,70,140','90,80,190','60,130,170','200,110,80'][i%4], al=0.10+0.025*Math.sin(s*0.5+i);
      const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,'rgba('+col+','+al.toFixed(3)+')'); g.addColorStop(1,'rgba('+col+',0)');
      c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill();
    }
    for(let i=0;i<26;i++){ c.fillStyle='rgba(255,255,255,'+(0.3+rnd()*0.5).toFixed(2)+')'; c.beginPath(); c.arc(v.cx+(rnd()-0.5)*v.rx*1.5, v.cy+(rnd()-0.5)*v.ry*1.2, 0.6+rnd()*1.3, 0, 6.28); c.fill(); }
  }
  function drawCore(c, s){
    const v=view, R=46*v.k;
    c.save(); c.translate(v.cx,v.cy); c.rotate(-0.25); c.scale(1,0.34);
    for(let i=0;i<7;i++){ c.strokeStyle='rgba(255,'+(150+i*10)+',80,'+(0.34-i*0.04).toFixed(2)+')'; c.lineWidth=7*v.k; c.setLineDash([60+i*14,10+i*3]); c.lineDashOffset=-s*(26-i*3); c.beginPath(); c.arc(0,0,R*(1.35+i*0.2),0,6.28); c.stroke(); }
    c.restore();
    c.fillStyle='#000'; c.beginPath(); c.arc(v.cx,v.cy,R,0,6.28); c.fill();
    c.strokeStyle='rgba(255,200,140,0.65)'; c.lineWidth=2; c.beginPath(); c.arc(v.cx,v.cy,R*1.03,0,6.28); c.stroke();
  }

  let lastFrame=0;
  function frame(now){
    if(!view) return;
    raf=requestAnimationFrame(frame);
    // 1초에 30번만 그림 (120Hz 폰에서 120번씩 그리면 뜨거워짐)
    if(now-lastFrame<32) return;
    lastFrame=now;
    const s=now/1000, v=view, c=$('space-cv').getContext('2d');
    v.n++; v.hits=[]; buildBudget=1;
    slide+=(page-slide)*(1-Math.exp(-Math.min(0.1,Math.max(0,s-lastS))*11)); lastS=s; if(Math.abs(page-slide)<0.002) slide=page;
    c.setTransform(1,0,0,1,0,0); c.drawImage(v.bg,0,0,v.bg.width*v.d,v.bg.height*v.d);
    for(let i=0;i<pages.length;i++){
      const off=(i-slide)*v.vw;
      if(Math.abs(off)>=v.vw) continue;
      c.save(); c.setTransform(v.d,0,0,v.d,off*v.d,0);
      const id=pages[i].id, hits=[];
      if(id==='solar') drawSolar(c, s, hits);
      else if(id==='hangar') drawHangar(c, s, hits);
      else if(id==='trappist') drawTrappist(c, s, true, hits);
      else if(id==='orion') drawOrion(c, s, hits);
      else if(id==='constel') drawConst(c, s, hits);
      else if(SEASON.some(x=>x.id===id)) drawSeason(c, s, hits, SEASON.find(x=>x.id===id));
      c.restore();
      if(i===page) v.hits=hits;
    }
  }

  function renderTop(){
    pages=WORLDS.filter(w=>worldOpen(w.id));
    if(page>=pages.length) page=pages.length-1;
    const w=pages[page];
    if(!seen.includes(w.id)){ seen.push(w.id); store('pb-pages', seen); }
    $('sp-name').textContent=w.name;
    $('sp-dust').textContent='✦ '+dust+' STARDUST';
    const hint=$('sp-hint');
    const n=api.ownedCount();
    hint.style.whiteSpace='pre-line';
    hint.textContent = w.id==='solar' ? (n<api.PLANETS.length ? 'Bonk planets in the game to bring them here. '+n+' / '+api.PLANETS.length : 'All planets are here. Tap them to grow them.')+nextGrow() : w.about;
    $('sp-lock').style.display='none';
    // 페이지가 하나뿐이면 점도 숨김
    const dots=$('sp-dots'); dots.innerHTML='';
    if(pages.length>1) pages.forEach((p,i)=>{ const b=document.createElement('button'); b.type='button'; b.className=i===page?'on':seen.includes(p.id)?'':'new'; b.setAttribute('aria-label', p.name); b.addEventListener('click', ()=>go(i)); dots.appendChild(b); });
  }
  function go(i){ page=Math.max(0, Math.min(pages.length-1, i)); renderTop(); }
  // 태양계에서 가장 싸게 키울 수 있는 행성 한 줄 (무엇을 키울지 헷갈리지 않게)
  function nextGrow(){
    let best=null;
    for(let t=0;t<api.PLANETS.length;t++){ const id='p'+t, c=found(id) ? costOf(id) : 0; if(c && (!best || c<best.c)) best={ t, c, l:levelOf(id)+1 }; }
    return best ? '\nNext to grow: '+api.PLANETS[best.t].name+' LV '+best.l+' · ✦ '+best.c : '';
  }

  // ───────── 창 ─────────
  const el=(tag, cls, text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!==undefined) e.textContent=text; return e; };
  function growButton(id, onDone){
    const box=el('div','sp-grow');
    function render(){
      box.innerHTML='';
      const l=levelOf(id), c=costOf(id);
      box.appendChild(el('div','','LV '+l+' / '+maxLv(id)));
      const pk=perk(id);
      if(pk){ const d=el('div','sp-perk',pk); d.style.whiteSpace='pre-line'; box.appendChild(d); }
      if(!c){ box.appendChild(el('div','sp-done','FULLY GROWN')); return; }
      const b=el('button','sp-buy','GROW  ✦ '+c); b.type='button'; b.disabled=dust<c;
      b.addEventListener('click', ()=>{ if(grow(id)){ api.sound(740,0.3,'sine',0.16); renderTop(); render(); if(onDone) onDone(); } });
      box.appendChild(b);
      box.appendChild(el('div','sp-have', dust<c ? 'You have ✦ '+dust+'. Play to collect '+(c-dust)+' more.' : 'You have ✦ '+dust));
    }
    render();
    return box;
  }
  function openBody(id){
    const b=bodyById(id), wrap=el('div','pb-card');
    const cv=document.createElement('canvas'); cv.style.width=cv.style.height='120px';
    const head=el('div','sp-fill'), extra=el('div','sp-fill');
    let stop=()=>{};
    const paint=()=>{ stop(); stop=api.spinner(cv, b.tier, 120, texFor(b, skinOf(id))); };
    wrap.append(cv, el('div','pb-name',b.name.toUpperCase()), el('div','pb-type',b.type), el('div','pb-size',b.size), head, extra);
    function renderExtra(){
      extra.innerHTML='';
      const sk=el('div','sp-skins');
      const solar=/^p\d$/.test(id);
      if(solar) extra.appendChild(el('div','sp-label','LOOKS '+lookCount(id)+' / '+SKINS.length));
      SKINS.forEach(([name,need,,rare],i)=>{
        if(need>maxLv(id) || (i>=LOOK0 && !solar)) return;
        const ok=lookOpen(id,i), btn=el('button', (skinOf(id)===i?'on':'')+(rare?' rare':''), ok ? name : i>=LOOK0 ? '???' : name+' · LV '+need);
        btn.type='button'; btn.disabled=!ok;
        btn.addEventListener('click', ()=>{ skin[id]=i; store(K.skin, skin); renderExtra(); paint(); });
        sk.appendChild(btn);
      });
      extra.appendChild(sk);
      if(solar && lookCount(id)<SKINS.length) extra.appendChild(el('div','sp-have','More looks: rainbow sparkles in games, all 3 DAILY goals, TROPHIES and ship trips.'));
      const all=MOONS[id]||[];
      if(all.length){
        const list=el('div','pb-facts'); list.appendChild(el('div','sp-label','MOONS'));
        all.forEach((m,i)=>{ const ok=levelOf(id)>=i+2, p=el('p','', ok ? m[2] : '??? (LV '+(i+2)+')'); if(!ok) p.style.color='#667070'; list.appendChild(p); });
        extra.appendChild(list);
      }
      const facts=el('div','pb-facts');
      for(const f of b.facts) facts.appendChild(el('p','',f));
      (LV_FACTS[id]||[]).forEach((f,i)=>{ const ok=levelOf(id)>=FACT_LV[i], p=el('p','', ok ? f : '??? (LV '+FACT_LV[i]+')'); if(!ok) p.style.color='#667070'; facts.appendChild(p); });
      extra.appendChild(facts);
    }
    head.appendChild(growButton(id, renderExtra));
    renderExtra();
    JPI.modal(id===EARTH ? 'MY PLANET' : 'MY SPACE', wrap, ()=>stop());
    paint();
  }
  function openUnknown(id){
    const wrap=el('div','pb-card'), cv=document.createElement('canvas'); cv.style.width=cv.style.height='90px';
    api.lockedIcon(cv, 90); wrap.appendChild(cv);
    const planet = /^p\d$/.test(id) ? +id[1] : -1;
    // 태양계 행성은 망원경으로 못 찾음: 모은 점수 합계로만 생김
    const orionTrip = ORION.some(o=>o.id===id && o.how==='trip');
    const far = FAR.some(f=>f.id===id) || ORION.some(o=>o.id===id && o.how==='scope') || ORI_STARS.some(o=>o.id===id), next = scopeNext(), price = far && next ? SCOPE_COST[scopeLv()-1] : 0;
    if(orionTrip) wrap.appendChild(el('div','pb-fact', 'Deep inside the nebula. Send your ship (LV 10) on a trip to ORION to find it. Each trip finds one.'));
    let close=()=>{};
    if(planet>=0){
      const nm=api.PLANETS[planet].name;
      wrap.appendChild(el('div','pb-fact', 'Bonk two '+nm+(nm.endsWith('s')?'es':'s')+' together in a game to bring '+nm+' here.'));
      wrap.appendChild(el('div','pb-fact', api.UNLOCK[planet]<=1 ? 'You meet it from the first level.' : 'It joins the game at LEVEL '+api.UNLOCK[planet]+'.'));
    }
    if(EXO.some(e=>e.id===id)) wrap.appendChild(el('div','pb-fact', 'A planet of TRAPPIST-1. Send your ship on a trip to TRAPPIST-1 to find it (ship LV 9). Each trip finds one planet.'));
    if(price){
      // 어느 ?를 눌러도 망원경은 가까운 것부터 차례로 찾음
      wrap.appendChild(el('div','pb-fact', 'Something is out there, far away. Upgrade your telescope to find it.'));
      const box=el('div','sp-grow'), b=el('button','sp-buy','TELESCOPE LV '+(scopeLv()+1)+'  ✦ '+price); b.type='button'; b.disabled=dust<price;
      b.addEventListener('click', ()=>{ const n=scopeNext(); if(!n || !spend(price)) return; lv[n.id]=1; store(K.lv, lv); api.sound(880,0.25,'sine',0.16); renderTop(); close(); if(ORION.includes(n)) openOrion(n.id); else if(ORI_STARS.includes(n)) openConstStar(n.id); else openBody(n.id); });
      box.append(el('div','',"Telescope LV "+scopeLv()+". Next find: "+next.name), b, el('div','sp-have', dust<price ? 'You have ✦ '+dust+'. Play to collect '+(price-dust)+' more.' : 'You have ✦ '+dust));
      wrap.appendChild(box);
    }
    close=JPI.modal('???', wrap);
  }
  function shipCanvas(id, css){
    const cv=document.createElement('canvas'), d=Math.min(window.devicePixelRatio||1,2);
    cv.style.width=cv.style.height=css+'px'; cv.width=cv.height=css*d;
    const c=cv.getContext('2d'); c.setTransform(d,0,0,d,css*d/2,css*d/2);
    drawShip(c, id, css*(id==='halley'?0.24:0.4), 0);
    return cv;
  }
  function openShip(id){
    const sh=SHIPS[id], wrap=el('div','pb-card');
    wrap.append(shipCanvas(id,120), el('div','pb-name',sh.name.toUpperCase()), el('div','pb-type',sh.type),
      growButton(id), el('div','pb-size','Caught '+ships[id]+(ships[id]===1?' time':' times')), el('div','pb-fact',sh.fact));
    JPI.modal('MY SPACE', wrap);
  }
  // 도감(PLANET GUIDE) 아래쪽: 우주선 · 왜소행성 · TRAPPIST-1. 아직 못 찾은 것도 이름은 보임 (아주 희귀한 것만 ???)
  function guideSections(){
    const body=b=>({ id:b.id, name:b.name, type:b.type, size:b.size, facts:b.facts, ok:found(b.id),
      paint:(cv,css,spin)=>spin ? api.spinner(cv, b.tier, css, texFor(b, skinOf(b.id))) : (api.planetPainter(cv, b.tier, css, true, texFor(b,0))(0,0), ()=>{}) });
    const ship=id=>{ const sh=SHIPS[id], ok=found(id); return { id, name:sh.rare && !ok ? '???' : sh.name, type:sh.rare && !ok ? 'Very rare' : sh.type, facts:sh.rare && !ok ? [] : [sh.fact], ok, rare:sh.rare,
      paint:(cv,css)=>{ const d=Math.min(window.devicePixelRatio||1,2); cv.width=cv.height=css*d; const c=cv.getContext('2d'); c.setTransform(d,0,0,d,css*d/2,css*d/2); if(sh.rare && !ok){ api.lockedIcon(cv, css); return ()=>{}; } drawShip(c, id, css*(id==='halley'?0.24:0.36), 0); return ()=>{}; } }; };
    const howShip=id=>SHIPS[id].rare ? 'Almost never passes by in a game. Hit it if you see a gold glow!' : id==='halley' ? 'Passes by now and then in a game. Hit it to meet it.' : 'Flies by in a game. Hit it with a planet to meet it.';
    return [
      { title:'SPACECRAFT', items:ALL_IDS.map(ship), how:howShip },
      { title:'DWARF PLANETS', items:FAR.map(body), how:()=>'Upgrade your telescope in MY SPACE (tap a ? at the edge of the solar system). Each level finds the next one.' },
      { title:'TRAPPIST-1', items:EXO.map(body), how:()=>'Collect all 10 planets to open OTHER STARS. Then send your ship (LV 9) on trips to TRAPPIST-1.' },
      { title:'VERY RARE STARS', items:STARS.map(st=>{ const ok=!!lv[st.id]; return { id:st.id, name:ok ? st.name : '???', type:ok ? st.type : 'Very rare', facts:ok ? st.facts : [], ok, rare:true,
        paint:(cv,css)=>{ if(!ok){ api.lockedIcon(cv, css); return ()=>{}; } const d=Math.min(window.devicePixelRatio||1,2); cv.width=cv.height=css*d; const c=cv.getContext('2d'); c.setTransform(d,0,0,d,0,0); drawStar(c, st.id, css/2, css/2, css*0.38, 1); return ()=>{}; } }; }),
        how:()=>'Any ship trip might find one. Long trips find them more often.' },
      { title:'ORION NEBULA', items:ORION.map(o=>{ const ok=found(o.id); return { id:o.id, name:o.name, type:o.type, facts:ok ? o.facts : [], ok,
        paint:(cv,css)=>{ const d=Math.min(window.devicePixelRatio||1,2); cv.width=cv.height=css*d; const c=cv.getContext('2d'); c.setTransform(d,0,0,d,0,0); if(!ok){ api.lockedIcon(cv, css); return ()=>{}; } drawOrionThing(c, o.id, css/2, css/2, css/50, 1); return ()=>{}; } }; }),
        how:id=>ORION.find(o=>o.id===id).how==='scope' ? 'Opens after all of TRAPPIST-1. Then upgrade your telescope to find it.' : 'Opens after all of TRAPPIST-1. Then send your ship (LV 10) on a trip to ORION.' },
      { title:'ORION (STARS)', items:ORI_STARS.map(o=>{ const ok=found(o.id); return { id:o.id, name:o.name, type:o.type, facts:ok ? o.facts : [], ok,
        paint:(cv,css)=>{ const d=Math.min(window.devicePixelRatio||1,2); cv.width=cv.height=css*d; const c=cv.getContext('2d'); c.setTransform(d,0,0,d,0,0); if(!ok){ api.lockedIcon(cv, css); return ()=>{}; }
          const col=CONST_COL[o.id], g=c.createRadialGradient(css/2,css/2,0,css/2,css/2,css*0.4); g.addColorStop(0,'rgba('+col+',0.9)'); g.addColorStop(1,'rgba('+col+',0)'); c.fillStyle=g; c.beginPath(); c.arc(css/2,css/2,css*0.4,0,Math.PI*2); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(css/2,css/2,css*0.07,0,Math.PI*2); c.fill(); return ()=>{}; } }; }),
        how:()=>'Opens after all of TRAPPIST-1. Then upgrade your telescope to find it.' }
    ];
  }
  // 게임 중 처음 잡았을 때 보여 주는 카드
  function shipCard(id, onDone){
    const sh=SHIPS[id], wrap=el('div','pb-card');
    wrap.append(shipCanvas(id,130), el('div','pb-name',sh.name.toUpperCase()), el('div','pb-type',sh.type), el('div','pb-fact',sh.fact));
    const note = sh.rare ? 'VERY RARE! Only a few people ever meet one.' : shipsMet()===1 && !RARE_IDS.some(found) ? 'New in MY SPACE: the HANGAR page. Swipe to see your spacecraft.' : '';
    if(note){ const p=el('div','pb-fact',note); p.style.color='#ffd98a'; wrap.appendChild(p); }
    JPI.modal('NEW DISCOVERY', wrap, onDone, 'CONTINUE');
  }

  // 지구를 누르면: 점수 → 내 행성 키우기
  function openEarth(){
    const wrap=el('div','pb-card'), rows=el('div','sp-rows');
    const set=(b,t,soft)=>{ b.textContent=t; b.className=soft?'soft':''; };
    const add=(label, value, soft)=>{ const r=el('div','sp-row'), b=document.createElement('b'); set(b,value,soft); r.append(el('span','',label), b); rows.appendChild(r); return b; };
    if(PBRank.getName()) add('Player', PBRank.getName());
    const saved=api.loadProgress(), last=load('pb-last',null);
    if(saved) add('Current game', (saved.popped||0)+' · LEVEL '+(saved.level||1));
    else if(last) add('Last game', last.s+' · LEVEL '+last.l);
    else add('Last game','None yet',true);
    add('My best', String(api.record()));
    const online=PBRank.enabled();
    for(const [which,label] of [['week','World rank, this week'],['all','World rank, all time']]){
      const b=add(label, online?'…':'Coming soon', true);
      if(!online) continue;
      const best=PBRank.myBest(which);
      if(!(best>0)){ set(b,'Not ranked yet',true); continue; }
      PBRank.rankOf(which,best).then(r=>set(b,'#'+r.rank,false)).catch(()=>set(b,'Offline',true));
    }
    const b=el('button','pb-back','ABOUT EARTH'); b.type='button';
    let close=()=>{};
    b.addEventListener('click', ()=>{ close(); openBody(EARTH); });
    wrap.append(rows, growButton(EARTH), b);
    close=JPI.modal('MY PLANET', wrap);
  }

  function tap(x, y){
    let best=null, bestD=1e9;
    for(const h of view.hits){ const q=Math.hypot(h.x-x,h.y-y)-h.r; if(q<12 && q<bestD){ best=h; bestD=q; } }
    if(!best) return;
    api.sound(520,0.1,'sine',0.1);
    if(best.kind==='myship') PBShip.panel();
    else if(best.kind==='ship') openShip(best.id);
    else if(best.kind==='shipUnknown'){
      const wrap=el('div','pb-card'), cv=document.createElement('canvas'); cv.style.width=cv.style.height='90px';
      api.lockedIcon(cv, 90); wrap.append(cv, el('div','pb-fact', SHIPS[best.id].rare ? 'Something very rare. It almost never passes by. Keep your eyes open in your games!' : best.id==='halley' ? 'Something rare passes by now and then. Hit it in a game to meet it.' : 'A spacecraft you have not met yet. Hit one when it flies by in a game.'));
      JPI.modal('???', wrap);
    }
    else if(best.kind==='orion'){ if(found(best.id)) openOrion(best.id); else openUnknown(best.id); }
    else if(best.kind==='season') openSeasonStar(best.cid, best.id);
    else if(best.kind==='const'){ if(!found(best.id)) openUnknown(best.id); else if(ORI_STARS.some(o=>o.id===best.id)) openConstStar(best.id); else openOrion(best.id); }
    else if(best.kind==='star'){
      if(lv[best.id]) openStar(best.id);
      else{
        const wrap=el('div','pb-card'), cv=document.createElement('canvas'); cv.style.width=cv.style.height='90px';
        api.lockedIcon(cv, 90); wrap.append(cv, el('div','pb-fact','Something very rare, far away. Any ship trip might find it, and long trips find it more often.'));
        JPI.modal('???', wrap);
      }
    }
    else if(best.id===EARTH) openEarth();
    else if(found(best.id)) openBody(best.id);
    else openUnknown(best.id);
  }

  function open(){
    if(view) return;
    save(); page=0; slide=0;
    renderTop(); $('space').classList.add('on');
    build();
    cancelAnimationFrame(raf); raf=requestAnimationFrame(frame);
  }
  function close(){
    view=null; cancelAnimationFrame(raf); sprites.clear();
    $('space').classList.remove('on'); api.onClose();
  }

  function init(a){
    api=a;
    PBShip.init({ sound:a.sound, dust:()=>dust, spend, found:id=>id==='trappist' || id==='orion' ? worldOpen(id) : found(id), discover, discoverOrion, findStar, findLook:min=>Math.random()<0.05+0.2*Math.min(1,(min||0)/720) ? addLook() : null, earn(n){ earn(n); save(); }, changed:()=>{ if(view) renderTop(); } });
    $('sp-back').addEventListener('click', close);
    $('sp-guide').addEventListener('click', ()=>api.openGuide());
    $('sp-sky').addEventListener('click', ()=>openSky());
    window.addEventListener('resize', ()=>{ if(view) build(); });
    // 밀면 다른 우주, 누르면 선택
    const cv=$('space-cv'); let down=null, moved=false;
    cv.addEventListener('pointerdown', e=>{ down={ x:e.clientX, y:e.clientY }; });
    cv.addEventListener('pointercancel', ()=>{ down=null; });
    cv.addEventListener('pointerup', e=>{
      if(!down || !view) return;
      const dx=e.clientX-down.x, dy=e.clientY-down.y; down=null; moved=Math.hypot(dx,dy)>=14;
      if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)) go(page+(dx<0?1:-1));
    });
    cv.addEventListener('click', e=>{ if(view && !moved && !JPI.isOpen()) tap(e.clientX, e.clientY); moved=false; });
  }

  window.PBSpace = {
    init, open, save, earn, drawShip, shipCard, SHIPS, pickFlyer, guideSections,
    isShip:id=>!!SHIPS[id], isRare:id=>!!(SHIPS[id] && SHIPS[id].rare),
    dust:()=>dust, bonkBonus,
    // 게임 판·발사대에 쓸 행성 그림: 고른 모습(기본이 아니면)
    gameTex:t=>{ const sk=skinOf('p'+t); return sk ? texFor(solarBody(t), sk) : null; },
    addLook, canLook, paintSky, openSky, quizQ,
    // 게임에서 행성 둘레를 도는 위성 색 (키운 LV만큼: LV2부터 하나씩)
    moonCols:t=>(MOONS['p'+t]||[]).slice(0, Math.max(0, levelOf('p'+t)-1)).map(m=>m[1]),
    setTest:v=>{ testNow=v; },
    // 시험 판(low/high)이면 모든 센 별을 열고 지구 쏘기·방어막을 LOW/HIGH 값으로 (저장된 LV은 그대로)
    earthShots:()=>testLv() ? (testLv()===2 ? 3 : 1) : earthShotsAt(levelOf(EARTH)),
    powerStars:()=>testLv() ? ['crab','acen','betel','rigel','belt','trap'].concat(SEASON.map(C=>C.power)) : ['crab','acen','betel','rigel','belt','trap'].filter(id=>!!lv[id]).concat(SEASON.filter(seasonDone).map(C=>C.power)),
    constToday, addConstStar, earthHits:()=>testLv() ? (testLv()===2 ? 3 : 1) : levelOf(EARTH)>=10 ? 3 : 1,
    skyDeco:()=>skyNow().deco, metShips:()=>ALL_IDS.filter(id=>(ships[id]||0)>0),
    stats:()=>({ ships:shipsMet(), rare:RARE_IDS.filter(id=>ships[id]).length, orion:orionFound(), constel:constFound() }), shipBonus, shields:()=>testLv() ? (testLv()===2 ? 2 : 0) : shieldsAt(levelOf(EARTH)),
    // 우주선을 잡음. 처음이면 true
    catchShip(id){ const first=!ships[id]; ships[id]=(ships[id]||0)+1; dirty=true; return first; }
  };
})();

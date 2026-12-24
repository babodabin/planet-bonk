// Planet Bonk — 한국어 화면 (SETTINGS → Language). 2026-12-08
//  게임 코드는 영어 그대로 두고, 화면에 나오는 글자만 바꿈:
//   1) 캔버스에 쓰는 글자(fillText)  2) 화면(DOM)에 들어오는 글자 — 둘 다 여기서 한국어로 바꿔 보여 줌
//  새 영어 문장을 게임에 넣으면 여기(KO 또는 P)에도 한국어를 넣어야 함. 없으면 영어 그대로 보임
(function(){
  let lang='en';
  try{ lang=localStorage.getItem('pb-lang')==='ko' ? 'ko' : 'en'; }catch(e){}
  window.LANG=lang;

  // ───────── 그대로 바꾸는 글 (영어 → 한국어) ─────────
  const KO={
    // 행성 · 천체 이름
    'Moon':'달', 'Mercury':'수성', 'Mars':'화성', 'Venus':'금성', 'Earth':'지구', 'Neptune':'해왕성', 'Uranus':'천왕성',
    'Saturn':'토성', 'Jupiter':'목성', 'Sun':'태양',
    'Sputnik 1':'스푸트니크 1호', 'Apollo 11':'아폴로 11호', 'Voyager 1':'보이저 1호', 'Hubble':'허블', 'Space Station':'우주정거장',
    'James Webb':'제임스 웹', 'Reusable Rocket':'재사용 로켓', "Halley's Comet":'핼리 혜성', 'Mir':'미르', 'Skylab':'스카이랩', 'Oumuamua':'오무아무아',
    'Phobos':'포보스', 'Deimos':'데이모스', 'Triton':'트리톤', 'Titania':'티타니아', 'Miranda':'미란다', 'Titan':'타이탄', 'Rhea':'레아',
    'Enceladus':'엔셀라두스', 'Io':'이오', 'Europa':'유로파', 'Ganymede':'가니메데', 'Callisto':'칼리스토',
    'Ceres':'세레스', 'Pluto':'명왕성', 'Haumea':'하우메아', 'Makemake':'마케마케', 'Eris':'에리스',
    'Crab Nebula':'게 성운', 'Alpha Centauri A & B':'알파 센타우리 A·B',

    // 메뉴 · 버튼
    'START':'시작', 'CONTINUE':'계속하기', 'NEW GAME':'새 게임', 'RETRY':'다시 하기',
    'SEE MY SPACE':'내 우주 보기', 'BACK TO MENU':'메뉴로', 'MY PLANETS':'내 우주', 'MY SPACE':'내 우주', 'MY SPACE !':'내 우주 !',
    'DAILY':'오늘의 목표', 'TROPHIES':'트로피', 'RANKING':'순위', 'SETTINGS':'설정', 'PLANET GUIDE':'행성 도감',
    'NEXT':'다음', 'CLOSE':'닫기', 'HOW TO PLAY':'게임 방법', "WHAT'S NEW":'새로 바뀐 것', 'BACKUP':'기록 지키기',
    'GAME OVER':'게임 끝', 'NEW BEST!':'최고 기록!', 'LEVEL':'레벨', 'SCORE':'점수', 'UNTIL NEXT LEVEL':'다음 레벨까지',
    'NEW DISCOVERY':'새로 발견', 'TROPHY!':'트로피!', 'DAILY GOALS':'오늘의 목표', 'DONE':'완료', 'MY PLANET':'내 행성',
    'MY SHIP':'내 우주선', '???':'???', '◀ ALL':'◀ 전체', '◀ ALL PLANETS':'◀ 모든 행성', 'ABOUT EARTH':'지구 알아보기',

    // 설정
    'Music':'배경음악', 'Sound effects':'효과음', 'Vibration':'진동', 'Explain new planets':'새 행성 설명',
    'Volume':'소리 크기', 'LOW':'작게', 'MID':'보통', 'HIGH':'크게', 'ON':'켜짐', 'OFF':'꺼짐', 'Not supported':'지원 안 됨',
    'Language':'언어 (Language)',

    // 게임 중 알림
    'SHIELD!  NONE LEFT':'방어막!  이제 없음', 'INCOMING PLANET':'행성이 떨어져요', 'SOLAR FLARE!':'태양 폭풍!',
    '+ SPACE JUNK':'+ 우주 쓰레기', '+ BLACK HOLE':'+ 블랙홀', 'BLACK HOLE MOVED':'블랙홀이 옮겨 감', '+ ASTEROIDS':'+ 우주돌',
    'MORE ASTEROIDS':'우주돌이 더 많아짐', '+ SOLAR FLARES':'+ 태양 폭풍', 'THE SUN BURNS IT UP!':'태양이 태워 버렸어요!',
    'THE SUN BEAT THE BLACK HOLE!':'태양이 블랙홀을 없앴어요!', 'BLACK HOLE GONE!':'블랙홀이 사라졌어요!',
    'Difficulty (next game)':'난이도 (다음 판부터)', 'EASY':'쉬움', 'HARD':'어려움', 'VERY HARD':'아주 어려움',
    'TOO SOFT — BONK HARDER!':'너무 약해요 — 더 세게!', 'MOONS VANISH!':'달끼리 사라짐!', 'Two moons bonked hard are gone':'달 두 개를 세게 박치기하면 사라져요',
    'BONK! SMALLER!':'박치기! 작아짐!', 'Same planets hit hard both shrink':'같은 행성을 세게 맞히면 둘 다 작아져요',
    'A SOFT TOUCH DOES NOTHING':'살짝 닿으면 아무 일도 없어요', 'Aim close to the launcher = soft shot':'발사대 가까이 겨누면 = 약하게',
    'BONK HARD: BOTH SHRINK!':'세게 박치기: 둘 다 작아짐!', 'Aim far from the launcher = hard shot':'발사대에서 멀리 겨누면 = 세게',
    'TWO MOONS? THEY VANISH!':'달 두 개? 사라져요!', 'Do not let planets fall past the bottom':'행성이 맨 아래로 빠지지 않게 하세요',
    'SHIELD':'방어막',
    'Tip: break junk with hard hits. Saturn and bigger break it too.':'도움말: 쓰레기는 세게 맞혀서 부수세요. 토성보다 큰 행성도 부숴요.',
    'Tip: shrink the lowest planets first. Bonks also weaken the pull.':'도움말: 가장 아래 행성부터 작게 만드세요. 박치기하면 덜 당겨져요.',
    'Tip: too hard! Your shot bounced back out. Try a softer one.':'도움말: 너무 셌어요! 쏜 행성이 튕겨 나와 빠졌어요. 조금 약하게 쏴 보세요.',
    'Game over if a planet falls all the way past the bottom. A red ring means danger. Blue dots at the bottom left are shields: each one saves you once.':'행성이 맨 아래로 완전히 빠지면 게임이 끝나요. 빨간 고리는 위험 표시예요. 왼쪽 아래 파란 점은 방어막이에요: 하나가 한 번씩 막아 줘요.',
    'Every shrink counts down to the next LEVEL. Bigger planets join at later levels. New planets also drop in from the top.':'행성을 작게 만들 때마다 다음 레벨이 가까워져요. 레벨이 오를수록 큰 행성이 나와요. 위에서 새 행성도 떨어져요.',
    'Every bonk weakens the next pull a little.':'박치기할 때마다 다음번에 조금 덜 당겨져요.',
    'Bonk two of a planet to bring it to MY SPACE. Sometimes two big planets visit early, side by side: push them together to keep them.':'같은 행성 두 개를 박치기하면 그 행성이 내 우주로 와요. 가끔 큰 행성 둘이 나란히 일찍 찾아와요: 서로 부딪히게 밀면 내 것이 돼요.',
    'TAP TO SKIP':'눌러서 건너뛰기', 'NOW YOU TRY!':'이제 해 보세요!', 'More tips: SETTINGS → HOW TO PLAY':'더 알아보기: 설정 → 게임 방법',

    // 게임 방법
    'Drag to aim, then let go. After every shot, gravity pulls the planets down (light ones faster), more at higher levels. Choose EASY, HARD or VERY HARD in SETTINGS.':'끌어서 겨누고 손을 떼면 쏴요. 한 번 쏠 때마다 중력이 행성들을 아래로 당겨요(가벼운 행성이 더 빨리). 레벨이 오를수록 세게 당겨요. 설정에서 쉬움, 어려움, 아주 어려움을 고를 수 있어요.',
    'Bonk two of the same planet HARD and both shrink one size. Two Moons vanish.':'같은 행성 두 개를 세게 박치기하면 둘 다 한 단계 작아져요. 달 두 개는 사라져요.',
    'Size order: Moon < Mercury < Mars < Venus < Earth < Neptune < Uranus < Saturn < Jupiter < Sun.':'크기 순서: 달 < 수성 < 화성 < 금성 < 지구 < 해왕성 < 천왕성 < 토성 < 목성 < 태양',
    'Every shrink counts down to the next LEVEL. Bigger planets join at later levels.':'행성을 작게 만들 때마다 다음 레벨이 가까워져요. 레벨이 오를수록 큰 행성이 나와요.',
    'Bonk two of a planet to bring it to MY SPACE.':'같은 행성 두 개를 박치기하면 그 행성이 내 우주로 와요.',
    'Hit Stardust sparkles and passing spacecraft to collect them. Spend Stardust in MY SPACE.':'반짝이는 별가루와 지나가는 우주선을 맞혀서 모으세요. 별가루는 내 우주에서 써요.',
    'Later levels bring drifting space junk (break it with hard hits), asteroids, black holes (hit the middle 3 times) and solar flares.':'높은 레벨에는 떠다니는 우주 쓰레기(세게 맞혀서 부수세요), 우주돌, 블랙홀(가운데를 3번 맞히면 사라져요), 태양 폭풍이 나와요.',
    'The Sun burns up junk and asteroids, and beats a black hole in one go.':'태양은 쓰레기와 우주돌을 태우고, 블랙홀도 한 번에 없애요.',
    'DAILY goals and TROPHIES give extra Stardust.':'오늘의 목표와 트로피를 이루면 별가루를 더 받아요.',

    // 행성 카드 · 도감
    "Earth's moon · not a planet":'지구의 위성 · 행성이 아님', 'About 1/4 as wide as Earth':'지구 지름의 약 1/4',
    'About half as wide as Earth':'지구 지름의 약 절반', 'Almost as wide as Earth':'지구와 거의 같은 크기',
    'Our home: the yardstick for this guide':'우리 집: 이 도감의 크기 기준', 'A star · not a planet':'별 · 행성이 아님',
    'The same side of the Moon always faces Earth.':'달은 늘 같은 쪽만 지구를 향해요.',
    'Twelve astronauts walked on the Moon between 1969 and 1972.':'1969년부터 1972년까지 우주비행사 12명이 달 위를 걸었어요.',
    'The Moon drifts about 4 cm farther from Earth every year.':'달은 해마다 지구에서 약 4cm씩 멀어져요.',
    'Mercury is the smallest planet and the closest to the Sun.':'수성은 가장 작은 행성이고, 태양에 가장 가까워요.',
    'A year on Mercury lasts only 88 Earth days.':'수성의 1년은 지구 날짜로 88일밖에 안 돼요.',
    'Mercury has no moons.':'수성에는 위성이 없어요.',
    'Mars looks red because its dust is full of rust (iron oxide).':'화성이 붉은 것은 흙먼지에 녹(산화철)이 가득하기 때문이에요.',
    'Mars has the tallest volcano in the solar system, Olympus Mons.':'화성에는 태양계에서 가장 높은 화산, 올림포스 산이 있어요.',
    'Mars has two small moons, Phobos and Deimos.':'화성에는 작은 위성 두 개, 포보스와 데이모스가 있어요.',
    'Venus is the hottest planet: its thick clouds trap heat like a blanket.':'금성은 가장 뜨거운 행성이에요. 두꺼운 구름이 이불처럼 열을 가둬요.',
    'A day on Venus is longer than its year.':'금성은 하루가 1년보다 길어요.',
    'Venus spins the opposite way to most planets.':'금성은 다른 행성들과 반대 방향으로 돌아요.',
    'Earth is the only planet known to have life.':'지구는 생명이 있다고 알려진 유일한 행성이에요.',
    'About 71% of Earth is covered by water.':'지구 표면의 약 71%는 물로 덮여 있어요.',
    'Earth is the only planet not named after a god.':'지구는 (영어 이름이) 신의 이름을 따지 않은 유일한 행성이에요.',
    'Neptune is the farthest planet from the Sun.':'해왕성은 태양에서 가장 먼 행성이에요.',
    'Neptune has the fastest winds in the solar system: over 2,000 km/h.':'해왕성에는 태양계에서 가장 빠른 바람이 불어요. 시속 2,000km가 넘어요.',
    'One trip around the Sun takes Neptune about 165 Earth years.':'해왕성이 태양을 한 바퀴 도는 데 약 165년(지구 시간)이 걸려요.',
    'Uranus spins on its side, tipped over by about 98 degrees.':'천왕성은 약 98도 기울어져서 옆으로 누운 채 돌아요.',
    'Uranus was the first planet found with a telescope, in 1781.':'천왕성은 1781년에 망원경으로 처음 찾은 행성이에요.',
    'Uranus has 13 faint rings.':'천왕성에는 희미한 고리가 13개 있어요.',
    "Saturn's rings are made mostly of chunks of ice.":'토성의 고리는 대부분 얼음 덩어리로 되어 있어요.',
    'Saturn is so light for its size that it would float in a giant bathtub.':'토성은 크기에 비해 아주 가벼워서, 거대한 욕조에 넣으면 물에 뜰 거예요.',
    'Saturn has more known moons than any other planet.':'토성은 알려진 위성이 가장 많은 행성이에요.',
    'Jupiter is the biggest planet: more than twice as heavy as all the others combined.':'목성은 가장 큰 행성이에요. 다른 행성을 모두 합친 것보다 두 배 넘게 무거워요.',
    "Jupiter's Great Red Spot is a storm wider than Earth.":'목성의 대적점은 지구보다 넓은 폭풍이에요.',
    'A day on Jupiter lasts less than 10 hours.':'목성의 하루는 10시간도 안 돼요.',
    'The Sun holds over 99.8% of all the mass in the solar system.':'태양계 전체 무게의 99.8% 넘게가 태양에 있어요.',
    'Sunlight takes about 8 minutes to reach Earth.':'햇빛이 지구까지 오는 데 약 8분이 걸려요.',
    'The Sun is made mostly of hydrogen and helium.':'태양은 대부분 수소와 헬륨으로 되어 있어요.',
    '✓ In MY SPACE':'✓ 내 우주에 있음',
    'Bonk two in a game to bring it to MY SPACE.':'게임에서 두 개를 박치기하면 내 우주로 와요.',
    'Planets: smallest to biggest. Bonk two of a planet in a game to bring it to MY SPACE. Not to scale. Scroll down for spacecraft and more.':'행성은 작은 것부터 큰 것 순서예요. 게임에서 같은 행성 두 개를 박치기하면 내 우주로 와요. 크기 비율은 실제와 달라요. 아래로 내리면 우주선 등도 있어요.',
    'Play a game to discover this one.':'게임을 하면 만날 수 있어요.',

    // 우주선 · 왜소행성 · 다른 별
    'First satellite · 1957':'최초의 인공위성 · 1957',
    'Sputnik 1 was the first satellite people ever put into orbit.':'스푸트니크 1호는 사람이 처음으로 궤도에 올린 인공위성이에요.',
    'Crewed Moon mission · 1969':'사람이 탄 달 탐사 · 1969',
    'Apollo 11 carried the first people to walk on the Moon.':'아폴로 11호는 처음으로 달을 걸은 사람들을 태우고 갔어요.',
    'Space probe · 1977':'우주 탐사선 · 1977',
    'Voyager 1 is farther from Earth than anything else people have made.':'보이저 1호는 사람이 만든 것 중 지구에서 가장 멀리 있어요.',
    'Space telescope · 1990':'우주 망원경 · 1990', 'Space telescope · 2021':'우주 망원경 · 2021',
    'Hubble has photographed space from Earth orbit since 1990.':'허블은 1990년부터 지구 궤도에서 우주를 찍고 있어요.',
    'International Space Station':'국제우주정거장',
    'People have lived on the International Space Station without a break since 2000.':'2000년부터 국제우주정거장에는 쉬지 않고 사람이 살고 있어요.',
    'The James Webb telescope works about 1.5 million km away from Earth.':'제임스 웹 망원경은 지구에서 약 150만 km 떨어진 곳에서 일해요.',
    'Modern rocket':'요즘 로켓',
    'A reusable rocket can land its booster and fly it again.':'재사용 로켓은 추진체를 다시 내려앉혀서 또 쓸 수 있어요.',
    'Comet':'혜성',
    "Halley's Comet comes back about every 76 years. Next time: 2061.":'핼리 혜성은 약 76년마다 돌아와요. 다음은 2061년이에요.',
    'Old space station · 1986–2001':'옛 우주정거장 · 1986–2001', 'Old space station · 1973–1979':'옛 우주정거장 · 1973–1979',
    'Mir circled Earth for 15 years. People lived on it, and in 2001 it came down into the Pacific Ocean.':'미르는 15년 동안 지구를 돌았어요. 사람이 살았고, 2001년에 태평양으로 떨어졌어요.',
    'Skylab was the first American space station. It fell back to Earth in 1979.':'스카이랩은 미국의 첫 우주정거장이에요. 1979년에 지구로 떨어졌어요.',
    'Visitor from another star · 2017':'다른 별에서 온 손님 · 2017',
    'Oumuamua was the first object ever seen passing through our solar system from another star.':'오무아무아는 다른 별에서 와서 태양계를 지나가는 것이 처음 발견된 천체예요.',
    'Phobos is slowly moving closer to Mars.':'포보스는 화성에 조금씩 가까워지고 있어요.',
    'Deimos is the smaller of the two moons of Mars.':'데이모스는 화성의 두 위성 중 작은 쪽이에요.',
    'Triton orbits Neptune backwards.':'트리톤은 해왕성을 거꾸로 돌아요.',
    'Titania is the largest moon of Uranus.':'티타니아는 천왕성의 가장 큰 위성이에요.',
    'Miranda has some of the tallest cliffs known.':'미란다에는 알려진 것 중 가장 높은 절벽들이 있어요.',
    'Titan has a thick atmosphere.':'타이탄에는 두꺼운 대기가 있어요.',
    "Rhea is Saturn's second-largest moon.":'레아는 토성에서 두 번째로 큰 위성이에요.',
    'Enceladus sprays water ice into space.':'엔셀라두스는 얼음물을 우주로 뿜어내요.',
    'Io is the most volcanic world we know.':'이오는 우리가 아는 곳 중 화산이 가장 많은 곳이에요.',
    'Europa probably hides an ocean under its ice.':'유로파의 얼음 아래에는 바다가 숨어 있을 거예요.',
    'Ganymede is the largest moon in the solar system.':'가니메데는 태양계에서 가장 큰 위성이에요.',
    'Callisto is covered in craters.':'칼리스토는 크레이터로 뒤덮여 있어요.',
    'Dwarf planet':'왜소행성',
    'Ceres is the biggest object in the asteroid belt between Mars and Jupiter.':'세레스는 화성과 목성 사이 소행성대에서 가장 큰 천체예요.',
    'It was the first one found, in 1801.':'1801년에 그곳에서 처음 발견됐어요.',
    'Pluto has a heart-shaped plain of ice.':'명왕성에는 하트 모양의 얼음 평원이 있어요.',
    'One trip around the Sun takes Pluto about 248 Earth years.':'명왕성이 태양을 한 바퀴 도는 데 약 248년(지구 시간)이 걸려요.',
    'Haumea spins so fast that it is shaped like an egg.':'하우메아는 너무 빨리 돌아서 달걀 모양이 됐어요.',
    'Makemake is one of the brightest objects beyond Neptune.':'마케마케는 해왕성 너머에서 가장 밝은 천체 중 하나예요.',
    'Finding Eris in 2005 led to the new group called dwarf planets.':'2005년에 에리스를 찾으면서 왜소행성이라는 새 무리가 생겼어요.',
    'Its real colors are unknown. This look is imaginary.':'진짜 색은 아무도 몰라요. 이 모습은 상상한 거예요.',
    'What is left of an exploded star':'폭발한 별이 남긴 것',
    'People saw this star explode in the year 1054. For weeks it was bright enough to see in the daytime.':'사람들은 1054년에 이 별이 폭발하는 것을 봤어요. 몇 주 동안 낮에도 보일 만큼 밝았어요.',
    'In its middle, a tiny dead star spins about 30 times every second.':'가운데에서는 아주 작은 죽은 별이 1초에 약 30번 돌아요.',
    'Twin stars · about 4.4 light-years away':'쌍둥이 별 · 약 4.4광년 거리',
    'Two suns that circle each other once every 80 years.':'두 태양이 80년에 한 번씩 서로를 돌아요.',
    'They are the closest stars to our Sun that you can see without a telescope.':'망원경 없이 볼 수 있는 별 중 태양에서 가장 가까워요.',
    // LV마다 알게 되는 행성 사실 (v1.26)
    "The Moon is about 384,000 km away from Earth.":"달은 지구에서 약 38만 4천 km 떨어져 있어요.",
    "The Moon has no air, so there is no wind, and footprints there can last for millions of years.":"달에는 공기가 없어서 바람도 없어요. 그래서 발자국이 수백만 년 동안 남을 수 있어요.",
    "The Moon's pull causes most of the ocean tides on Earth.":"지구 바다의 밀물과 썰물은 대부분 달이 당기는 힘 때문이에요.",
    "Scientists think the Moon formed from pieces thrown out when a huge object hit the young Earth.":"과학자들은 아주 큰 천체가 어린 지구에 부딪혔을 때 튀어 나간 조각들이 모여 달이 되었다고 생각해요.",
    "From one sunrise to the next, a day on the Moon lasts about 29.5 Earth days.":"달에서 해가 뜨고 다시 뜰 때까지 지구 날짜로 약 29.5일이 걸려요.",
    "Mercury moves around the Sun faster than any other planet: about 47 km every second.":"수성은 어느 행성보다 빨리 태양을 돌아요. 1초에 약 47km를 가요.",
    "Days on Mercury reach about 430°C, and nights fall to about −180°C.":"수성의 낮은 약 430°C까지 올라가고, 밤은 약 −180°C까지 내려가요.",
    "Mercury has almost no air to hold its heat.":"수성에는 열을 붙잡아 줄 공기가 거의 없어요.",
    "Even so close to the Sun, there may be ice in craters at its poles that are always in shadow.":"태양과 그렇게 가까운데도, 늘 그늘진 극지방 크레이터 안에는 얼음이 있을 수 있어요.",
    "From sunrise to sunrise, one day on Mercury lasts about 176 Earth days.":"수성에서 해가 뜨고 다시 뜰 때까지 지구 날짜로 약 176일이 걸려요.",
    "A day on Mars is a little longer than ours: about 24 hours and 40 minutes.":"화성의 하루는 우리보다 조금 길어요. 약 24시간 40분이에요.",
    "Mars has the biggest canyon in the solar system, Valles Marineris.":"화성에는 태양계에서 가장 큰 협곡, 마리너스 협곡이 있어요.",
    "Mars is tilted like Earth, so it has seasons too.":"화성도 지구처럼 기울어져 있어서 계절이 있어요.",
    "Gravity on Mars is only about 38% of Earth's.":"화성의 중력은 지구의 약 38%밖에 안 돼요.",
    "Robots have been driving on Mars since 1997.":"1997년부터 로봇들이 화성 위를 달리고 있어요.",
    "Venus is the brightest planet in our night sky.":"금성은 밤하늘에서 가장 밝게 보이는 행성이에요.",
    "The air on Venus is so heavy that standing there would feel like being 900 m deep in the ocean.":"금성의 공기는 아주 무거워서, 그곳에 서 있으면 바닷속 900m 깊이에 있는 것 같아요.",
    "The ground on Venus is about 465°C: hot enough to melt lead.":"금성의 땅은 약 465°C예요. 납이 녹을 만큼 뜨거워요.",
    "Venus has no moons.":"금성에는 위성이 없어요.",
    "The clouds of Venus are made of sulfuric acid.":"금성의 구름은 황산으로 되어 있어요.",
    "Earth is the densest planet in the solar system.":"지구는 태양계에서 가장 밀도가 높은(꽉 찬) 행성이에요.",
    "Earth's magnetic field protects us from harmful particles from the Sun.":"지구의 자기장은 태양에서 오는 해로운 알갱이들로부터 우리를 지켜 줘요.",
    "Earth is about 4.5 billion years old.":"지구는 약 45억 살이에요.",
    "The highest point on Earth, Mount Everest, is about 8,849 m tall.":"지구에서 가장 높은 곳, 에베레스트산은 높이가 약 8,849m예요.",
    "Earth travels around the Sun at about 30 km every second.":"지구는 1초에 약 30km씩 태양 둘레를 돌아요.",
    "Neptune was found in 1846 by using math, before anyone saw it.":"해왕성은 1846년, 누가 보기도 전에 수학 계산으로 먼저 찾았어요.",
    "Neptune is blue because of methane gas in its air.":"해왕성이 파란 것은 공기 속 메테인 가스 때문이에요.",
    "Only one spacecraft has visited Neptune: Voyager 2, in 1989.":"해왕성에 가 본 우주선은 1989년의 보이저 2호 하나뿐이에요.",
    "Neptune has faint, dark rings.":"해왕성에는 희미하고 어두운 고리가 있어요.",
    "Neptune gives off more heat than it gets from the Sun.":"해왕성은 태양에서 받는 것보다 더 많은 열을 내보내요.",
    "Because Uranus is tipped over, each pole gets about 42 years of sunlight, then 42 years of darkness.":"천왕성은 누워 있어서, 극지방은 약 42년 동안 낮이고 그다음 42년 동안 밤이에요.",
    "The air of Uranus can get as cold as about −224°C, the coldest of any planet.":"천왕성의 공기는 약 −224°C까지 내려가요. 행성 중 가장 추워요.",
    "Uranus is blue-green because of methane gas.":"천왕성이 청록색인 것은 메테인 가스 때문이에요.",
    "Only Voyager 2 has visited Uranus, in 1986.":"천왕성에 가 본 것은 1986년의 보이저 2호뿐이에요.",
    "One trip around the Sun takes Uranus about 84 Earth years.":"천왕성이 태양을 한 바퀴 도는 데 약 84년(지구 시간)이 걸려요.",
    "Saturn's rings are very wide, but in many places only about 10 m thick.":"토성의 고리는 아주 넓지만, 두께는 많은 곳에서 약 10m밖에 안 돼요.",
    "Winds on Saturn can blow at about 1,800 km/h.":"토성의 바람은 시속 약 1,800km로 불 수 있어요.",
    "At Saturn's north pole there is a giant six-sided storm.":"토성의 북극에는 거대한 육각형 모양의 폭풍이 있어요.",
    "A day on Saturn lasts only about 10.5 hours.":"토성의 하루는 약 10시간 30분밖에 안 돼요.",
    "The Cassini spacecraft studied Saturn for 13 years, until 2017.":"카시니 우주선은 2017년까지 13년 동안 토성을 살펴봤어요.",
    "Jupiter has more than 90 known moons.":"목성에는 알려진 위성이 90개가 넘어요.",
    "Jupiter has faint rings that are hard to see.":"목성에도 잘 안 보이는 희미한 고리가 있어요.",
    "Jupiter's magnetic field is the strongest of all the planets.":"목성의 자기장은 모든 행성 중 가장 강해요.",
    "More than 1,300 Earths could fit inside Jupiter.":"목성 안에는 지구가 1,300개 넘게 들어갈 수 있어요.",
    "Jupiter is made mostly of hydrogen and helium, like the Sun.":"목성은 태양처럼 대부분 수소와 헬륨으로 되어 있어요.",
    "The Sun is about 4.6 billion years old.":"태양은 약 46억 살이에요.",
    "The surface of the Sun is about 5,500°C.":"태양의 표면은 약 5,500°C예요.",
    "About 1.3 million Earths could fit inside the Sun.":"태양 안에는 지구가 약 130만 개 들어갈 수 있어요.",
    "The Sun spins too: about once every 27 days.":"태양도 돌아요. 약 27일에 한 바퀴예요.",
    "In about 5 billion years, the Sun will swell into a red giant.":"약 50억 년 뒤 태양은 부풀어 올라 붉은 거성이 될 거예요.",
    // 오리온 성운 (v1.27)
    "Betelgeuse":"베텔게우스",
    "Rigel":"리겔",
    "Orion's Belt":"오리온 벨트",
    "Horsehead Nebula":"말머리 성운",
    "Trapezium":"트라페지움",
    "Baby solar systems":"아기 태양계",
    "ORION NEBULA":"오리온 성운",
    "ORION":"오리온",
    "Red supergiant star · about 550 light-years away":"빨간 초거성 · 약 550광년 거리",
    "Betelgeuse is so big that, in place of our Sun, it would reach past the orbit of Mars.":"베텔게우스는 아주 커서, 태양 자리에 놓으면 화성 궤도보다 더 멀리까지 닿아요.",
    "One day it will explode as a supernova.":"언젠가 초신성으로 폭발할 거예요.",
    "Blue supergiant star · about 860 light-years away":"파란 초거성 · 약 860광년 거리",
    "Rigel shines tens of thousands of times brighter than our Sun.":"리겔은 태양보다 수만 배 밝게 빛나요.",
    "It is usually the brightest star in Orion.":"보통 오리온자리에서 가장 밝은 별이에요.",
    "Three stars in a row":"한 줄로 선 별 세 개",
    "Its three stars are called Alnitak, Alnilam and Mintaka.":"세 별의 이름은 알니탁, 알닐람, 민타카예요.",
    "They are easy to find in the winter night sky.":"겨울 밤하늘에서 쉽게 찾을 수 있어요.",
    "Dark cloud of dust · about 1,400 light-years away":"어두운 먼지 구름 · 약 1,400광년 거리",
    "It is a thick cloud of dust shaped like a horse head.":"말 머리 모양의 두꺼운 먼지 구름이에요.",
    "Glowing gas behind it makes its dark shape stand out.":"뒤에서 빛나는 가스 덕분에 어두운 모양이 또렷하게 보여요.",
    "Four young stars in the middle of the nebula":"성운 한가운데의 젊은 별 네 개",
    "These young, hot stars light up the whole Orion Nebula.":"이 젊고 뜨거운 별들이 오리온 성운 전체를 밝혀요.",
    "They are only about 300,000 years old: babies, for stars.":"태어난 지 약 30만 년밖에 안 됐어요. 별로 치면 아기예요.",
    "Disks of dust around new stars":"새 별을 도는 먼지 원반",
    "Many new stars in Orion have flat disks of gas and dust around them.":"오리온의 새 별들 중 많은 별 둘레에 납작한 가스·먼지 원반이 있어요.",
    "Planets may form in them, like Earth once did around our Sun.":"지구가 옛날 태양 둘레에서 생겼듯이, 그 안에서 행성이 생길 수 있어요.",
    "A cloud where new stars are born, about 1,300 light-years away. Find its stars with your telescope and your ship.":"새 별이 태어나는 구름이에요. 약 1,300광년 떨어져 있어요. 망원경과 우주선으로 그 안의 별들을 찾아보세요.",
    "Deep inside the nebula. Send your ship (LV 10) on a trip to ORION to find it. Each trip finds one.":"성운 깊은 곳에 있어요. 우주선(LV 10)을 오리온으로 탐험 보내면 찾을 수 있어요. 한 번 다녀올 때마다 하나씩 찾아요.",
    "Opens after all of TRAPPIST-1. Then upgrade your telescope to find it.":"TRAPPIST-1을 다 찾으면 열려요. 그다음 망원경을 업그레이드하면 찾을 수 있어요.",
    "Opens after all of TRAPPIST-1. Then send your ship (LV 10) on a trip to ORION.":"TRAPPIST-1을 다 찾으면 열려요. 그다음 우주선(LV 10)을 오리온으로 탐험 보내세요.",
    "Find everything in the Orion Nebula":"오리온 성운의 6가지 모두 찾기",
    "???  (a nebula)":"???  (성운)",
    'VERY RARE! Found on a ship trip.':'아주 희귀해요! 우주선 탐험에서 찾았어요.',
    'SOLAR SYSTEM':'태양계', 'HANGAR':'격납고', 'OTHER STARS':'다른 별',
    'Your ship and the spacecraft you have met. Tap your ship to upgrade it or send it on a trip.':'내 우주선과 만난 우주선들이에요. 내 우주선을 누르면 업그레이드하거나 탐험을 보낼 수 있어요.',
    'TRAPPIST-1: a real star with seven planets, about 40 light-years away. Send your ship there to find them.':'TRAPPIST-1: 행성 일곱 개를 가진 진짜 별이에요. 약 40광년 떨어져 있어요. 우주선을 보내 행성을 찾아요.',
    'All planets are here. Tap them to grow them.':'행성이 모두 모였어요. 눌러서 키워 보세요.',
    'MY SKY':'내 하늘', 'BACKGROUND':'배경', 'DECORATIONS':'꾸미기',
    'DEEP SPACE':'깊은 우주', 'PURPLE NEBULA':'보라 성운', 'MILKY WAY':'은하수', 'RED SUN':'붉은 태양', 'GALAXY CORE':'은하 중심',
    'TWINKLING STARS':'반짝이는 별', 'SHOOTING STARS':'별똥별', 'BLACK HOLE':'블랙홀',
    'The background of your games. Grow MY SKY with Stardust to open more backgrounds and decorations.':'게임 배경이에요. 별가루로 내 하늘을 키우면 배경과 꾸미기가 더 열려요.',
    'MY EARTH':'내 지구',
    'TEST GAME':'시험 판', 'NOTHING HERE COUNTS: NO RECORD, STARDUST OR TROPHIES':'기록·별가루·트로피에 안 들어가는 판이에요', 'TEST GAME · NOT COUNTED':'시험 판 · 기록에 안 들어가요',
    "Capricorn":"염소자리",
    "CAPRICORN":"염소자리",
    "CAPRICORN!  GOAT CLIMB":"염소자리!  산양 오르기",
    "Deneb Algedi":"데네브 알게디",
    "Algedi":"알게디",
    "Dabih":"다비흐",
    "Nashira":"나시라",
    "Zeta Capricorni":"염소자리 제타",
    "Omega Capricorni":"염소자리 오메가",
    "Brightest star of Capricorn · about 39 light-years away":"염소자리에서 가장 밝은 별 · 약 39광년 떨어짐",
    "Tip of the horn · about 100 light-years away":"뿔 끝 · 약 100광년 떨어짐",
    "Head of the goat · about 390 light-years away":"염소의 머리 · 약 390광년 떨어짐",
    "Near the tail · about 135 light-years away":"꼬리 가까이 · 약 135광년 떨어짐",
    "Belly of the goat · about 390 light-years away":"염소의 배 · 약 390광년 떨어짐",
    "Lowest corner · about 550 light-years away":"가장 아래 모서리 · 약 550광년 떨어짐",
    "Its name means \"tail of the goat\".":"이름의 뜻은 \"염소의 꼬리\"예요.",
    "It is two stars that take turns passing in front of each other.":"사실은 별 두 개가 번갈아 서로의 앞을 지나가요.",
    "Look closely and you see two stars side by side. They only look close: the other one is about 7 times farther away.":"자세히 보면 별 두 개가 나란히 보여요. 가까워 보이기만 하고, 다른 하나는 약 7배나 더 멀리 있어요.",
    "It looks like one star, but it is really a family of at least five.":"별 하나처럼 보이지만, 사실은 적어도 다섯 개가 모인 별 가족이에요.",
    "Its old Arabic name is about good luck.":"옛 아랍 이름은 행운과 관련이 있어요.",
    "A tiny white dwarf, the core of a dead star, travels with it.":"죽은 별의 속인 작은 백색 왜성이 함께 다녀요.",
    "This orange giant is faint. You need a very dark sky to see it.":"어두워 보이는 주황색 거성이에요. 아주 깜깜한 곳에서만 보여요.",
    "Capricorn, the sea goat: the star sign for birthdays from December 22 to January 19. In those days, hit the blue star sparkle in games to find its stars: one a day. Then it sits behind the Sun, so look for it on September evenings.":"염소자리(바다염소): 12월 22일~1월 19일 생일 별자리예요. 이 기간에 게임에서 파란 별자리 반짝이를 맞히면 별을 찾아요: 하루에 하나씩. 이때는 태양 쪽에 있어서 밤에는 안 보이고, 9월 저녁에 잘 보여요.",
    "Power shot in games: GOAT CLIMB. The sea goat leaps up from planet to planet and shrinks the 3 biggest planets, one after another. Once a game.":"게임에서 센 별로 쏠 수 있어요: 산양 오르기. 바다염소가 행성을 밟고 뛰어오르며 가장 큰 행성 3개를 차례로 작게 해요. 판마다 1번.",
    'SHIELD!':'방어막!', 'EACH SHIELD SAVES YOU FROM ONE FALLING PLANET':'방어막 하나가 빠지는 행성 하나를 막아 줘요',
    'Test mode (next game)':'시험 모드 (다음 판부터)', 'SKILLS LOW':'스킬 낮게', 'SKILLS HIGH':'스킬 높게',
    "TAURUS":"황소자리",
    "Taurus":"황소자리",
    "TAURUS!  BULL CHARGE":"황소자리!  황소 돌진",
    "Pleiades":"플레이아데스(좀생이별)",
    "Aldebaran":"알데바란",
    "Ain":"아인",
    "Prima Hyadum":"프리마 히아둠",
    "Elnath":"엘나트",
    "Tianguan":"톈관",
    "Star cluster on the shoulder · about 440 light-years away":"어깨의 별 무리 · 약 440광년 떨어짐",
    "Orange giant star · about 65 light-years away":"주황색 거성 · 약 65광년 떨어짐",
    "Giant star · about 150 light-years away":"거성 · 약 150광년 떨어짐",
    "Tip of the V · about 150 light-years away":"V자의 끝 · 약 150광년 떨어짐",
    "Tip of one horn · about 130 light-years away":"한쪽 뿔 끝 · 약 130광년 떨어짐",
    "Tip of the other horn · about 440 light-years away":"다른 쪽 뿔 끝 · 약 440광년 떨어짐",
    "The Seven Sisters: a group of young blue stars. Most people can see 6 or 7 of them.":"일곱 자매라고도 불리는 젊고 파란 별 무리예요. 맨눈으로 6~7개가 보여요. 우리나라에서는 좀생이별이라고 불렀어요.",
    "The bright orange eye of the bull. It is about 44 times wider than our Sun.":"황소의 밝은 주황색 눈이에요. 태양보다 약 44배 커요.",
    "Its name means \"eye\". A giant planet circles it.":"이름의 뜻은 \"눈\"이에요. 큰 행성 하나가 이 별 둘레를 돌아요.",
    "The V-shaped face is the Hyades, the closest star cluster to us.":"V자 모양 얼굴은 히아데스 별 무리예요. 우리와 가장 가까운 별 무리예요.",
    "Its name means \"the butting one\", like a bull pushing with its horns.":"이름의 뜻은 \"뿔로 들이받는 것\"이에요. 황소가 뿔로 미는 것처럼요.",
    "The Crab Nebula is right next to it in the sky.":"하늘에서 바로 옆에 게 성운이 있어요.",
    "Taurus, the bull: the star sign for birthdays from April 20 to May 20. In those days, hit the blue star sparkle in games to find its stars: one a day. Then it sits behind the Sun, so look for it on winter evenings (January).":"황소자리: 4월 20일~5월 20일 생일 별자리예요. 이 기간에 게임에서 파란 별자리 반짝이를 맞히면 별을 찾아요: 하루에 하나씩. 이때는 태양 쪽에 있어서 밤에는 안 보이고, 겨울 저녁(1월)에 잘 보여요.",
    "Power shot in games: BULL CHARGE. The bull of stars charges, shrinks the first planet it hits and sends it flying into others. Once a game.":"게임에서 센 별로 쏠 수 있어요: 황소 돌진. 별로 된 황소가 돌진해서 처음 맞은 행성을 작게 하고, 그 행성을 세게 날려 다른 행성들과 부딪히게 해요. 판마다 1번.",
    "METEOR SHOWER":"유성우",
    "TODAY!":"오늘!",
    "METEOR SHOWER TODAY!  MORE SPARKLES":"오늘은 유성우!  반짝이가 더 많이",
    "Bellatrix":"벨라트릭스",
    "Meissa":"메이사",
    "Saiph":"사이프",
    "Blue giant star · about 250 light-years away":"파란 거성 · 약 250광년 떨어짐",
    "Hot blue star · about 1,100 light-years away":"뜨거운 파란 별 · 약 1,100광년 떨어짐",
    "Blue supergiant star · about 650 light-years away":"파란 초거성 · 약 650광년 떨어짐",
    "Bellatrix marks one shoulder of Orion, the hunter.":"벨라트릭스는 사냥꾼 오리온의 한쪽 어깨예요.",
    "Its name means \"female warrior\".":"이름의 뜻은 \"여자 전사\"예요.",
    "Meissa marks the head of Orion.":"메이사는 오리온의 머리예요.",
    "A huge ring of glowing gas surrounds it.":"빛나는 가스로 된 아주 큰 고리가 둘레를 감싸고 있어요.",
    "Saiph marks one knee of Orion.":"사이프는 오리온의 한쪽 무릎이에요.",
    "It is about as bright as Rigel, but much of its light is ultraviolet, which our eyes cannot see.":"리겔만큼 밝지만, 빛의 많은 부분이 우리 눈에 안 보이는 자외선이에요.",
    "ORION CONSTELLATION":"오리온자리",
    "Orion, the hunter: one of the easiest star patterns to find in the night sky. Find its stars to join the lines.":"사냥꾼 오리온: 밤하늘에서 가장 찾기 쉬운 별자리 중 하나예요. 별을 찾으면 선으로 이어져요.",
    "ORION IS COMPLETE!":"오리온자리 완성!",
    "ORION (STARS)":"오리온자리 (별)",
    "Complete the Orion constellation":"오리온자리 완성하기",
    'FELL OUT — LOST IN SPACE':'밖으로 빠짐 — 우주로 사라졌어요',
    'ECLIPSE!  MORE STARDUST':'일식!  반짝이가 더 많이',
    "SPACE QUIZ":"우주 퀴즈",
    "Which one is this? ✦ 10 for a right answer.":"어느 것일까요? 맞히면 ✦ 10.",
    "RIGHT!  ✦ 10":"정답!  ✦ 10",
    "TODAY'S GAME":"오늘의 판",
    "ONCE A DAY":"하루 한 번",
    "PLAY TODAY'S GAME":"오늘의 판 하기",
    "Everyone gets the same start today. One try a day.":"오늘은 모두가 똑같은 시작으로 해요. 하루에 한 번만 할 수 있어요.",
    'One shot that leads to two or more bonks is a COMBO: extra points and Stardust.':'한 번 쏴서 박치기가 두 번 이상 이어지면 콤보예요: 점수와 별가루를 더 받아요.',
    "TWIN STARS":"쌍둥이 별",
    "Power shot in games: explodes and shrinks every planet near it. Once a game.":"게임에서 센 별로 쏠 수 있어요: 터져서 둘레 행성을 모두 한 단계 작게 만들어요. 판마다 1번.",
    "Power shot in games: splits into two stars that each shrink a planet. Once a game.":"게임에서 센 별로 쏠 수 있어요: 별 두 개로 갈라져서 각각 행성 하나를 작게 만들어요. 판마다 1번.",
    "Power shot in games: a big explosion that shrinks every planet in a wide circle. Once a game.":"게임에서 센 별로 쏠 수 있어요: 크게 터져서 넓은 둘레의 행성을 모두 작게 만들어요. 판마다 1번.",
    "Power shot in games: flies through planets and shrinks up to 4 of them. Once a game.":"게임에서 센 별로 쏠 수 있어요: 행성을 뚫고 지나가며 4개까지 작게 만들어요. 판마다 1번.",
    "Power shot in games: three stars fly side by side, each shrinking a planet. Once a game.":"게임에서 센 별로 쏠 수 있어요: 별 세 개가 나란히 날아가 각각 행성 하나를 작게 만들어요. 판마다 1번.",
    "Power shot in games: shrinks the 4 planets closest to where it hits. Once a game.":"게임에서 센 별로 쏠 수 있어요: 맞은 곳에서 가장 가까운 행성 4개를 작게 만들어요. 판마다 1번.",
    'Grow Earth in MY SPACE (LV 3) to launch your own Earth: tap the Earth button at the bottom right. It shrinks any planet it hits.':'내 우주에서 지구를 키우면(LV 3) 내 지구를 쏠 수 있어요: 오른쪽 아래 지구 버튼을 누르세요. 맞힌 행성은 종류와 상관없이 한 단계 작아져요.',
    'NATURAL':'기본', 'DUSK':'노을', 'RARE':'희귀', 'ICE':'얼음', 'GOLD':'황금',
    'AURORA':'오로라', 'LAVA':'용암', 'CRYSTAL':'수정', 'NEON':'네온', 'SPRING':'봄꽃', 'AUTUMN':'단풍', 'OCEAN':'바다', 'MIDNIGHT':'한밤', 'RAINBOW':'무지개', 'GALAXY':'은하수',
    '🎨 NEW LOOK!':'🎨 새 모습!',
    'More looks: rainbow sparkles in games, all 3 DAILY goals, TROPHIES and ship trips.':'모습 더 얻기: 게임 속 무지개 반짝이, 오늘의 목표 3개 모두, 트로피, 우주선 탐험',
    'DAILY goals and TROPHIES give extra Stardust and new planet looks. A rare rainbow sparkle gives a new look too.':'오늘의 목표와 트로피를 이루면 별가루와 새 행성 모습을 받아요. 아주 가끔 나오는 무지개 반짝이를 맞혀도 새 모습을 얻어요.', 'MOONS':'위성', 'FULLY GROWN':'다 키웠어요', 'VERY RARE':'아주 희귀', 'Very rare':'아주 희귀',
    'You meet it from the first level.':'첫 레벨부터 만날 수 있어요.',
    'A planet of TRAPPIST-1. Send your ship on a trip to TRAPPIST-1 to find it (ship LV 9). Each trip finds one planet.':'TRAPPIST-1의 행성이에요. 우주선을 TRAPPIST-1로 탐험 보내면 찾을 수 있어요 (우주선 LV 9). 한 번 다녀올 때마다 하나씩 찾아요.',
    'Something is out there, far away. Upgrade your telescope to find it.':'저 멀리 무언가 있어요. 망원경을 업그레이드하면 찾을 수 있어요.',
    'SPACECRAFT':'우주선', 'DWARF PLANETS':'왜소행성', 'VERY RARE STARS':'아주 희귀한 별',
    'Almost never passes by in a game. Hit it if you see a gold glow!':'게임에서 거의 지나가지 않아요. 금색으로 빛나는 게 보이면 맞히세요!',
    'Passes by now and then in a game. Hit it to meet it.':'게임에서 가끔 지나가요. 맞히면 만날 수 있어요.',
    'Flies by in a game. Hit it with a planet to meet it.':'게임에서 날아가요. 행성으로 맞히면 만날 수 있어요.',
    'Upgrade your telescope in MY SPACE (tap a ? at the edge of the solar system). Each level finds the next one.':'내 우주에서 망원경을 업그레이드하세요 (태양계 가장자리의 ?를 누르기). LV이 오를 때마다 하나씩 찾아요.',
    'Collect all 10 planets to open OTHER STARS. Then send your ship (LV 9) on trips to TRAPPIST-1.':'행성 10개를 다 모으면 다른 별 페이지가 열려요. 그다음 우주선(LV 9)을 TRAPPIST-1로 탐험 보내세요.',
    'Any ship trip might find one. Long trips find them more often.':'어느 탐험에서나 찾을 수 있어요. 먼 탐험일수록 더 잘 찾아요.',
    'VERY RARE! Only a few people ever meet one.':'아주 희귀해요! 만나는 사람이 아주 적어요.',
    'New in MY SPACE: the HANGAR page. Swipe to see your spacecraft.':'내 우주에 격납고 페이지가 생겼어요. 옆으로 넘겨서 우주선을 보세요.',
    'Player':'플레이어', 'Current game':'하던 게임', 'Last game':'지난 게임', 'None yet':'아직 없음', 'My best':'내 최고 기록',
    'World rank, this week':'세계 순위 (이번 주)', 'World rank, all time':'세계 순위 (전체)', 'Coming soon':'준비 중',
    'Not ranked yet':'아직 순위 없음', 'Offline':'인터넷 없음',
    'Something very rare. It almost never passes by. Keep your eyes open in your games!':'아주 희귀한 것이에요. 거의 지나가지 않아요. 게임할 때 잘 살펴보세요!',
    'Something rare passes by now and then. Hit it in a game to meet it.':'희귀한 것이 가끔 지나가요. 게임에서 맞히면 만날 수 있어요.',
    'A spacecraft you have not met yet. Hit one when it flies by in a game.':'아직 못 만난 우주선이에요. 게임에서 날아갈 때 맞히세요.',
    'Something very rare, far away. Any ship trip might find it, and long trips find it more often.':'아주 희귀한 것이 저 멀리 있어요. 어느 탐험에서나 찾을 수 있고, 먼 탐험일수록 더 잘 찾아요.',

    // 내 우주선
    'SATELLITE':'인공위성', 'ROCKET':'로켓', 'PROBE':'탐사선', 'SHUTTLE':'우주왕복선', 'SAUCER':'비행접시',
    'Starter ship':'처음 우주선', 'POWER SHOT: shoots 25% harder':'파워 샷: 25% 더 세게 쏘기',
    'MAGNET: hits spacecraft from farther away, +5 points each':'자석: 더 멀리서도 우주선을 맞힘, 맞힐 때마다 +5점',
    'RESCUE: one extra shield every game':'구조: 판마다 방어막 +1', 'SWAP: tap the launcher to swap with NEXT':'바꾸기: 발사대를 누르면 다음 행성과 바꿈',
    'Landing lights':'착륙등', 'Side boosters':'옆 부스터', 'Brighter engine':'더 밝은 엔진', 'Antenna':'안테나', 'Wing lights':'날개 불빛',
    'Twin engine flame':'쌍둥이 엔진 불꽃', 'Shield glow':'방어막 빛', 'Long antenna':'긴 안테나', 'Golden trim':'금색 테두리',
    'Ready for a trip':'탐험 준비 완료', 'FULLY UPGRADED':'업그레이드 끝', 'TRIPS':'탐험',
    'Farther places need a higher ship LV. Upgrading makes every trip faster.':'먼 곳일수록 우주선 LV이 높아야 해요. 업그레이드하면 모든 탐험이 빨라져요.',
    '???  (another star)':'???  (다른 별)', '???  (not found yet)':'???  (아직 못 찾음)', 'TRAPPIST-1':'TRAPPIST-1',

    // 오늘의 목표 · 트로피
    'All done! New goals tomorrow.':'다 했어요! 내일 새 목표가 나와요.',
    'Reach LEVEL 13, where the Sun joins':'태양이 나오는 레벨 13까지 가기',
    'Reach LEVEL 15, where the Sun joins':'태양이 나오는 레벨 15까지 가기',
    'Bonk 100 planets':'행성 100번 박치기', 'Make 50 combos':'콤보 50번 하기', 'Bonk 1000 planets':'행성 1000번 박치기',
    'Pick up 100 Stardust sparkles':'반짝이는 별가루 100개 줍기', 'Break 20 pieces of space junk':'우주 쓰레기 20개 부수기',
    'Beat 5 black holes':'블랙홀 5개 없애기', 'Meet all 8 spacecraft':'우주선 8대 모두 만나기',
    'Meet a very rare spacecraft':'아주 희귀한 우주선 만나기', 'Upgrade your ship to LV 10':'내 우주선 LV 10 만들기',
    'Bring all 10 planets to MY SPACE':'내 우주에 행성 10개 모두 모으기',

    // 기록 지키기
    'COPY CODE':'코드 복사', 'SEND':'보내기', 'RESTORE':'되살리기', 'YES, REPLACE':'네, 바꿀게요', 'BRING BACK':'되살리기',
    'Paste a backup code here':'여기에 기록 코드를 붙여 넣으세요',
    'Copied. Paste it somewhere safe, like your notes.':'복사했어요. 메모장처럼 안전한 곳에 붙여 넣어 두세요.',
    'Press and hold the code to copy it.':'코드를 꾹 눌러서 복사하세요.',
    'This code is not right. Copy the whole code and try again.':'코드가 맞지 않아요. 코드 전체를 복사해서 다시 해 보세요.',
    'Your progress lives only on this phone. If you delete the app icon, it can be lost. Keep this code to bring it back.':'기록은 이 휴대전화에만 있어요. 앱 아이콘을 지우면 사라질 수 있어요. 이 코드를 보관하면 되살릴 수 있어요.',

    // 순위
    'YOUR NAME':'내 이름', 'CHANGE NAME':'이름 바꾸기', 'SET NAME':'이름 정하기', 'SAVE':'저장', 'CANCEL':'취소', 'LATER':'나중에',
    'Pick a new name for the world ranking.':'세계 순위에 쓸 새 이름을 정하세요.',
    'Enter a name to put your score on the world ranking.':'이름을 넣으면 내 점수가 세계 순위에 올라가요.',
    '3–12 letters, numbers or _':'영어 글자·숫자·_ 로 3~12자',
    'THIS WEEK':'이번 주', 'ALL TIME':'전체', 'MY BEST':'내 기록', 'Your top 5 games on this device.':'이 기기에서 가장 잘한 5판이에요.',
    'No games yet. Press START to play!':'아직 게임 기록이 없어요. 시작을 눌러 보세요!',
    'Set a name to join the ranking.':'이름을 정하면 순위에 참여해요.',
    'The world ranking is coming soon.':'세계 순위는 곧 열려요.', 'Your own records are in MY BEST.':'내 기록은 "내 기록"에 있어요.',
    'Loading…':'불러오는 중…', 'TRY AGAIN':'다시 해 보기',
    "Can't reach the world ranking right now. Check your internet connection.":'지금은 세계 순위에 연결할 수 없어요. 인터넷 연결을 확인하세요.',
    'JOIN THE WORLD RANKING':'세계 순위에 참여하기', 'Checking world rank…':'세계 순위 확인 중…',
    'Offline: your score will be sent next time.':'인터넷 없음: 점수는 다음에 보낼게요.',
    'New weekly best!':'이번 주 최고 기록!', 'No. 1 in the world!':'세계 1등!',
    "Couldn't load the world rank right now.":'지금은 세계 순위를 불러올 수 없어요.',
    'Enter a name.':'이름을 넣으세요.', 'Use at least 3 characters.':'3자 이상으로 해 주세요.', 'Use 12 characters or fewer.':'12자 이하로 해 주세요.',
    'Use only English letters, numbers and _':'영어 글자, 숫자, _ 만 쓸 수 있어요', 'Add at least one letter.':'글자를 하나 이상 넣으세요.',
    'Please choose a different name.':'다른 이름을 골라 주세요.',
    'Planet Bonk backup':'Planet Bonk 기록 코드'
  };
  const UP={}; for(const k in KO) UP[k.toUpperCase()]=KO[k];
  const word=s=>KO[s]!==undefined ? KO[s] : UP[s]!==undefined ? UP[s] : UP[s.toUpperCase()]!==undefined ? UP[s.toUpperCase()] : s;
  // 영어 복수형(MARSES, MOONS)에서 이름만 꺼냄
  const single=s=>{ for(const c of [s, s.replace(/ES$/i,''), s.replace(/S$/i,'')]) if(word(c)!==c) return word(c); return s; };
  const clock=s=>s.replace(/(\d+)h/g,'$1시간').replace(/(\d+)m\b/g,'$1분');
  const ord=n=>n+'번째';

  // ───────── 숫자·이름이 섞인 글 (정규식 → 한국어) ─────────
  const SHOWER_KO={ QUADRANTIDS:'사분의자리 유성우', LYRIDS:'거문고자리 유성우', 'ETA AQUARIIDS':'물병자리 에타 유성우', PERSEIDS:'페르세우스자리 유성우', ORIONIDS:'오리온자리 유성우', LEONIDS:'사자자리 유성우', GEMINIDS:'쌍둥이자리 유성우' };
  const P=[
    [/^DAILY GOAL\s+✦ (\d+)$/, '오늘의 목표  ✦ $1'],
    [/^🏆 TROPHY!\s+✦ (\d+)$/, '🏆 트로피!  ✦ $1'],
    [/^🏆 (.+)$/, m=>'🏆 '+tr(m[1])],
    [/^SHIELD!\s+(\d+) LEFT$/, '방어막!  $1개 남음'],
    [/^SHIELD ×(\d+) READY$/, '방어막 $1개 준비'],
    [/^(.+) FELL — SAVED!$/, m=>word(m[1])+' 빠질 뻔 — 방어막이 구했어요!'],
    [/^\+(\d+) SPACE JUNK$/, '+ 우주 쓰레기 $1개'],
    [/^(\d+) BLACK HOLES$/, '블랙홀 $1개'],
    [/^BLACK HOLE HIT!\s+(\d+) MORE$/, '블랙홀 명중!  $1번 더'],
    [/^NEW: (.+?)\s+✦ (\d+)$/, m=>'새로 만남: '+word(m[1])+'  ✦ '+m[2]],
    [/^VISITORS: 2 (.+) — BONK THEM!$/, m=>'손님 '+single(m[1])+' 둘 — 서로 박치기!'],
    [/^GAME #(\d+)$/, '게임 #$1'],
    [/^GAME #(\d+) · TEST (LOW|HIGH)$/, m=>'게임 #'+m[1]+' · 시험 '+(m[2]==='HIGH' ? '높게' : '낮게')],
    [/^TODAY'S GAME #(\d+) · TEST (LOW|HIGH)$/, m=>'오늘의 판 #'+m[1]+' · 시험 '+(m[2]==='HIGH' ? '높게' : '낮게')],
    [/^(.+) STARS ARE OUT!  FIND THE BLUE SPARKLE$/, m=>word(m[1])+' 별이 떴어요!  파란 반짝이를 맞혀요'],
    [/^NEW STAR: (.+)  \((.+) (\d+)\/(\d+)\)$/, m=>'새 별: '+word(m[1])+'  ('+word(m[2])+' '+m[3]+'/'+m[4]+')'],
    [/^(.+) COMPLETE!  NEW POWER STAR$/, m=>word(m[1])+' 완성!  새 센 별'],
    [/^(TAURUS|CAPRICORN) IS COMPLETE!$/, m=>word(m[1])+' 완성!'],
    [/^(\d+) \/ (\d+) STARS OF (.+)$/, m=>word(m[3])+' 별 '+m[1]+' / '+m[2]],
    [/^A star of (.+)\. From (\w+) (\d+) to (\w+) (\d+), hit the blue star sparkle in a game to find it \(one a day\)\.$/, m=>{ const M=['January','February','March','April','May','June','July','August','September','October','November','December']; return word(m[1])+'의 별이에요. '+(M.indexOf(m[2])+1)+'월 '+m[3]+'일~'+(M.indexOf(m[4])+1)+'월 '+m[5]+'일에 게임에서 파란 별자리 반짝이를 맞히면 찾아요 (하루에 하나).'; }],
    [/^(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC) (\d+)–(\d+)$/, m=>(['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'].indexOf(m[1])+1)+'월 '+m[2]+'~'+m[3]+'일'],
    [/^The (QUADRANTIDS|LYRIDS|ETA AQUARIIDS|PERSEIDS|ORIONIDS|LEONIDS|GEMINIDS) are falling today! Every game has more sparkles and rainbow sparkles\.$/, m=>'오늘은 '+SHOWER_KO[m[1]]+'가 떨어져요! 모든 게임에 반짝이와 무지개 반짝이가 더 많이 나와요.'],
    [/^Next: the (QUADRANTIDS|LYRIDS|ETA AQUARIIDS|PERSEIDS|ORIONIDS|LEONIDS|GEMINIDS)\. On those days every game has more sparkles\.$/, m=>'다음 유성우: '+SHOWER_KO[m[1]]+'. 그날에는 모든 게임에 반짝이가 더 많이 나와요.'],
    [/^Quiz done for today: (\d+) \/ (\d+) right\. New questions tomorrow\.$/, '오늘 퀴즈 끝: $2문제 중 $1개 맞혔어요. 내일 새 문제가 나와요.'],
    [/^The answer: (.+)$/, m=>'정답: '+word(m[1])],
    [/^TODAY'S GAME #(\d+)$/, '오늘의 판 #$1'],
    [/^TODAY'S GAME · BEST TODAY (\d+)$/, '오늘의 판 · 오늘 최고 $1'],
    [/^Your score today: (\d+)\. A new start comes tomorrow\.$/, '오늘 점수: $1. 내일 새 판이 나와요.'],
    [/^COMBO ×(\d+)\s+\+(\d+)$/, '콤보 ×$1  +$2'],
    [/^(MY EARTH|CRAB NEBULA|TWIN STARS|BETELGEUSE|RIGEL|ORION'S BELT|TRAPEZIUM|TAURUS|CAPRICORN)\s+×(\d+)$/, m=>word(m[1])+'  ×'+m[2]],
    [/^(?:🎨 NEW LOOK: )?(AURORA|LAVA|CRYSTAL|NEON|SPRING|AUTUMN|OCEAN|MIDNIGHT|RAINBOW|GALAXY) ((?:MOON|MERCURY|MARS|VENUS|EARTH|NEPTUNE|URANUS|SATURN|JUPITER|SUN|Moon|Mercury|Mars|Venus|Earth|Neptune|Uranus|Saturn|Jupiter|Sun))$/, m=>(m[0].startsWith('🎨') ? '🎨 새 모습: ' : '')+word(m[2])+' — '+word(m[1])],
    [/^LOOKS (\d+) \/ (\d+)$/, '모습 $1 / $2'],
    [/^New look: (\w+) for (.+)!$/, m=>'새 모습: '+word(m[2])+' — '+word(m[1])+'!'],
    [/^(.+) WAS STUCK ON SPACE JUNK$/, m=>word(m[1])+' — 우주 쓰레기에 걸려서 끝났어요'],
    [/^(.+) FELL PAST THE BOTTOM$/, m=>word(m[1])+' — 맨 아래로 빠져서 끝났어요'],
    [/^LEVEL (\d+)$/, '레벨 $1'],
    [/^(.+) UNLOCKED$/, m=>word(m[1])+' 등장!'],
    [/^SCORE (\d+)\s+·\s+BEST (\d+)$/, '점수 $1  ·  최고 $2'],
    [/^SCORE · LEVEL (\d+)$/, '점수 · 레벨 $1'],
    [/^NEW IN MY SPACE: (.+)$/, m=>'내 우주에 새로: '+word(m[1])],
    [/^NEW IN MY SPACE(?: \((\d+)\))?$/, m=>'내 우주에 새로 들어옴'+(m[1] ? ' ('+m[1]+')' : '')],
    [/^✦ (\d+) STARDUST$/, '✦ 별가루 $1'],
    [/^BEST (\d+)$/, '최고 $1'],
    [/^BEST (\d+) · (EASY|HARD|VERY HARD)$/, m=>'최고 '+m[1]+' · '+word(m[2])],
    [/^NEW BEST! · (EASY|HARD|VERY HARD)$/, m=>'최고 기록! · '+word(m[1])],
    [/^(\d+) · (EASY|HARD|VERY HARD)$/, m=>m[1]+' · '+word(m[2])],
    [/^RECORD\s+(\d+)$/, '최고 기록  $1'],
    [/^DAILY\s+(\d+) \/ 3$/, '오늘의 목표  $1 / 3'],
    [/^TROPHIES (\d+)\/(\d+)$/, '트로피 $1/$2'],
    [/^(\d+) \/ (\d+) TROPHIES$/, '트로피 $1 / $2'],
    [/^(\d+) \/ (\d+) IN MY SPACE$/, '내 우주에 $1 / $2'],
    [/^(\d+) \/ (\d+) SPACECRAFT MET$/, '만난 우주선 $1 / $2'],
    [/^No\. (\d+) of (\d+), smallest to biggest(?:\nNext: (.+) at LEVEL (\d+))?$/, m=>'작은 것부터 '+m[2]+'개 중 '+m[1]+'번째'+(m[3] ? '\n다음: '+word(m[3])+' (레벨 '+m[4]+')' : '')],
    [/^Joins the game at LEVEL (\d+)\. Bonk two to bring it to MY SPACE\. It may also visit earlier\.$/, '레벨 $1부터 게임에 나와요. 두 개를 박치기하면 내 우주로 와요. 가끔 더 일찍 손님으로 오기도 해요.'],
    [/^Reach LEVEL (\d+) to discover this one\.$/, '레벨 $1까지 가면 만날 수 있어요.'],
    [/^Reach LEVEL (\d+)$/, '레벨 $1까지 가기'],
    [/^Planet · (\d)(?:st|nd|rd|th) from the Sun$/, m=>'행성 · 태양에서 '+ord(m[1])],
    [/^Exoplanet · (\d)(?:st|nd|rd|th) from its star$/, m=>'외계 행성 · 별에서 '+ord(m[1])],
    [/^About ([\d.]+)× as wide as Earth$/, '지구 지름의 약 $1배'],
    [/^A year here lasts about ([\d.]+) Earth days\.$/, '이곳의 1년은 지구 날짜로 약 $1일이에요.'],
    [/^Bonus: \+(\d+) ✦ each time you hit it(?:\. Next: \+(\d+))?$/, m=>'덤: 맞힐 때마다 ✦ +'+m[1]+(m[2] ? '. 다음 LV: +'+m[2] : '')],
    [/^Bonus: \+(\d+) ✦ each (.+) bonk(?:\. Next at LV (\d+))?$/, m=>'덤: '+word(m[2])+' 박치기마다 ✦ +'+m[1]+(m[3] ? '. 다음은 LV '+m[3] : '')],
    [/^Earth shots each game: (\d+)(?:\. Next at LV (\d+))?$/, m=>'판마다 지구 쏘기: '+m[1]+'번'+(m[2] ? '. 다음은 LV '+m[2] : '')],
    [/^Shields each game: (\d+)(?:\. Next at LV (\d+))?$/, m=>'판마다 방어막: '+m[1]+'개'+(m[2] ? '. 다음은 LV '+m[2] : '')],
    [/^Bonk planets in the game to bring them here\. (\d+) \/ (\d+)$/, '게임에서 행성을 박치기하면 여기로 와요. $1 / $2'],
    [/^GROW\s+✦ (\d+)$/, '키우기  ✦ $1'],
    [/^Next to grow: (.+) LV (\d+) · ✦ (\d+)$/, m=>'다음에 키우기 좋은 것: '+word(m[1])+' LV '+m[2]+' · ✦ '+m[3]],
    [/^You have ✦ (\d+)\. Play to collect (\d+) more\.$/, '가진 별가루 ✦ $1. $2개 더 모아야 해요.'],
    [/^You have ✦ (\d+)$/, '가진 별가루 ✦ $1'],
    [/^Bonk two (.+) together in a game to bring (.+) here\.$/, m=>'게임에서 '+word(m[2])+' 두 개를 박치기하면 내 우주로 와요.'],
    [/^It joins the game at LEVEL (\d+)\.$/, '레벨 $1부터 게임에 나와요.'],
    [/^TELESCOPE LV (\d+)\s+✦ (\d+)$/, '망원경 LV $1  ✦ $2'],
    [/^Telescope LV (\d+)\. Next find: (.+)$/, m=>'망원경 LV '+m[1]+'. 다음에 찾을 것: '+word(m[2])],
    [/^Caught (\d+) times?$/, '$1번 잡음'],
    [/^(\d+) · LEVEL (\d+)$/, '$1점 · 레벨 $2'],
    [/^Back from (.+)! Tap to collect$/, m=>word(m[1])+'에서 돌아왔어요! 눌러서 받기'],
    [/^Back from (.+)!$/, m=>word(m[1])+'에서 돌아왔어요!'],
    [/^On a trip to (.+?)\s+·\s+(.+) left$/, m=>word(m[1])+' 탐험 중  ·  '+clock(m[2])+' 남음'],
    [/^On the way: (.+?)\s+·\s+(.+) left$/, m=>word(m[1])+' 가는 중  ·  '+clock(m[2])+' 남음'],
    [/^(?:\+(\d+) points? every bonk\s+·\s+)?Trips \+(\d+)% Stardust(?:, (\d+)% faster)?$/, m=>(m[1] ? '박치기마다 +'+m[1]+'점  ·  ' : '')+'탐험 별가루 +'+m[2]+'%'+(m[3] ? ', '+m[3]+'% 빠름' : '')],
    [/^\+(\d+) points? every bonk\. (.+)$/, m=>'박치기마다 +'+m[1]+'점. '+tr(m[2])],
    [/^UPGRADE\s+✦ (\d+)$/, '업그레이드  ✦ $1'],
    [/^LV (\d+): becomes (.+?)\s+·\s+You have ✦ (\d+)$/, m=>'LV '+m[1]+': 새 모양 '+word(m[2])+'  ·  가진 별가루 ✦ '+m[3]],
    [/^LV (\d+): (.+?)\s+·\s+You have ✦ (\d+)$/, m=>'LV '+m[1]+': '+word(m[2])+'  ·  가진 별가루 ✦ '+m[3]],
    [/^Found (.+)! See it on the OTHER STARS page\.$/, m=>m[1].split(' and ').map(word).join(', ')+' 발견! 다른 별 페이지에서 보세요.'],
    [/^Found (.+)! See it in MY SPACE\.$/, m=>m[1].split(' and ').map(word).join(', ')+' 발견! 내 우주에서 보세요.'],
    [/^(\d+) \/ (\d+) FOUND IN ORION$/, '오리온에서 찾은 것 $1 / $2'],
    [/^(\d+) \/ 6 STARS FOUND$/, '찾은 별 $1 / 6'],
    [/^(\d+) \/ 6 STARS OF ORION$/, '오리온자리 별 $1 / 6'],
    [/^COLLECT\s+✦ (\d+)$/, '받기  ✦ $1'],
    [/^(.+?)\s+·\s+ship LV (\d+)$/, m=>word(m[1])+'  ·  우주선 LV '+m[2]],
    [/^(\d+h ?(?:\d+m)?|\d+m)\s+✦ (\d+)$/, m=>clock(m[1])+'  ✦ '+m[2]],
    [/^(.+?)(\s+·\s+)LV (\d+)$/, m=>word(m[1])+m[2]+'LV '+m[3]],
    [/^Bonk (.+) (\d+) times$/, m=>word(m[1])+' '+m[2]+'번 박치기'],
    [/^Finish (\d+) games$/, '게임 $1판 끝내기'],
    [/^Collect (\d+) Stardust in games$/, '게임에서 별가루 $1개 모으기'],
    [/^Hit (\d+) spacecraft in one game$/, '한 판에 우주선 $1대 맞히기'],
    [/^Hit (\d+) spacecraft$/, '우주선 $1대 맞히기'],
    [/^Score (\d+) in one game$/, '한 판에 $1점 내기'],
    [/^Finish all 3 for a bonus of ✦ (\d+)\.$/, '3개를 다 하면 보너스 ✦ $1'],
    [/^(\d+) DAYS? IN A ROW$|^(\d+) DAY$/, m=>(m[1]||m[2])+'일 연속'],
    [/^Best (\d+) · ✦ (\d+) · (\d+) \/ 10 planets · (\d+) grown levels\. This replaces everything on this phone\.$/, '최고 $1 · ✦ $2 · 행성 $3 / 10 · 키운 LV $4. 이 휴대전화의 기록이 모두 이것으로 바뀌어요.'],
    [/^LEVEL (\d+)\s+·\s+(\d{4}-\d\d-\d\d)$/, '레벨 $1  ·  $2'],
    [/^YOUR RANK$/, '내 순위'],
    [/^· (\d+) pts$/, '· $1점'],
    [/^Not ranked (this week|yet)\. Play a game to get on the board!$/, m=>(m[1]==='yet' ? '아직' : '이번 주는 아직')+' 순위가 없어요. 게임을 하면 올라가요!'],
    [/^No scores yet( this week)?\. Be the first!$/, m=>(m[1] ? '이번 주는 ' : '')+'아직 점수가 없어요. 첫 번째가 되어 보세요!'],
    [/^Resets every Monday \(UTC\)\. Top (\d+) shown\.$/, '매주 월요일에 새로 시작해요. 상위 $1명을 보여 줘요.'],
    [/^Best scores of all time\. Top (\d+) shown\.$/, '지금까지의 최고 점수예요. 상위 $1명을 보여 줘요.'],
    [/^WORLD RANK THIS WEEK$/, '이번 주 세계 순위'],
    [/^(.+) more to move up$/, '$1점 더 내면 한 칸 올라가요'],
    [/^Your best this week: (\d+)$/, '이번 주 내 최고: $1'],
    [/^You:$/, '나:'],
    [/^(.+)\s+\(YOU\)$/, '$1  (나)'],
    [/^(\d+)\. (.+?)( ✓)?$/, m=>m[1]+'. '+word(m[2])+(m[3]||'')],
    [/^(.+) ✓$/, m=>word(m[1])+' ✓'],
    [/^([A-Z][A-Z' ]+)  (\d+) \/ (\d+)$/, m=>word(m[1])+'  '+m[2]+' / '+m[3]],
    [/^([A-Z][A-Z' ]+(?:, [A-Z][A-Z' ]+)+)$/, m=>m[1].split(', ').map(word).join(', ')]
  ];

  const cache=new Map();
  function tr(s){
    if(KO[s]!==undefined) return KO[s];
    if(UP[s]!==undefined && s===s.toUpperCase()) return UP[s];
    const t=s.trim();
    if(t && t!==s){ const x=tr(t); return x===t ? s : s.replace(t, x); }
    for(const [re,f] of P){
      const m=re.exec(s);
      if(m) return typeof f==='string' ? s.replace(re, f) : f(m);
    }
    if(s.includes('\n')) return s.split('\n').map(tr).join('\n');
    return s;
  }
  function T(s){
    if(lang!=='ko' || typeof s!=='string' || !/[A-Za-z]/.test(s)) return s;
    let r=cache.get(s);
    if(r===undefined){ r=tr(s); if(cache.size>3000) cache.clear(); cache.set(s, r); }
    return r;
  }
  window.T=T;
  if(lang!=='ko') return;
  document.documentElement.lang='ko';

  // 한글 글씨체: 영어 타자기 글씨(Special Elite)에는 한글이 없어서 휴대폰 기본 글씨로 나왔음
  //  → 흑백사진(Black And White Picture, 낡은 인쇄·타자기 느낌)의 한글 부분만 'Special Elite' 이름으로 붙여서, 영어 글씨를 쓰는 곳은 한글도 흑백사진으로 나옴
  //  (2026-12-08 형 선택: 송명은 별로 → 영어와 나란히 비교해 보고 흑백사진, 영어·숫자는 그대로)
  //  영어 글자는 그대로 Special Elite가 쓰이도록 한글·한자 범위만 남김
  fetch('https://fonts.googleapis.com/css2?family=Black+And+White+Picture&display=swap').then(r=>r.ok ? r.text() : '').then(css=>{
    const keep=r=>{ const m=/^U\+([0-9a-f]+)/i.exec(r.trim()); if(!m) return false; const a=parseInt(m[1],16); return a>=0x1100 && !(a>=0x2000 && a<0x3000); };
    const out=[];
    for(const b of css.split('@font-face').slice(1)){
      const m=/unicode-range:([^;]+);/.exec(b);
      const rs=m ? m[1].split(',').filter(keep) : [];
      if(!rs.length) continue;
      out.push('@font-face'+b.replace(/font-family:\s*'Black And White Picture'/, "font-family:'Special Elite'").replace(/unicode-range:[^;]+;/, 'unicode-range:'+rs.join(',')+';'));
    }
    if(!out.length) return;
    const st=document.createElement('style'); st.textContent=out.join('\n'); document.head.appendChild(st);
  }).catch(()=>{});

  // 캔버스 글자: 한국어가 길면 판 너비 안으로 줄여서 씀
  const C=CanvasRenderingContext2D.prototype;
  for(const k of ['fillText','strokeText']){
    const o=C[k];
    C[k]=function(t, x, y, w){
      const s=String(t), r=T(s);
      if(w!==undefined) return o.call(this, r, x, y, w);
      if(r!==s){ const a=this.getTransform().a||1; return o.call(this, r, x, y, this.canvas.width/a*0.94); }
      return o.call(this, r, x, y);
    };
  }
  const mt=C.measureText; C.measureText=function(t){ return mt.call(this, T(String(t))); };

  // 화면(DOM) 글자: 새로 들어오거나 바뀌는 글자를 바로 바꿈 (입력칸·이름은 그대로)
  const SKIP={ SCRIPT:1, STYLE:1, TEXTAREA:1, INPUT:1 };
  function fix(n){
    const p=n.parentNode;
    if(!p || SKIP[p.nodeName] || (p.classList && p.classList.contains('nm'))) return;
    const v=n.nodeValue, t=T(v);
    if(t!==v) n.nodeValue=t;
  }
  function walk(root){
    if(root.nodeType===3){ fix(root); return; }
    if(root.nodeType!==1 || SKIP[root.nodeName] && !root.placeholder) return;
    if(root.placeholder) root.placeholder=T(root.placeholder);
    if(SKIP[root.nodeName]) return;
    for(const e of root.querySelectorAll('[placeholder]')) e.placeholder=T(e.placeholder);
    const w=document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while((n=w.nextNode())) fix(n);
  }
  new MutationObserver(list=>{
    for(const m of list){
      if(m.type==='characterData') fix(m.target);
      else for(const n of m.addedNodes) walk(n);
    }
  }).observe(document.documentElement, { childList:true, subtree:true, characterData:true });
  if(document.body) walk(document.body);
  else document.addEventListener('DOMContentLoaded', ()=>walk(document.body));
})();

// Planet Bonk — 버전은 이 한 줄만 바꾸면 화면 표시 · 오프라인 캐시 이름 · 업데이트 기록이 모두 따라감
var APP_VERSION = '3.2';

// 업데이트 기록 (위가 최신): [날짜, 버전, 바뀐 것(영어), 바뀐 것(한국어)]
var APP_LOG = [
  ['2026-12-25', '3.2', 'EASY, HARD and VERY HARD now keep separate best records (see RANKING → MY BEST). Records from before are kept under HARD. A new difficulty starts with the next game. The first page no longer jumps when the app opens, and fast taps on a slow phone no longer buy an upgrade twice.', '쉬움, 어려움, 아주 어려움의 최고 기록을 따로 남겨요(순위 → 내 기록). 전에 세운 기록은 어려움에 남아 있어요. 난이도를 바꾸면 다음 판부터 적용돼요. 앱을 켤 때 첫 화면이 살짝 움직이던 것과, 폰이 느릴 때 빠르게 누르면 두 번 사지던 것도 고쳤어요.'],
  ['2026-12-25', '3.1', 'Gravity now really pulls: after each shot planets start slowly, speed up and are pulled harder near the bottom. Choose EASY, HARD or VERY HARD in SETTINGS (OFF is gone).', '이제 중력이 진짜로 당겨요. 쏠 때마다 행성이 천천히 움직이기 시작해 점점 빨라지고, 아래에 있을수록 더 세게 끌려가요. 설정에서 쉬움, 어려움, 아주 어려움을 고를 수 있어요(끄기는 없앴어요).'],
  ['2026-12-24', '3.0.3', 'Visiting planets are much rarer now: only Saturn, Jupiter or the Sun, once in a while.', '손님 행성이 훨씬 드물게 와요. 이제 토성, 목성, 태양만 가끔 찾아와요.'],
  ['2026-12-24', '3.0.2', 'Visiting planets no longer have a gold ring around them.', '손님 행성의 금색 고리를 없앴어요.'],
  ['2026-12-24', '3.0', 'New name: PLANET BONK FALL. And a big update! Stardust sparkles to hit, combos, trophies, a daily space quiz, TODAY’S GAME, HANGAR and longer trips, very rare spacecraft, the Orion Nebula, planet looks, MY SKY backgrounds, eclipses, meteor showers, monthly star signs, power shots, and Korean. Planets still sink from the top, but now only bonks from your own shots shrink them.', '새 이름: PLANET BONK FALL. 그리고 크게 바뀌었어요! 맞혀서 줍는 별가루, 콤보, 트로피, 매일 우주 퀴즈, 오늘의 판, 격납고와 더 먼 탐험, 아주 드문 우주선, 오리온 성운, 행성 모습 모으기, 내 하늘 꾸미기, 일식, 유성우, 달마다 별자리, 센 별 쏘기, 그리고 한국어. 행성은 그대로 천천히 내려오고, 이제 내가 쏜 힘으로 박치기할 때만 작아져요.'],
  ['2026-11-29', '2.6', 'Planets join MY SPACE when you bonk two of them in a game. Big planets sometimes visit early in pairs with a gold ring: touch them together to keep them. The planet guide now shows every planet.'],
  ['2026-11-29', '2.5', 'MY SPACE planets now arrive when your total score (all games added up) reaches each goal. MY SPACE shows the next planet and how close you are.'],
  ['2026-11-29', '2.4.1', 'Updates no longer clear the offline files of other games on the same site (Planet Bonk 2).'],
  ['2026-11-29', '2.4', 'Choose how fast planets sink in SETTINGS (NORMAL, SLOW, OFF). Light planets now sink faster than heavy ones.'],
  ['2026-11-29', '2.3', 'Planets feel heavy again: they no longer float up after a bonk, and heavy ones sink faster. Space junk and black holes now arrive with the LEVEL banner instead of popping up mid-level.'],
  ['2026-11-26', '2.2', 'Gravity no longer grows with level, every bonk lifts the field a little, the Sun joins at LEVEL 13. Game number, update log and safer saves.'],
  ['2026-11-24', '2.1', 'Harder game from LEVEL 1: shots bend down, planets drop in from the top, short aim line.'],
  ['2026-11-24', '2.0', 'Space junk, asteroids, black holes and solar flares grow with level. Big planets join later.'],
  ['2026-11-24', '1.9', 'MY SHIP: upgrade from satellite to saucer, each with more points and a power. Send it on trips.'],
  ['2026-11-24', '1.8', 'Clear BACK TO MENU button on the game over screen.'],
  ['2026-11-24', '1.7', 'Start with the Moon, gravity after each shot, guide numbered by size, quieter sound with a volume setting.'],
  ['2026-11-24', '1.6', 'Backup codes, daily goals, bonuses for grown planets, shields.'],
  ['2026-11-24', '1.5', 'MY SPACE grows: Stardust, planet levels and colors, moons, spacecraft, dwarf planets, other worlds.'],
  ['2026-11-24', '1.3', 'MY SPACE: your planets orbit Earth.']
];
if (typeof self !== 'undefined') { self.APP_VERSION = APP_VERSION; self.APP_LOG = APP_LOG; }

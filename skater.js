/* =====================================================================
   Мини-история: фигурист
   Каток → университет → каток → аэропорт → университет → салют

   Фигура собрана из суставов: таз (thigh), колено (shin),
   плечо (upper-arm), локоть (forearm). Каждый вращается вокруг
   своей точки, поэтому движения читаются как настоящие.
   ===================================================================== */

(function () {
  'use strict';

  var host = document.getElementById('story');
  if (!host) return;

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var LANG = {
    ru: {
      kicker: 'одна зима',
      title: 'Каток, пары, каток, аэропорт — и снова пары',
      sub: 'Всё это время где-то между льдом и лекциями он успевает жить.',
      scenes: { rink: 'каток', uni: 'университет', airport: 'аэропорт', finale: 'Новый год' }
    },
    en: {
      kicker: 'one winter',
      title: 'The rink, a lecture, the rink, the airport — and a lecture again',
      sub: 'Somewhere between the ice and the classroom, he still finds time to live.',
      scenes: { rink: 'the rink', uni: 'university', airport: 'the airport', finale: 'New Year' }
    }
  };

  var lang = document.documentElement.lang === 'en' ? 'en' : 'ru';

  /* ================= фигура ================= */

  /* Собираем конечность из двух сегментов: бедро/плечо + голень/предплечье.
     Каждый сегмент — отдельная группа со своим шарниром сверху. */
  function limb(o) {
    var shade = o.back ? ' opacity=".78"' : '';
    var backCls = o.back ? ' back' : ' front';
    /* Дальняя конечность смещена на 3 px назад. Раньше обе ноги стояли
       в одних координатах и сливались в одну палку. */
    var dx = o.back ? -3 : 0;
    var foot;

    if (o.kind === 'leg') {
      if (o.outfit === 'ice') {
        /* конёк: ботинок с носком ВПЕРЁД, держатель и лезвие */
        foot = '<rect x="' + (35.2 + dx) + '" y="92.4" width="13.4" height="7" rx="2.6" class="p-boot"/>' +
               '<rect x="' + (41.2 + dx) + '" y="98.6" width="2.4" height="2.4" fill="#9aa7b8"/>' +
               '<rect x="' + (34.2 + dx) + '" y="100.4" width="15.8" height="1.9" rx=".95" class="p-blade"/>' +
               '<rect x="' + (36.2 + dx) + '" y="97" width="12" height="1.2" rx=".6" fill="#ffffff" opacity=".22"/>';
      } else {
        /* кроссовок: носок тоже вперёд */
        foot = '<rect x="' + (35.4 + dx) + '" y="91.8" width="13.4" height="6.6" rx="3.2" class="p-shoe"/>' +
               '<rect x="' + (34.4 + dx) + '" y="97.4" width="15.6" height="2.8" rx="1.4" class="p-sole"/>' +
               '<rect x="' + (38.2 + dx) + '" y="94.4" width="6.4" height="1.2" rx=".6" class="p-stripe" opacity=".85"/>';
      }
      return '<g class="thigh' + backCls + '"' + shade + '>' +
               '<rect x="' + (34.5 + dx) + '" y="66" width="8.6" height="18" rx="4.3" class="p-pants"/>' +
               '<g class="shin">' +
                 '<rect x="' + (35.2 + dx) + '" y="83" width="7.6" height="12" rx="3.8" class="p-pants"/>' +
                 foot +
               '</g>' +
             '</g>';
    }

    return '<g class="upper-arm' + backCls + '"' + shade + '>' +
             '<rect x="' + (36.8 + dx) + '" y="35" width="7" height="16" rx="3.5" class="p-sleeve"/>' +
             '<g class="forearm">' +
               '<rect x="' + (37.3 + dx) + '" y="50" width="6.2" height="14" rx="3.1" class="p-sleeve"/>' +
               '<circle cx="' + (40.3 + dx) + '" cy="65" r="3.2" class="p-skin"/>' +
             '</g>' +
           '</g>';
  }

  function actor(outfit) {
    var isLab = outfit === 'lab';

    /* Халат — ОДНА сплошная деталь от плеч до колена, нарисованная поверх
       ног. Раньше низ был отдельным куском и казался отклеенным. */
    var torso = isLab
      ? '<path d="M33 34 Q36.5 30.2 40 30.2 Q43.5 30.2 47 34 L48.2 56 L47.6 79.6 Q40 82.8 32.4 79.6 L31.8 56 Z" class="p-coat"/>'
      : '<path d="M33 34 Q36.5 30.2 40 30.2 Q43.5 30.2 47 34 L47.8 57 Q40 60.4 32.2 57 Z" class="p-coat"/>';

    var torsoDetails = isLab
      ? /* борт, лацканы, карман и жёлтая футболка в вырезе */
        '<path d="M40 33.4 L40 81.4" stroke="#c6d2e2" stroke-width="1.15" fill="none" opacity=".75"/>' +
        '<path d="M33.6 35.6 L37.2 46 M46.4 35.6 L42.8 46" stroke="#c6d2e2" stroke-width="1.2" fill="none" opacity=".7"/>' +
        '<path d="M34.6 66.4 L34.6 72.4 L38.6 72.4" stroke="#c6d2e2" stroke-width="1" fill="none" opacity=".55"/>' +
        '<path d="M36.4 32.4 L40 38.6 L43.6 32.4 Z" fill="#f2d98a"/>'
      : '<rect x="31.6" y="45.4" width="16.8" height="2.2" fill="#0b1526" opacity=".3"/>' +
        '<path d="M40 30.6 L40 58.6" stroke="#7c8798" stroke-width="1.1" fill="none" opacity=".45"/>';

    /* Волосы: дуга радиусом 10.3 обходит череп СНАРУЖИ, верхняя точка
       на y=10.9 при макушке головы y=12.6 — лысины сверху не остаётся.
       Снизу — косая чёлка и объём на затылке, всё выше шеи (y<30). */
    var hair =
      '<path class="p-hair" d="M47.9 12.9 ' +
      'C48.7 8.2 43.6 6.9 39.4 9.6 C35.4 12.2 32.6 16.4 31.7 21.3 ' +
      'C31.0 24.4 30.8 26.8 31.4 28.9 ' +
      'C32.8 27.6 33.6 25.9 33.9 24.0 ' +
      'C35.6 22.8 37.2 21.7 39.1 21.1 ' +
      'C41.9 20.3 45.0 19.6 46.9 18.1 ' +
      'C47.6 17.5 47.8 16.3 47.9 14.9 Z"/>' +
      '<path class="strand" d="M36.8 14.2 C39.4 16.0 41.6 18.4 43.2 21.0" ' +
      'stroke-width="1.05" fill="none" opacity=".5" stroke-linecap="round"/>' +
      '<path class="strand" d="M33.4 17.6 C35.2 18.8 36.9 20.4 38.2 22.2" ' +
      'stroke-width=".9" fill="none" opacity=".38" stroke-linecap="round"/>';

    return '' +
      '<svg class="actor-svg" viewBox="0 0 80 108" aria-hidden="true">' +

        limb({ kind: 'leg', outfit: outfit, back: true }) +
        limb({ kind: 'leg', outfit: outfit }) +
        limb({ kind: 'arm', back: true }) +

        torso +
        torsoDetails +

        limb({ kind: 'arm' }) +

        '<circle cx="42" cy="22" r="9.4" class="p-skin"/>' +
        hair +
        '<path d="M50.4 23.8 q2.2 .8 2 2.6 q-1.6 1.4 -3.2 .2" class="p-skin"/>' +
        '<circle cx="46.6" cy="22.4" r="1.1" fill="#1d1a17"/>' +

        '<rect x="34.4" y="30" width="12.6" height="4.8" rx="2.4" class="p-scarf"/>' +
        '<path d="M35.2 32.4 q-7 1.5 -9.4 5.2 q3.2 -1.3 5 -.5 q-3.4 2.2 -4.4 5 q4.4 -2.5 8.6 -3.2 z" class="p-scarf scarf-tail"/>' +
      '</svg>';
  }

  /* ================= фоны ================= */

  function bgRink() {
    var crowd = '', i;
    for (i = 0; i < 46; i++) {
      crowd += '<circle cx="' + (20 + (i * 27) % 1160) + '" cy="' + (14 + (i * 13) % 42) +
        '" r="' + (2 + (i % 3)) + '" fill="#2b3f5e" opacity="' + (0.32 + (i % 4) * 0.11) + '"/>';
    }
    var streak = '';
    for (i = 0; i < 14; i++) {
      streak += '<rect x="' + (60 + i * 82) + '" y="' + (118 + (i % 3) * 6) + '" width="' +
        (18 + (i % 5) * 12) + '" height="2.6" rx="1.3" fill="#ffffff" opacity=".2"/>';
    }
    return '<svg class="bg" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="iceGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#d3e5f2"/><stop offset=".55" stop-color="#bcd7e8"/>' +
        '<stop offset="1" stop-color="#9dc0da"/></linearGradient></defs>' +
      '<rect width="1200" height="300" fill="#0f1b2d"/>' +
      '<rect width="1200" height="70" fill="#16233a"/>' + crowd +
      '<rect y="70" width="1200" height="34" fill="#e7eff8"/>' +
      '<rect y="70" width="1200" height="3" fill="#b9c9dc"/>' +
      '<rect y="98" width="1200" height="6" fill="#c25348" opacity=".8"/>' +
      '<rect y="104" width="1200" height="196" fill="url(#iceGrad)"/>' + streak +
      '<ellipse cx="600" cy="120" rx="560" ry="10" fill="#ffffff" opacity=".3"/>' +
      '</svg>';
  }

  function bgUni() {
    var win = '', col = '', i;
    for (i = 0; i < 5; i++) col += '<rect x="' + (150 + i * 190) + '" y="70" width="22" height="160" fill="#243657"/>';
    for (i = 0; i < 4; i++) {
      win += '<rect x="' + (198 + i * 190) + '" y="104" width="76" height="58" rx="3" fill="#f6d27a" opacity=".5"/>';
      win += '<rect x="' + (232 + i * 190) + '" y="104" width="8" height="58" fill="#243657"/>';
    }
    return '<svg class="bg" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect width="1200" height="300" fill="#101a2e"/>' +
      '<rect x="90" y="46" width="1020" height="196" fill="#1b2a44"/>' +
      '<path d="M90 46 L600 8 L1110 46 Z" fill="#22344f"/>' +
      '<rect x="90" y="46" width="1020" height="9" fill="#2c4064"/>' + col + win +
      '<rect x="545" y="150" width="110" height="92" fill="#0f1a2b"/>' +
      '<rect x="545" y="150" width="110" height="5" fill="#f6d27a" opacity=".65"/>' +
      '<rect y="242" width="1200" height="58" fill="#dce7f3"/>' +
      '<ellipse cx="600" cy="246" rx="620" ry="10" fill="#ffffff" opacity=".55"/>' +
      '</svg>';
  }

  function bgAirport() {
    var mull = '', i;
    for (i = 0; i < 9; i++) mull += '<rect x="' + (120 + i * 120) + '" y="30" width="5" height="180" fill="#243657"/>';
    return '<svg class="bg" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect width="1200" height="300" fill="#13203a"/>' +
      '<rect x="90" y="24" width="1020" height="190" fill="#1d3350"/>' +
      '<rect x="90" y="24" width="1020" height="190" fill="none" stroke="#2c4064" stroke-width="5"/>' +
      '<g opacity=".45">' +
        '<path d="M760 176 l86 -34 l86 34 l-26 6 l-60 -12 l-60 12 z" fill="#8fb6d6"/>' +
        '<path d="M846 142 l46 -26 l0 22 z" fill="#8fb6d6"/>' +
        '<rect x="822" y="182" width="52" height="6" rx="3" fill="#8fb6d6"/>' +
      '</g>' + mull +
      '<rect x="1030" y="58" width="156" height="88" rx="4" fill="#0e1a2e"/>' +
      '<g fill="#f6d27a" opacity=".75">' +
        '<rect x="1042" y="70" width="86" height="4.5" rx="2.2"/>' +
        '<rect x="1042" y="84" width="112" height="4.5" rx="2.2"/>' +
        '<rect x="1042" y="98" width="64" height="4.5" rx="2.2"/>' +
        '<rect x="1042" y="112" width="96" height="4.5" rx="2.2"/>' +
      '</g>' +
      '<rect y="214" width="1200" height="86" fill="#16233a"/>' +
      '<rect y="214" width="1200" height="3" fill="#2c4064"/>' +
      '</svg>';
  }

  function bgFinale() {
    var sky = '', city = '', lit = '', i;
    for (i = 0; i < 44; i++) {
      sky += '<circle cx="' + (24 + (i * 71) % 1150) + '" cy="' + (10 + (i * 37) % 118) +
        '" r="' + (0.8 + (i % 3) * 0.7) + '" fill="#dfe8ff" opacity="' + (0.22 + (i % 4) * 0.15) + '"/>';
    }
    for (i = 0; i < 24; i++) {
      var h = 28 + (i * 17) % 68;
      city += '<rect x="' + (i * 52) + '" y="' + (250 - h) + '" width="42" height="' + (h + 20) + '" fill="#0c1524"/>';
    }
    for (i = 0; i < 32; i++) {
      lit += '<rect x="' + (14 + (i * 97) % 1120) + '" y="' + (198 + (i * 31) % 58) +
        '" width="4" height="5" fill="#f6d27a" opacity="' + (0.28 + (i % 5) * 0.14) + '"/>';
    }

    function burst(cx, cy, color, delay, scale) {
      var rays = '';
      for (var k = 0; k < 12; k++) {
        var a = (Math.PI * 2 / 12) * k;
        rays += '<line x1="0" y1="0" x2="' + (Math.cos(a) * 46) + '" y2="' + (Math.sin(a) * 46) +
          '" stroke="' + color + '" stroke-width="2.3" stroke-linecap="round"/>';
      }
      /* Сдвиг — на внешней группе, анимация масштаба — на внутренней.
         Раньше оба висели на одном элементе, и CSS-трансформация
         перебивала translate из атрибута: залпы улетали в точку 0,0. */
      return '<g transform="translate(' + cx + ' ' + cy + ')">' +
        '<g class="burst" style="--d:' + delay + 's;--s:' + scale + '">' +
        rays + '<circle r="4" fill="' + color + '"/></g></g>';
    }

    return '<svg class="bg" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#050a14"/><stop offset="1" stop-color="#16243a"/></linearGradient></defs>' +
      '<rect width="1200" height="300" fill="url(#nightSky)"/>' + sky + city + lit +
      burst(250, 90, '#f6d27a', 0, 1) +
      burst(600, 62, '#e8695c', 0.9, 1.15) +
      burst(950, 104, '#8fcbe8', 1.8, 0.9) +
      '<rect y="248" width="1200" height="52" fill="#dbe7f3" opacity=".9"/>' +
      '<ellipse cx="600" cy="254" rx="600" ry="9" fill="#ffffff" opacity=".5"/>' +

      /* ёлка с гирляндой, звездой и подарками */
      '<ellipse cx="1016" cy="246" rx="96" ry="12" fill="#f6d27a" opacity=".1"/>' +
      '<rect x="1009" y="232" width="14" height="18" rx="2" fill="#5a4632"/>' +
      '<path d="M1016 96 L1052 152 L980 152 Z" fill="#12392b"/>' +
      '<path d="M1016 130 L1062 196 L970 196 Z" fill="#0f3125"/>' +
      '<path d="M1016 168 L1074 236 L958 236 Z" fill="#0c281f"/>' +
      '<g opacity=".55" fill="#ffffff">' +
        '<path d="M1016 96 L1034 124 L998 124 Z" opacity=".5"/>' +
        '<path d="M970 196 L990 224 L950 224 Z" opacity=".35"/>' +
        '<path d="M1062 196 L1082 224 L1042 224 Z" opacity=".35"/>' +
      '</g>' +
      '<g>' +
        '<circle cx="1016" cy="126" r="4" fill="#f6d27a"/>' +
        '<circle cx="998" cy="146" r="3.4" fill="#e8695c"/>' +
        '<circle cx="1036" cy="142" r="3.4" fill="#8fcbe8"/>' +
        '<circle cx="1016" cy="176" r="4" fill="#f6d27a"/>' +
        '<circle cx="986" cy="204" r="3.4" fill="#8fcbe8"/>' +
        '<circle cx="1048" cy="198" r="3.6" fill="#e8695c"/>' +
        '<circle cx="1016" cy="222" r="3.4" fill="#f6d27a"/>' +
        '<circle cx="992" cy="228" r="3" fill="#e8695c"/>' +
        '<circle cx="1042" cy="226" r="3" fill="#f6d27a"/>' +
      '</g>' +
      '<path d="M1016 84 l3.4 7.4 8 .9-6 5 1.7 8-7.1-4.2-7.1 4.2 1.7-8-6-5 8-.9z" fill="#f6d27a"/>' +
      '<g>' +
        '<rect x="930" y="214" width="44" height="34" rx="3" fill="#c25348"/>' +
        '<rect x="948" y="214" width="8" height="34" fill="#f6d27a" opacity=".9"/>' +
        '<rect x="930" y="228" width="44" height="7" fill="#f6d27a" opacity=".9"/>' +
        '<path d="M948 214 q-9 -11 0 -11 q9 0 8 11" fill="#f6d27a"/>' +
        '<rect x="986" y="224" width="30" height="24" rx="2" fill="#2f5c47"/>' +
        '<rect x="998" y="224" width="6" height="24" fill="#e8eef7" opacity=".85"/>' +
        '<rect x="986" y="233" width="30" height="5" fill="#e8eef7" opacity=".85"/>' +
        '<rect x="1052" y="208" width="40" height="40" rx="3" fill="#8fb6d6"/>' +
        '<rect x="1068" y="208" width="7" height="40" fill="#f6d27a" opacity=".9"/>' +
        '<rect x="1052" y="225" width="40" height="6" fill="#f6d27a" opacity=".9"/>' +
        '<path d="M1071 208 q-8 -10 0 -10 q8 0 7 10" fill="#f6d27a"/>' +
      '</g>' +
      '</svg>';
  }

  var BG = { rink: bgRink, uni: bgUni, airport: bgAirport, finale: bgFinale };

  /* ================= сцены ================= */

  /* dur — сколько секунд длится сцена; cycle — длительность шага/толчка */
  var SCENES = [
    { bg: 'rink',    outfit: 'ice',   anim: 'skate', face: 1,  dur: 7,   cycle: 1.9,  label: 'rink' },
    { bg: 'uni',     outfit: 'lab',   anim: 'run',   face: 1,  dur: 7,   cycle: 0.55, label: 'uni' },
    { bg: 'rink',    outfit: 'ice',   anim: 'skate', face: -1, dur: 7,   cycle: 1.9,  label: 'rink' },
    { bg: 'airport', outfit: 'night', anim: 'run',   face: 1,  dur: 7,   cycle: 0.55, label: 'airport' },
    { bg: 'uni',     outfit: 'lab',   anim: 'run',   face: -1, dur: 7,   cycle: 0.55, label: 'uni' },
    { bg: 'finale',  outfit: 'night', anim: 'cheer', face: 1,  dur: 11,  cycle: 0.69, label: 'finale' }
  ];

  /* ================= разметка ================= */

  var t = LANG[lang];

  host.innerHTML =
    '<div class="story-head">' +
      '<p class="kicker story-kicker" id="storyKicker">' + t.kicker + '</p>' +
      '<h2 class="story-title" id="storyTitle">' + t.title + '</h2>' +
      '<p class="story-sub" id="storySub">' + t.sub + '</p>' +
    '</div>' +
    '<div class="story-stage" id="storyStage" aria-hidden="true">' +
      '<div class="story-label" id="storyLabel"></div>' +
      '<div class="story-dots" id="storyDots"></div>' +
    '</div>';

  var stage = host.querySelector('#storyStage');
  var labelEl = host.querySelector('#storyLabel');
  var dotsEl = host.querySelector('#storyDots');

  SCENES.forEach(function (sc, i) {
    var div = document.createElement('div');
    div.className = 'scene scene-' + sc.anim + ' outfit-' + sc.outfit + (sc.face < 0 ? ' is-back' : '');
    div.style.setProperty('--dur', sc.dur + 's');
    div.style.setProperty('--cycle', sc.cycle + 's');
    div.setAttribute('data-i', i);
    div.innerHTML = BG[sc.bg]() +
      '<div class="actor-wrap">' +
        '<div class="actor-shadow"></div>' +
        '<div class="actor-face" style="--face:' + sc.face + '">' +
          '<div class="actor-bob">' +
            '<div class="actor-lean">' + actor(sc.outfit) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    stage.appendChild(div);

    var dot = document.createElement('span');
    dot.className = 'story-dot';
    dotsEl.appendChild(dot);
  });

  var scenes = Array.prototype.slice.call(stage.querySelectorAll('.scene'));
  var dots = Array.prototype.slice.call(dotsEl.querySelectorAll('.story-dot'));

  var index = -1;

  function show(i) {
    if (i === index) return;
    index = i;

    scenes.forEach(function (el2, k) { el2.classList.toggle('is-active', k === i); });
    dots.forEach(function (el2, k) { el2.classList.toggle('is-on', k === i); });

    labelEl.textContent = LANG[lang].scenes[SCENES[i].label] || '';
    labelEl.classList.remove('is-in');
    void labelEl.offsetWidth;
    labelEl.classList.add('is-in');
  }

  /* ================= таймер ================= */

  var timer = null;

  function play() {
    if (timer) clearTimeout(timer);
    var wait = (index < 0 ? SCENES[0].dur : SCENES[index].dur) * 1000;
    timer = setTimeout(function () {
      show((index + 1) % SCENES.length);
      play();
    }, wait);
  }

  function restart() {
    if (timer) clearTimeout(timer);
    index = -1;
    show(0);
    play();
  }

  if (reduceMotion) {
    /* В системе отключены эффекты анимации: показываем финальный кадр статично */
    var last = scenes.length - 1;
    scenes.forEach(function (el2, k) { el2.classList.toggle('is-active', k === last); });
    dots.forEach(function (el2, k) { el2.classList.toggle('is-on', k === last); });
    index = last;
    labelEl.textContent = LANG[lang].scenes.finale;
    labelEl.classList.add('is-in');
  } else {
    restart();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (timer) clearTimeout(timer); }
      else play();
    });
  }

  /* страховка: если стили не подгрузились, полоса не должна схлопнуться */
  if (!stage.offsetHeight) {
    stage.style.height = '220px';
    stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
  }

  /* ================= язык ================= */

  document.addEventListener('ny:lang', function (e) {
    lang = (e.detail && e.detail.lang === 'en') ? 'en' : 'ru';
    var d = LANG[lang];
    host.querySelector('#storyKicker').textContent = d.kicker;
    host.querySelector('#storyTitle').textContent = d.title;
    host.querySelector('#storySub').textContent = d.sub;
    if (index >= 0) labelEl.textContent = d.scenes[SCENES[index].label] || '';
  });

  window.__story = {
    show: show,
    count: SCENES.length,
    pause: function () { if (timer) clearTimeout(timer); timer = null; },
    resume: play
  };

})();

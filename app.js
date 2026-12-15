/* =====================================================================
   Новогодний ящик — логика страницы
   Письма — letters.js, карта — world.js, настройки — config.js
   ===================================================================== */

(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var CFG = window.CONFIG || {};
  var WORLD = window.WORLD || { w: 1000, h: 526, countries: [] };
  var LETTERS = (window.LETTERS || []).filter(function (l) {
    return l && l.country && l.text;
  });

  var lang = 'ru';

  /* ================= i18n ================= */

  var DICT = {
    ru: {
      tKicker: 'зимняя почта',
      tTitle: 'Новогодний ящик',
      tLede: 'Письма из разных стран — поздравления, новости, маленькие истории.<br>Выберите страну на карте и откройте конверт.',
      tHint: 'нажмите на светящуюся точку',
      tFoot: 'Сделано вручную. Снежинки настоящие <span class="tick" aria-hidden="true">✳</span>',
      btnMap: 'Карта', btnList: 'Списком',
      tAdd: 'Добавить письмо',
      spDeco: 'Украшения', spSound: 'Звук', spAccent: 'Цвет',
      tAutoplay: 'включать музыку письма',
      motifSeal: 'тюленьчики', motifSkate: 'коньки', motifHoney: 'мёд', motifBauble: 'шары и ёлки',
      emptyNote: 'Пока ни одного письма. Ящик ждёт вашего первого конверта.',
      closeAria: 'Закрыть письмо', prevAria: 'Предыдущее письмо', nextAria: 'Следующее письмо',
      settingsAria: 'Настройки вида', playAria: 'Слушать',
      tFormTitle: 'Письмо в ящик',
      tFormSub: 'Напишите несколько строк. Письмо появится на карте.',
      tFCountry: 'Страна', tFCity: 'Город', tFAuthor: 'От кого', tFTitle: 'Заголовок', tFText: 'Текст письма',
      fSubmit: 'Отправить',
      fSending: 'Отправляем…',
      fOkEndpoint: 'Спасибо! Письмо улетело — оно появится на карте после проверки.',
      fOkLocal: 'Готово. Письмо сохранено на этом устройстве и уже на карте.',
      fNeedText: 'Напишите хотя бы пару строк.',
      fNeedShort: 'Слишком коротко — нужно хотя бы 20 символов.',
      fNeedCountry: 'Выберите страну.',
      fFail: 'Не получилось отправить. Попробуйте ещё раз чуть позже.',
      tGoogleOpen: 'Открыть форму Google',
      tGoogleNote: 'Форма откроется в новой вкладке. Страна подставится сама.',
      ownNote: 'Это ваше письмо, сохранённое на этом устройстве',
      ownDel: 'удалить',
      ownDeleted: 'Письмо удалено.',
      audioBlocked: 'Браузер не дал включить звук — нажмите ▶ в письме.'
    },
    en: {
      tKicker: 'winter mail',
      tTitle: "The New Year's Mailbox",
      tLede: 'Letters from around the world — greetings, news, small stories.<br>Pick a country on the map and open the envelope.',
      tHint: 'tap a glowing dot',
      tFoot: 'Made by hand. The snow is real <span class="tick" aria-hidden="true">✳</span>',
      btnMap: 'Map', btnList: 'List',
      tAdd: 'Add a letter',
      spDeco: 'Decorations', spSound: 'Sound', spAccent: 'Accent color',
      tAutoplay: 'play letter music',
      motifSeal: 'seals', motifSkate: 'skates', motifHoney: 'honey', motifBauble: 'baubles & trees',
      emptyNote: 'No letters yet. The mailbox is waiting for its first envelope.',
      closeAria: 'Close letter', prevAria: 'Previous letter', nextAria: 'Next letter',
      settingsAria: 'Display settings', playAria: 'Play',
      tFormTitle: 'A letter for the mailbox',
      tFormSub: 'Write a few lines. Your letter will appear on the map.',
      tFCountry: 'Country', tFCity: 'City', tFAuthor: 'From', tFTitle: 'Title', tFText: 'Letter',
      fSubmit: 'Send',
      fSending: 'Sending…',
      fOkEndpoint: 'Thank you! Your letter is on its way — it will appear after a quick check.',
      fOkLocal: 'Done. The letter is saved on this device and is already on the map.',
      fNeedText: 'Write at least a couple of lines.',
      fNeedShort: 'Too short — at least 20 characters, please.',
      fNeedCountry: 'Pick a country.',
      fFail: 'Could not send. Please try again a bit later.',
      tGoogleOpen: 'Open the Google Form',
      tGoogleNote: 'The form opens in a new tab. Your country is filled in for you.',
      ownNote: 'This is your letter, saved on this device',
      ownDel: 'delete',
      ownDeleted: 'Letter deleted.',
      audioBlocked: 'The browser blocked the sound — tap ▶ in the letter.'
    }
  };

  function t(key) { return DICT[lang][key]; }

  function el(id) { return document.getElementById(id); }

  /* ================= настройки ================= */

  var store = {
    get: function (k, def) {
      try {
        var v = localStorage.getItem('ny_' + k);
        return v === null ? def : JSON.parse(v);
      } catch (e) { return def; }
    },
    set: function (k, v) {
      try { localStorage.setItem('ny_' + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  var autoplayOn = CFG.autoplayAudio !== false && store.get('autoplay', true) !== false;

  /* ================= черновики посетителей ================= */

  var drafts = store.get('drafts', []) || [];

  function saveDrafts() { store.set('drafts', drafts); }

  function allLetters() {
    return LETTERS.concat(drafts.map(function (d) {
      var copy = {};
      for (var k in d) copy[k] = d[k];
      copy._local = true;
      return copy;
    }));
  }

  /* ================= имена стран ================= */

  var ruNames = {}, enNames = {};
  WORLD.countries.forEach(function (c) {
    if (!ruNames[c.c]) ruNames[c.c] = c.n;
    if (!enNames[c.c]) enNames[c.c] = c.e || c.n;
  });

  function countryName(code) {
    var m = lang === 'en' ? enNames : ruNames;
    return m[code] || code;
  }

  function pluralRu(n, one, few, many) {
    var n10 = n % 10, n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return one;
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
    return many;
  }

  function letterCountText(n) {
    if (lang === 'en') return n + ' letter' + (n === 1 ? '' : 's');
    return n + ' ' + pluralRu(n, 'письмо', 'письма', 'писем');
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function tl(letter, key) {
    if (lang === 'en' && letter[key + '_en']) return letter[key + '_en'];
    return letter[key];
  }

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= состояние писем ================= */

  var lettersByCode = {};
  var knownCodes = [];

  function reindex() {
    lettersByCode = {};
    allLetters().forEach(function (letter) {
      var code = String(letter.country).toUpperCase().trim();
      letter.country = code;
      if (!lettersByCode[code]) lettersByCode[code] = [];
      lettersByCode[code].push(letter);
    });
    knownCodes = Object.keys(lettersByCode).filter(function (code) {
      var ok = !!ruNames[code];
      if (!ok) console.warn('[Новогодний ящик] Неизвестный код страны: «' + code + '».');
      return ok;
    });
  }

  /* ================= карта ================= */

  var svg = el('map');
  var gLands = document.createElementNS(NS, 'g');
  var gPins = document.createElementNS(NS, 'g');
  var tooltip = el('tooltip');
  var toast = el('toast');

  svg.setAttribute('viewBox', '0 0 ' + WORLD.w + ' ' + WORLD.h);
  svg.appendChild(gLands);
  svg.appendChild(gPins);

  WORLD.countries.forEach(function (c) {
    var path = document.createElementNS(NS, 'path');
    path.setAttribute('d', c.d);
    path.setAttribute('class', 'land');
    path.setAttribute('data-code', c.c);
    gLands.appendChild(path);
  });

  var pinEls = {};

  function buildPins() {
    gPins.innerHTML = '';
    pinEls = {};

    knownCodes.forEach(function (code) {
      var meta = WORLD.countries.filter(function (c) { return c.c === code; })[0];
      if (!meta) return;
      var n = lettersByCode[code].length;

      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'pin');
      g.setAttribute('data-code', code);
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');

      var halo = document.createElementNS(NS, 'circle');
      halo.setAttribute('class', 'halo');
      halo.setAttribute('cx', meta.x);
      halo.setAttribute('cy', meta.y);
      halo.setAttribute('r', n > 1 ? 6 : 4.6);

      var dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('class', 'dot');
      dot.setAttribute('cx', meta.x);
      dot.setAttribute('cy', meta.y);
      dot.setAttribute('r', n > 1 ? 6 : 3.4);

      g.appendChild(halo);
      g.appendChild(dot);

      if (n > 1) {
        var badge = document.createElementNS(NS, 'text');
        badge.setAttribute('class', 'badge');
        badge.setAttribute('x', meta.x);
        badge.setAttribute('y', meta.y + 2.55);
        badge.setAttribute('text-anchor', 'middle');
        badge.textContent = n;
        g.appendChild(badge);
      }

      gPins.appendChild(g);
      pinEls[code] = g;
    });
  }

  function refreshLands() {
    Array.prototype.forEach.call(gLands.children, function (p) {
      var has = !!lettersByCode[p.getAttribute('data-code')];
      p.setAttribute('class', 'land' + (has ? ' has-letters' : ''));
    });
  }

  function refreshPinLabels() {
    knownCodes.forEach(function (code) {
      if (!pinEls[code]) return;
      pinEls[code].setAttribute('aria-label',
        countryName(code) + ' — ' + letterCountText(lettersByCode[code].length));
    });
  }

  function rebuild() {
    reindex();
    refreshLands();
    buildPins();
    refreshPinLabels();
    renderStats();
    renderList();
  }

  /* ================= тултип / тост ================= */

  function showTip(text, x, y) {
    tooltip.innerHTML = text;
    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';
    tooltip.classList.add('is-on');
  }
  function hideTip() { tooltip.classList.remove('is-on'); }

  svg.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var t2 = e.target;
    var code = t2.getAttribute && (t2.getAttribute('data-code') ||
      (t2.parentNode && t2.parentNode.getAttribute && t2.parentNode.getAttribute('data-code')));
    if (!code) { hideTip(); return; }
    var n = (lettersByCode[code] || []).length;
    var label = escapeHtml(countryName(code));
    showTip(n ? label + ' · <em>' + letterCountText(n) + '</em>' : label, e.clientX, e.clientY);
  });

  svg.addEventListener('pointerleave', hideTip);

  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 3200);
  }

  /* ================= аудио ================= */

  var audioEl = null;

  function setPlayingUI(on) {
    var btn = el('audioBtn');
    btn.querySelector('.ico-play').hidden = on;
    btn.querySelector('.ico-pause').hidden = !on;
    el('audioRow').querySelector('.audio-eq').classList.toggle('is-on', on);
  }

  function stopAudio() {
    if (audioEl) { audioEl.pause(); audioEl = null; }
    el('audioFill').style.width = '0%';
    setPlayingUI(false);
  }

  function loadAudio(letter, autoStart) {
    stopAudio();
    var row = el('audioRow');

    if (!letter.audio || !letter.audio.src) {
      row.hidden = true;
      row.dataset.src = '';
      return;
    }

    row.hidden = false;
    row.dataset.src = letter.audio.src;
    el('audioTitle').textContent = (lang === 'en' && letter.audio.title_en)
      ? letter.audio.title_en : (letter.audio.title || '');
    el('audioFill').style.width = '0%';

    if (!autoStart) { setPlayingUI(false); return; }

    audioEl = new Audio(letter.audio.src);
    audioEl.addEventListener('timeupdate', function () {
      if (audioEl && audioEl.duration) {
        el('audioFill').style.width = (audioEl.currentTime / audioEl.duration * 100) + '%';
      }
    });
    audioEl.addEventListener('ended', function () {
      setPlayingUI(false);
      el('audioFill').style.width = '0%';
    });

    var p = audioEl.play();
    if (p && p.catch) {
      p.then(function () { setPlayingUI(true); })
       .catch(function () { setPlayingUI(false); });
    } else {
      setPlayingUI(true);
    }
  }

  el('audioBtn').addEventListener('click', function () {
    var src = el('audioRow').dataset.src;
    if (!src) return;

    if (audioEl && !audioEl.paused) {
      audioEl.pause();
      setPlayingUI(false);
      return;
    }

    if (!audioEl) {
      loadAudio(lettersByCode[current.code][current.index], true);
      return;
    }

    audioEl.play().then(function () { setPlayingUI(true); })
      .catch(function () { setPlayingUI(false); });
  });

  /* ================= медиа-галерея ================= */

  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.hidden = true;
  lightbox.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="Закрыть">&times;</button>' +
    '<img class="lightbox-img" alt="">' +
    '<p class="lightbox-cap"></p>';
  document.body.appendChild(lightbox);

  function openLightbox(src, cap) {
    lightbox.querySelector('.lightbox-img').src = src;
    lightbox.querySelector('.lightbox-cap').textContent = cap || '';
    lightbox.hidden = false;
  }

  function closeLightbox() { lightbox.hidden = true; }

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);

  function mediaCaption(m) {
    if (lang === 'en' && m.caption_en) return m.caption_en;
    return m.caption || '';
  }

  function renderGallery(letter) {
    var box = el('letterBody');
    var prev = box.querySelector('.letter-gallery');
    if (prev) prev.remove();

    var items = (letter.media || []).filter(function (m) { return m && m.src; });
    if (!items.length) return;

    var gallery = document.createElement('div');
    gallery.className = 'letter-gallery';

    items.forEach(function (m) {
      var cap = mediaCaption(m);

      if (m.type === 'link') {
        var lfig = document.createElement('a');
        lfig.className = 'gallery-item is-link';
        lfig.href = m.src;
        lfig.target = '_blank';
        lfig.rel = 'noopener noreferrer';
        lfig.innerHTML =
          '<span class="gallery-link-inner">' +
            (m.poster ? '<img src="' + m.poster + '" alt="" loading="lazy">' : '') +
            '<span class="gallery-link-play" aria-hidden="true">\u25B6</span>' +
          '</span>' +
          (cap ? '<span class="gallery-cap">' + escapeHtml(cap) + '</span>' : '');
        gallery.appendChild(lfig);
        return;
      }

      if (m.type === 'video') {
        var vfig = document.createElement('figure');
        vfig.className = 'gallery-item is-video';
        vfig.innerHTML = '<video src="' + m.src + '"' +
          (m.poster ? ' poster="' + m.poster + '"' : '') +
          ' controls playsinline preload="metadata"></video>' +
          (cap ? '<figcaption class="gallery-cap">' + escapeHtml(cap) + '</figcaption>' : '');
        gallery.appendChild(vfig);
        return;
      }

      var fig = document.createElement('button');
      fig.type = 'button';
      fig.className = 'gallery-item';
      fig.innerHTML = '<img src="' + m.src + '" alt="' + escapeHtml(cap) + '" loading="lazy">' +
        (cap ? '<span class="gallery-cap">' + escapeHtml(cap) + '</span>' : '');
      fig.addEventListener('click', function () { openLightbox(m.src, cap); });
      gallery.appendChild(fig);
    });

    box.appendChild(gallery);
  }

  /* ================= письмо ================= */

  var overlay = el('overlay');
  var lastFocused = null;
  var current = { code: null, index: 0 };

  function openLetter(code, index) {
    var list = lettersByCode[code];
    if (!list || !list.length) return;

    current.code = code;
    lastCountry = code;
    current.index = Math.max(0, Math.min(index || 0, list.length - 1));
    renderLetter();

    lastFocused = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add('is-locked');
    el('closeBtn').focus();

    Array.prototype.forEach.call(
      gLands.querySelectorAll('[data-code="' + code + '"]'),
      function (p) { p.classList.add('is-lit'); }
    );
  }

  function renderLetter() {
    var list = lettersByCode[current.code];
    var letter = list[current.index];
    if (!letter) return;

    var place = countryName(current.code);
    var city = tl(letter, 'city');
    el('letterPlace').textContent = city ? city + ', ' + place : place;

    var meta = [];
    var author = tl(letter, 'author');
    if (author) meta.push(author);
    var date = tl(letter, 'date');
    if (date) meta.push(date);
    el('letterMeta').textContent = meta.join(' · ');
    el('letterMeta').hidden = !meta.length;

    var title = tl(letter, 'title');
    el('letterTitle').textContent = title || '';
    el('letterTitle').hidden = !title;

    var paragraphs = String(tl(letter, 'text')).split(/\n\s*\n/)
      .map(function (p) { return p.trim(); }).filter(Boolean);

    el('letterBody').innerHTML = paragraphs.map(function (p) {
      return '<p>' + escapeHtml(p).replace(/\n/g, '<br>') + '</p>';
    }).join('');

    el('letterSign').textContent = author ? '— ' + author : '';
    el('letterSign').hidden = !author;

    renderGallery(letter);
    loadAudio(letter, autoplayOn);

    var nav = el('letterNav');
    if (list.length > 1) {
      nav.hidden = false;
      el('navCount').textContent = (current.index + 1) + ' / ' + list.length;
    } else {
      nav.hidden = true;
    }

    var ownRow = el('ownRow');
    if (letter._local) {
      ownRow.hidden = false;
      el('ownNote').textContent = t('ownNote');
      el('ownDel').textContent = t('ownDel');
      el('ownDel').onclick = function () { deleteDraft(letter._id); };
    } else {
      ownRow.hidden = true;
    }

    var scroll = document.querySelector('.letter-scroll');
    if (scroll) scroll.scrollTop = 0;
  }

  function closeLetter() {
    overlay.hidden = true;
    document.body.classList.remove('is-locked');
    stopAudio();
    Array.prototype.forEach.call(
      gLands.querySelectorAll('.is-lit'),
      function (p) { p.classList.remove('is-lit'); }
    );
    if (lastFocused && lastFocused.focus) lastFocused.focus();
    lastFocused = null;
  }

  function step(delta) {
    var list = lettersByCode[current.code];
    if (!list || list.length < 2) return;
    current.index = (current.index + delta + list.length) % list.length;
    renderLetter();
  }

  function deleteDraft(id) {
    drafts = drafts.filter(function (d) { return d._id !== id; });
    saveDrafts();
    closeLetter();
    rebuild();
    showToast(t('ownDeleted'));
  }

  el('closeBtn').addEventListener('click', closeLetter);
  el('prevBtn').addEventListener('click', function () { step(-1); });
  el('nextBtn').addEventListener('click', function () { step(1); });

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeLetter();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lightbox.hidden) return closeLightbox();
    if (formOverlay.hidden === false && e.key === 'Escape') return closeForm();
    if (overlay.hidden) return;
    if (e.key === 'Escape') closeLetter();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  /* ================= клики по карте ================= */

  svg.addEventListener('click', function (e) {
    var t2 = e.target;
    var code = t2.getAttribute && t2.getAttribute('data-code');
    if (!code && t2.parentNode && t2.parentNode.getAttribute) {
      code = t2.parentNode.getAttribute('data-code');
    }
    if (!code) return;
    hideTip();

    if (lettersByCode[code]) {
      openLetter(code, 0);
    } else {
      showToast(lang === 'en'
        ? countryName(code) + ' is quiet for now — maybe the next letter will come from there.'
        : countryName(code) + ' пока молчит — может, следующее письмо придёт оттуда?');
    }
  });

  svg.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var code = e.target.getAttribute && e.target.getAttribute('data-code');
    if (!code || !lettersByCode[code]) return;
    e.preventDefault();
    openLetter(code, 0);
  });

  /* ================= список ================= */

  var listEl = el('countryList');

  function renderList() {
    listEl.innerHTML = '';
    var sorted = knownCodes.slice().sort(function (a, b) {
      return countryName(a).localeCompare(countryName(b), lang === 'en' ? 'en' : 'ru');
    });

    sorted.forEach(function (code) {
      var letters = lettersByCode[code];
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'country-item';
      btn.setAttribute('data-code', code);

      var cities = letters.map(function (l) { return tl(l, 'city'); })
        .filter(Boolean)
        .filter(function (v, i, arr) { return arr.indexOf(v) === i; });

      btn.innerHTML =
        '<span class="ci-flag">' + escapeHtml(code) + '</span>' +
        '<span class="ci-text">' +
          '<span class="ci-name">' + escapeHtml(countryName(code)) + '</span>' +
          '<span class="ci-sub">' + letterCountText(letters.length) +
            (cities.length ? ' · ' + escapeHtml(cities.join(', ')) : '') +
          '</span>' +
        '</span>';

      btn.addEventListener('click', function () { openLetter(code, 0); });
      li.appendChild(btn);
      listEl.appendChild(li);
    });

    var empty = !knownCodes.length;
    listEl.hidden = empty;
    el('emptyNote').hidden = !empty;
  }

  /* ================= вид ================= */

  var viewMap = el('viewMap');
  var viewList = el('viewList');
  var swButtons = document.querySelectorAll('.sw-btn');

  function setView(view) {
    var isList = view === 'list';
    viewMap.hidden = isList;
    viewList.hidden = !isList;
    Array.prototype.forEach.call(swButtons, function (b) {
      var on = b.getAttribute('data-view') === view;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  Array.prototype.forEach.call(swButtons, function (b) {
    b.addEventListener('click', function () { setView(b.getAttribute('data-view')); });
  });

  if (window.innerWidth < 720) setView('list');

  /* ================= счётчики ================= */

  var statsDone = false;

  function countUp(node, target) {
    if (reduceMotion || target === 0) { node.textContent = target; return; }
    var start = null, dur = 900;
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      node.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(frame);
      else node.textContent = target;
    }
    requestAnimationFrame(frame);
  }

  function renderStats() {
    var box = el('stats');
    var total = allLetters().filter(function (l) { return ruNames[l.country]; }).length;
    var skip = statsDone;
    statsDone = true;

    box.innerHTML = '';

    var s1 = document.createElement('span');
    s1.className = 'stat';
    var b1 = document.createElement('strong');
    b1.id = 'statLetters';
    s1.appendChild(b1);
    s1.appendChild(document.createTextNode(' ' + (lang === 'en'
      ? 'letter' + (total === 1 ? '' : 's')
      : pluralRu(total, 'письмо', 'письма', 'писем'))));

    var sep = document.createElement('span');
    sep.className = 'sep';
    sep.setAttribute('aria-hidden', 'true');
    sep.textContent = '·';

    var s2 = document.createElement('span');
    s2.className = 'stat';
    s2.appendChild(document.createTextNode(lang === 'en' ? 'from ' : 'из '));
    var b2 = document.createElement('strong');
    b2.id = 'statCountries';
    s2.appendChild(b2);
    s2.appendChild(document.createTextNode(' ' + (lang === 'en'
      ? 'countr' + (knownCodes.length === 1 ? 'y' : 'ies')
      : pluralRu(knownCodes.length, 'страны', 'стран', 'стран'))));

    box.appendChild(s1);
    box.appendChild(sep);
    box.appendChild(s2);

    if (skip) {
      b1.textContent = total;
      b2.textContent = knownCodes.length;
    } else {
      countUp(b1, total);
      countUp(b2, knownCodes.length);
    }
  }

  /* ================= язык ================= */

  var langButtons = document.querySelectorAll('.lang-btn');

  function applyStaticLang() {
    el('tKicker').textContent = t('tKicker');
    el('tTitle').textContent = t('tTitle');
    el('tLede').innerHTML = t('tLede');
    el('tHint').textContent = t('tHint');
    el('tFoot').innerHTML = t('tFoot');
    el('btnMap').textContent = t('btnMap');
    el('btnList').textContent = t('btnList');
    el('tAdd').textContent = t('tAdd');
    el('spDeco').textContent = t('spDeco');
    el('spSound').textContent = t('spSound');
    el('spAccent').textContent = t('spAccent');
    el('tAutoplay').textContent = t('tAutoplay');
    ['seal', 'skate', 'honey', 'bauble'].forEach(function (m) {
      var node = document.querySelector('[data-motif-label="' + m + '"]');
      if (node) node.textContent = t('motif' + m.charAt(0).toUpperCase() + m.slice(1));
    });
    el('emptyNote').textContent = t('emptyNote');
    el('closeBtn').setAttribute('aria-label', t('closeAria'));
    el('prevBtn').setAttribute('aria-label', t('prevAria'));
    el('nextBtn').setAttribute('aria-label', t('nextAria'));
    el('settingsBtn').setAttribute('aria-label', t('settingsAria'));
    el('audioBtn').setAttribute('aria-label', t('playAria'));

    el('tFormTitle').textContent = t('tFormTitle');
    el('tFormSub').textContent = t('tFormSub');
    el('tFCountry').textContent = t('tFCountry');
    el('tFCity').textContent = t('tFCity');
    el('tFAuthor').textContent = t('tFAuthor');
    el('tFTitle').textContent = t('tFTitle');
    el('tFText').textContent = t('tFText');
    el('fSubmit').textContent = t('fSubmit');
    el('formCloseBtn').setAttribute('aria-label', t('closeAria'));

    var gfOpenEl = el('gfOpen'), gfNoteEl = el('gfNote'), addExtEl = el('tAddExt');
    if (gfOpenEl) {
      gfOpenEl.textContent = t('tGoogleOpen');
      gfOpenEl.title = t('tGoogleNote');
    }
    if (gfNoteEl) gfNoteEl.hidden = !(gfEnabled() && GF.mode === 'modal');
    if (addExtEl) addExtEl.hidden = !(gfEnabled() && GF.mode !== 'modal');

    document.documentElement.lang = lang;
    fillCountrySelect();
  }

  function setLang(next) {
    lang = next;
    Array.prototype.forEach.call(langButtons, function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticLang();
    rebuild();
    updateCountdownLabels();
    document.dispatchEvent(new CustomEvent('ny:lang', { detail: { lang: lang } }));
    if (!overlay.hidden) renderLetter();
  }

  Array.prototype.forEach.call(langButtons, function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  /* ================= настройки ================= */

  var settingsBtn = el('settingsBtn');
  var settingsPanel = el('settingsPanel');

  function closeSettings() {
    settingsPanel.hidden = true;
    settingsBtn.setAttribute('aria-expanded', 'false');
  }

  settingsBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = settingsPanel.hidden;
    settingsPanel.hidden = !open;
    settingsBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  settingsPanel.addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('click', closeSettings);

  Array.prototype.forEach.call(document.querySelectorAll('[data-motif]'), function (chk) {
    var name = chk.getAttribute('data-motif');
    document.body.classList.toggle('motif-' + name + '-on', chk.checked);
    chk.addEventListener('change', function () {
      document.body.classList.toggle('motif-' + name + '-on', chk.checked);
    });
  });

  var autoplayChk = el('autoplayChk');
  autoplayChk.checked = autoplayOn;
  autoplayChk.addEventListener('change', function () {
    autoplayOn = autoplayChk.checked;
    store.set('autoplay', autoplayOn);
  });

  Array.prototype.forEach.call(document.querySelectorAll('.swatch'), function (sw) {
    sw.addEventListener('click', function () {
      var accent = sw.getAttribute('data-accent');
      if (accent === 'gold') document.documentElement.removeAttribute('data-accent');
      else document.documentElement.setAttribute('data-accent', accent);
      Array.prototype.forEach.call(document.querySelectorAll('.swatch'), function (s) {
        s.classList.toggle('is-active', s === sw);
      });
    });
  });

  /* ================= форма ================= */

  var formOverlay = el('formOverlay');
  var form = el('letterForm');
  var formStatus = el('formStatus');
  var fCountry = el('fCountry');

  function fillCountrySelect() {
    var prev = fCountry.value;
    var codes = WORLD.countries.slice().sort(function (a, b) {
      return countryName(a.c).localeCompare(countryName(b.c), lang === 'en' ? 'en' : 'ru');
    });
    fCountry.innerHTML = '<option value="">—</option>' + codes.map(function (c) {
      return '<option value="' + c.c + '">' + escapeHtml(countryName(c.c)) + '</option>';
    }).join('');
    if (prev) fCountry.value = prev;
  }

  /* ================= Google Форма ================= */

  var GF = CFG.googleForm || null;
  var lastCountry = '';

  function gfEnabled() {
    return !!(GF && GF.enabled !== false && GF.base);
  }

  function gfCountryValue(code) {
    if (!code) return '';
    if (GF.countryValues && GF.countryValues[code]) return GF.countryValues[code];
    return countryName(code) || '';
  }

  function googleFormUrl(code) {
    if (!gfEnabled()) return '';
    var url = GF.base;
    var entry = String(GF.entryCountry || '').replace(/[^0-9]/g, '');
    var value = gfCountryValue(code);
    if (entry && value) {
      url += (url.indexOf('?') === -1 ? '?' : '&')
        + 'usp=pp_url&entry.' + entry + '=' + encodeURIComponent(value);
    }
    return url;
  }

  function openGoogleForm(code) {
    var url = googleFormUrl(code);
    if (!url) return false;
    var w = window.open(url, '_blank');
    if (w) {
      try { w.opener = null; } catch (err) {}
      return true;
    }
    showToast(url);
    return false;
  }

  var gfOpenBtn = el('gfOpen');
  if (gfOpenBtn) {
    gfOpenBtn.addEventListener('click', function () {
      openGoogleForm(el('fCountry') ? el('fCountry').value : lastCountry);
    });
  }

  function openForm() {
    formStatus.textContent = '';
    formStatus.className = 'form-status';
    formOverlay.hidden = false;
    document.body.classList.add('is-locked');
    setTimeout(function () { el('fCity').focus(); }, 60);
  }

  function closeForm() {
    formOverlay.hidden = true;
    if (overlay.hidden) document.body.classList.remove('is-locked');
  }

  el('addBtn').addEventListener('click', function () {
    if (gfEnabled() && GF.mode !== 'modal') {
      openGoogleForm(lastCountry);
      return;
    }
    openForm();
  });
  el('formCloseBtn').addEventListener('click', closeForm);
  formOverlay.addEventListener('click', function (e) {
    if (e.target === formOverlay) closeForm();
  });

  function setStatus(msg, kind) {
    formStatus.textContent = msg;
    formStatus.className = 'form-status' + (kind ? ' is-' + kind : '');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (el('fGotcha').value) return; // бот

    var country = fCountry.value;
    var text = el('fText').value.trim();

    if (!country) { setStatus(t('fNeedCountry'), 'err'); fCountry.focus(); return; }
    if (!text) { setStatus(t('fNeedText'), 'err'); el('fText').focus(); return; }
    if (text.length < (CFG.minTextLength || 20)) {
      setStatus(t('fNeedShort'), 'err'); el('fText').focus(); return;
    }

    var payload = {
      country: country,
      city: el('fCity').value.trim(),
      author: el('fAuthor').value.trim(),
      title: el('fTitle').value.trim(),
      date: new Date().toLocaleDateString(lang === 'en' ? 'en-GB' : 'ru-RU', {
        day: 'numeric', month: 'long'
      }),
      text: text
    };

    var endpoint = (CFG.formEndpoint || '').trim();

    if (endpoint) {
      el('fSubmit').disabled = true;
      setStatus(t('fSending'));

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        form.reset();
        setStatus(t('fOkEndpoint'), 'ok');
        el('fSubmit').disabled = false;
        setTimeout(closeForm, 2600);
      }).catch(function () {
        el('fSubmit').disabled = false;
        setStatus(t('fFail'), 'err');
      });

      return;
    }

    if (CFG.allowLocalDrafts === false) { setStatus(t('fFail'), 'err'); return; }

    payload._id = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    drafts.push(payload);
    saveDrafts();

    form.reset();
    setStatus(t('fOkLocal'), 'ok');
    rebuild();
    setTimeout(function () { closeForm(); openLetter(payload.country, 0); }, 900);
  });

  /* ================= гирлянда ================= */

  (function buildGarland() {
    var wire = el('garlandWire');
    var box = el('garlandBulbs');
    if (!wire || !box) return;

    var len = wire.getTotalLength();
    var count = 26;
    var colors = ['#f6d27a', '#e8695c', '#8fcbe8', '#a8d08d', '#f6d27a'];

    for (var i = 0; i <= count; i++) {
      var pt = wire.getPointAtLength(len * (i / count));
      var color = colors[i % colors.length];

      var g = document.createElementNS(NS, 'g');

      var glow = document.createElementNS(NS, 'circle');
      glow.setAttribute('cx', pt.x);
      glow.setAttribute('cy', pt.y + 4);
      glow.setAttribute('r', 9);
      glow.setAttribute('fill', color);
      glow.setAttribute('opacity', '.16');
      glow.setAttribute('class', 'bulb-glow');
      glow.style.animationDelay = (i * 0.19) + 's';

      var bulb = document.createElementNS(NS, 'ellipse');
      bulb.setAttribute('cx', pt.x);
      bulb.setAttribute('cy', pt.y + 5);
      bulb.setAttribute('rx', 3.4);
      bulb.setAttribute('ry', 4.6);
      bulb.setAttribute('fill', color);
      bulb.setAttribute('class', 'bulb-glow');
      bulb.style.animationDelay = (i * 0.19) + 's';

      var cap = document.createElementNS(NS, 'rect');
      cap.setAttribute('x', pt.x - 1.6);
      cap.setAttribute('y', pt.y - 0.4);
      cap.setAttribute('width', 3.2);
      cap.setAttribute('height', 2.6);
      cap.setAttribute('rx', 1);
      cap.setAttribute('fill', '#3a4a63');

      g.appendChild(glow);
      g.appendChild(bulb);
      g.appendChild(cap);
      box.appendChild(g);
    }
  })();

  /* ================= снег ================= */

  (function snow() {
    if (reduceMotion) return;
    var canvas = el('snow');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, flakes = [], running = true;

    function makeFlake(anyY) {
      var depth = Math.random();
      return {
        x: Math.random() * W,
        y: anyY ? Math.random() * H : -12,
        r: 0.7 + depth * 2.0,
        vy: 0.22 + depth * 0.75,
        vx: -0.18 + Math.random() * 0.36,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.004 + Math.random() * 0.01,
        alpha: 0.16 + depth * 0.5
      };
    }

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = Math.round(Math.min(Math.max(W * H / 16000, 45), 170));
      flakes = [];
      for (var i = 0; i < target; i++) flakes.push(makeFlake(true));
    }

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.sway += f.swaySpeed;
        f.x += f.vx + Math.sin(f.sway) * 0.35;
        f.y += f.vy;
        if (f.y > H + 12) { flakes[i] = makeFlake(false); continue; }
        if (f.x < -20) f.x = W + 20;
        if (f.x > W + 20) f.x = -20;
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        ctx.fillStyle = '#e8eefc';
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) running = false;
      else if (!running) { running = true; requestAnimationFrame(tick); }
    });

    window.addEventListener('resize', function () {
      clearTimeout(resize._t);
      resize._t = setTimeout(resize, 220);
    });

    resize();
    requestAnimationFrame(tick);
  })();

  /* ================= блёстки ================= */

  (function sparkles() {
    if (reduceMotion) return;
    var canvas = el('sparkles');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, dots = [], running = true;

    function make() {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.6 + Math.random() * 1.6,
        ph: Math.random() * Math.PI * 2,
        sp: 0.6 + Math.random() * 1.4,
        hue: Math.random() < 0.7 ? '246,210,122' : '200,225,255'
      };
    }

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(Math.max(W * H / 26000, 22), 80));
      dots = [];
      for (var i = 0; i < n; i++) dots.push(make());
    }

    var t0 = 0;
    function tick(ts) {
      if (!running) return;
      if (!t0) t0 = ts;
      var time = (ts - t0) / 1000;
      ctx.clearRect(0, 0, W, H);

      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var a = 0.18 + 0.42 * (0.5 + 0.5 * Math.sin(time * d.sp + d.ph));
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, 6.2832);
        ctx.fillStyle = 'rgba(' + d.hue + ',1)';
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) running = false;
      else if (!running) { running = true; t0 = 0; requestAnimationFrame(tick); }
    });

    window.addEventListener('resize', function () {
      clearTimeout(resize._t);
      resize._t = setTimeout(resize, 220);
    });

    resize();
    requestAnimationFrame(tick);
  })();

  /* ================= обратный отсчёт ================= */

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function nextNewYear(now) {
    var target = new Date(now.getFullYear(), 11, 31, 24, 0, 0);
    if (now >= target) target = new Date(now.getFullYear() + 1, 11, 31, 24, 0, 0);
    return target;
  }

  function updateCountdownLabels() {
    var L = lang === 'en'
      ? { d: 'days', h: 'hours', m: 'min', s: 'sec' }
      : { d: 'дней', h: 'часов', m: 'минут', s: 'секунд' };
    el('cdDaysLabel').textContent = L.d;
    el('cdHoursLabel').textContent = L.h;
    el('cdMinsLabel').textContent = L.m;
    el('cdSecsLabel').textContent = L.s;
  }

  function tickCountdown() {
    var now = new Date();
    var totalSec = Math.floor(Math.max(0, nextNewYear(now) - now) / 1000);
    el('cdDays').textContent = Math.floor(totalSec / 86400);
    el('cdHours').textContent = pad2(Math.floor((totalSec % 86400) / 3600));
    el('cdMins').textContent = pad2(Math.floor((totalSec % 3600) / 60));
    el('cdSecs').textContent = pad2(totalSec % 60);
  }

  /* ================= старт ================= */

  applyStaticLang();
  rebuild();
  updateCountdownLabels();
  tickCountdown();
  setInterval(tickCountdown, 1000);

})();

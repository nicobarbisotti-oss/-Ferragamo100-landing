/* Ferragamo 100 · v2 */
(function () {
  'use strict';

  /* ================= CONFIG ================= */
  var CONFIG = {
    endpoint: '',           // URL del CRM / webhook. Vuoto = i lead vanno solo in console.
    campaign: 'ferragamo100',
    maxModels: 2,
    bookingDaysAhead: 21
  };

  /* ================= CONTENUTI (modificare qui) =================
     Foto: assets/img/<id>.jpg (capsule) · assets/img/archivio-<anno>.jpg e assets/img/2027-<id>.jpg (percorso) */
  var CONTENT = {
    looks: [
      { id: 'vara-100',       name: { it: 'Décolleté Vara 100', en: 'Vara 100 Pump' }, ref: { it: 'Scarpe · dal 1978', en: 'Shoes · from 1978' } },
      { id: 'rainbow-100',    name: { it: 'Sandalo Rainbow 100', en: 'Rainbow 100 Sandal' }, ref: { it: 'Scarpe · dal 1938', en: 'Shoes · from 1938' } },
      { id: 'invisible-100',  name: { it: 'Sandalo Invisible 100', en: 'Invisible 100 Sandal' }, ref: { it: 'Scarpe · dal 1947', en: 'Shoes · from 1947' } },
      { id: 'zeppa-100',      name: { it: 'Zeppa 100', en: 'Wedge 100' }, ref: { it: 'Scarpe · dal 1937', en: 'Shoes · from 1937' } },
      { id: 'hug-100',        name: { it: 'Borsa Hug 100', en: 'Hug 100 Bag' }, ref: { it: 'Borse · capsule 2027', en: 'Bags · 2027 capsule' } },
      { id: 'tornabuoni-100', name: { it: 'Cappotto Tornabuoni 100', en: 'Tornabuoni 100 Coat' }, ref: { it: 'Abbigliamento · dal 1927', en: 'Ready-to-wear · from 1927' } }
    ],
    stations: [
      { n: '01', year: '1927', look: 'tornabuoni-100', tag: { it: 'Firenze', en: 'Florence' },
        title: { it: 'Il ritorno da Hollywood', en: 'Back from Hollywood' },
        text: { it: 'Dopo gli anni a Hollywood, Salvatore torna in Italia e apre la sua bottega a Firenze: forme in legno, schizzi, le prime clienti. È l\'inizio di tutto.', en: 'After his Hollywood years, Salvatore returns to Italy and opens his workshop in Florence: wooden lasts, sketches, the first clients. Where it all begins.' } },
      { n: '02', year: '1937', look: 'zeppa-100', tag: { it: 'Brevetto', en: 'Patent' },
        title: { it: 'La zeppa in sughero', en: 'The cork wedge' },
        text: { it: 'Con l\'acciaio introvabile, Salvatore inventa la zeppa in sughero e la brevetta. Diventa una delle forme più copiate del secolo.', en: 'With steel scarce, Salvatore invents the cork wedge and patents it. It becomes one of the most copied shapes of the century.' } },
      { n: '03', year: '1938', look: 'rainbow-100', tag: { it: 'Hollywood', en: 'Hollywood' },
        title: { it: 'Il sandalo Rainbow', en: 'The Rainbow sandal' },
        text: { it: 'Strati di colore su una zeppa morbida, creati per Judy Garland. Per i 100 anni tornano nei toni della capsule.', en: 'Layers of colour on a soft platform, created for Judy Garland. For the centenary they return in the capsule\'s tones.' } },
      { n: '04', year: '1947', look: 'invisible-100', tag: { it: 'Brevetto', en: 'Patent' },
        title: { it: 'Il sandalo Invisible', en: 'The Invisible sandal' },
        text: { it: 'Una tomaia in filo di nylon trasparente che vale a Salvatore il Neiman Marcus Award. Leggerezza assoluta, allora come oggi.', en: 'A transparent nylon-thread upper that earned Salvatore the Neiman Marcus Award. Pure lightness, then and now.' } },
      { n: '05', year: '1978', look: 'vara-100', tag: { it: 'Icona', en: 'Icon' },
        title: { it: 'Vara e il suo fiocco', en: 'Vara and its bow' },
        text: { it: 'Disegnata da Fiamma Ferragamo, con il fiocco in gros-grain: il classico di casa. Per i 100 anni cambia materiali, non carattere.', en: 'Designed by Fiamma Ferragamo, with its grosgrain bow: the house classic. For the centenary it changes materials, not character.' } }
    ]
  };

  /* ================= TESTI IT / EN ================= */
  var I18N = {
    it: {
      skip: 'Vai alla prenotazione',
      'menu.k1': '100 anni, una notte', 'menu.21': '21:00', 'menu.cena': 'La Cena', 'menu.capsule': 'La Capsule', 'menu.k2': 'Due modi, zero pressioni',
      'hero.tag': '100 anni, una notte', 'hero.cue': 'Scorri per scoprire di più', 'hero.sr': 'Alle 21:00 tutti pubblicano insieme',
      'hero.place': 'Palazzo di Salvatore · Firenze', 'hero.clock': 'Ora a Firenze', 'hero.guest': 'Visto nelle storie di {h}',
      'ch1.tag': 'Trenta ospiti, una sola tavola', 'ch1.t1': 'La', 'ch1.t2': 'Cena', 'ch1.when': 'Una notte', 'ch1.where': 'Palazzo di Salvatore, Firenze',
      'ch2.tag': 'Un museo per una notte', 'ch2.when': 'Il percorso', 'ch2.where': 'Brevetti, calzature e capi d\'archivio',
      'ch3.tag': 'Indossata da tutti', 'ch3.t1': 'La', 'ch3.t2': 'Capsule', 'ch3.when': '100 anni', 'ch3.where': 'Visto alla Cena',
      more: 'Scopri di più',
      'hs.title': 'Firenze, dove tutto comincia',
      'hs.p': 'Nel 1927 Salvatore torna da Hollywood e apre la sua bottega a Firenze. Cento anni dopo, la notte dei 100 anni trasforma il suo palazzo in un museo: calzature, capi e brevetti d\'archivio, ognuno accanto alla sua reinterpretazione di oggi.',
      'hs.line': 'Un museo per una notte',
      'hs.b.title': 'Brevetti, forme, Hollywood',
      'hs.b.p': 'Oltre trecentocinquanta brevetti, le forme in legno delle star, gli schizzi a matita. Il percorso mette a confronto diretto i pezzi del 1927 e le loro versioni del 2027, e rende visibile un secolo di invenzione.',
      'hs.b.echo': 'Un secolo di invenzione', 'hs.end': 'Tra archivio e domani', 'hs.end.cta': 'Scopri la capsule',
      'st.archive': 'Archivio', 'st.now': 'Capsule 2027', 'st.try': 'Prova questo modello',
      'v.title': 'Un solo istante', 'v.p': 'Alle 21:00 i trenta ospiti hanno pubblicato insieme, dal palazzo di Firenze, con la capsule dei 100 anni addosso. Vlog, reel, storie: la notte raccontata da chi c\'era.', 'v.cta': 'Guarda #Ferragamo100',
      'cap.title': 'Visto alla Cena', 'cap.p': 'I pezzi della capsule dei 100 anni indossati dagli ospiti. Scegline fino a due: li troverai pronti in boutique, oppure in cima alla tua lista Early Access.',
      'cap.select': 'Seleziona', 'cap.selected': 'Selezionato',
      'book.k': 'Due modi, zero pressioni', 'book.sr': 'Scegli come vivere la capsule',
      'mode.r': 'Scegli 1 o 2 modelli, la boutique più vicina e l\'orario: li trovi pronti nella tua taglia, senza obbligo d\'acquisto.',
      'mode.e': 'Entra nella lista prioritaria e acquista online 48 ore prima del lancio ufficiale.',
      'f.models': 'Modello d\'interesse', 'f.boutique': 'Boutique', 'f.date': 'Giorno', 'f.slot': 'Fascia oraria', 'f.slot.ph': 'Scegli',
      'f.city': 'Città', 'f.name': 'Nome', 'f.contact': 'Email o telefono',
      'f.marketing': 'Voglio ricevere la newsletter Ferragamo con novità, inviti ed eventi.',
      'f.legal': 'Inviando il modulo dichiari di aver letto l\'<a href="https://www.ferragamo.com/shop/ita/it/privacy-policy" target="_blank" rel="noopener">informativa privacy</a>. Nessun obbligo d\'acquisto.',
      'f.submit.r': 'Prenota la prova', 'f.submit.e': 'Entra in lista', 'f.sending': 'Invio in corso…',
      'e.models': 'Scegli almeno un modello (massimo due).', 'e.boutique': 'Scegli la boutique.',
      'e.date': 'Scegli un giorno tra domani e le prossime tre settimane.', 'e.slot': 'Scegli una fascia oraria.',
      'e.city': 'Scrivi la tua città.', 'e.name': 'Scrivi il tuo nome.',
      'e.contact': 'Scrivi un\'email (es. giulia@email.it) o un telefono (es. +39 333 123 4567).',
      'e.send': 'Invio non riuscito. Controlla la connessione e riprova.',
      'done.r.k': 'Prova prenotata', 'done.r.t': 'Ti aspettiamo', 'done.r.p': 'Boutique di {b}, {d}, {s}. Troverai pronti: {m}. Ti abbiamo inviato la conferma.',
      'done.e.k': 'Early Access', 'done.e.t': 'Sei in lista', 'done.e.p': 'Ti scriveremo 48 ore prima del lancio ufficiale con il tuo accesso prioritario. In cima alla lista: {m}.',
      'done.ics': 'Aggiungi al calendario', 'done.again': 'Torna al modulo', 'ics.title': 'Ferragamo · Prova capsule 100 anni',
      'sticky.r': 'Prova in boutique',
      'faq.title': 'Domande frequenti',
      'faq.q1': 'Devo acquistare se prenoto la prova?', 'faq.a1': 'No. Reserve & Try serve solo a trovare i modelli pronti nella tua taglia. Nessun obbligo d\'acquisto.',
      'faq.q2': 'Quando apre l\'Early Access?', 'faq.a2': '48 ore prima del lancio ufficiale online. Ti avvisiamo con un messaggio e un link personale.',
      'faq.q3': 'Posso cambiare boutique o orario?', 'faq.a3': 'Sì: rispondi al messaggio di conferma o contatta il Client Service e spostiamo l\'appuntamento.',
      'footer.legal': 'Concept di progetto accademico · non affiliato a Salvatore Ferragamo S.p.A. · #Ferragamo100'
    },
    en: {
      skip: 'Skip to booking',
      'menu.k1': '100 years, one night', 'menu.21': '9 pm', 'menu.cena': 'The Dinner', 'menu.capsule': 'The Capsule', 'menu.k2': 'Two ways, no pressure',
      'hero.tag': '100 years, one night', 'hero.cue': 'Scroll to discover more', 'hero.sr': 'At 9 pm everyone posts together',
      'hero.place': 'Salvatore\'s palazzo · Florence', 'hero.clock': 'Time in Florence', 'hero.guest': 'Seen in {h}\'s stories',
      'ch1.tag': 'Thirty guests, one table', 'ch1.t1': 'The', 'ch1.t2': 'Dinner', 'ch1.when': 'One night', 'ch1.where': 'Salvatore\'s palazzo, Florence',
      'ch2.tag': 'A museum for one night', 'ch2.when': 'The exhibition', 'ch2.where': 'Archive patents, shoes and garments',
      'ch3.tag': 'Worn by everyone', 'ch3.t1': 'The', 'ch3.t2': 'Capsule', 'ch3.when': '100 years', 'ch3.where': 'Seen at the Dinner',
      more: 'Discover more',
      'hs.title': 'Florence, where it all begins',
      'hs.p': 'In 1927 Salvatore returns from Hollywood and opens his workshop in Florence. A hundred years later, the centenary night turns his palazzo into a museum: archive shoes, garments and patents, each beside its contemporary reinterpretation.',
      'hs.line': 'A museum for one night',
      'hs.b.title': 'Patents, lasts, Hollywood',
      'hs.b.p': 'More than three hundred and fifty patents, the stars\' wooden lasts, pencil sketches. The exhibition sets the 1927 pieces directly against their 2027 versions, making a century of invention visible.',
      'hs.b.echo': 'A century of invention', 'hs.end': 'Between archive and tomorrow', 'hs.end.cta': 'Discover the capsule',
      'st.archive': 'Archive', 'st.now': '2027 capsule', 'st.try': 'Try this piece',
      'v.title': 'One single moment', 'v.p': 'At 9 pm all thirty guests posted together from the Florence palazzo, wearing the centenary capsule. Vlogs, reels, stories: the night told by those who were there.', 'v.cta': 'See #Ferragamo100',
      'cap.title': 'Seen at the Dinner', 'cap.p': 'The centenary capsule pieces worn by the guests. Choose up to two: they will be waiting in boutique, or at the top of your Early Access list.',
      'cap.select': 'Select', 'cap.selected': 'Selected',
      'book.k': 'Two ways, no pressure', 'book.sr': 'Choose how to experience the capsule',
      'mode.r': 'Pick 1 or 2 pieces, your nearest boutique and a time: they will be ready in your size, with no obligation to buy.',
      'mode.e': 'Join the priority list and shop online 48 hours before the official launch.',
      'f.models': 'Piece of interest', 'f.boutique': 'Boutique', 'f.date': 'Day', 'f.slot': 'Time slot', 'f.slot.ph': 'Choose',
      'f.city': 'City', 'f.name': 'Name', 'f.contact': 'Email or phone',
      'f.marketing': 'I would like to receive the Ferragamo newsletter with news, invitations and events.',
      'f.legal': 'By submitting you confirm you have read the <a href="https://www.ferragamo.com/shop/gbr/en/privacy-policy" target="_blank" rel="noopener">privacy notice</a>. No obligation to buy.',
      'f.submit.r': 'Book the try-on', 'f.submit.e': 'Join the list', 'f.sending': 'Sending…',
      'e.models': 'Choose at least one piece (two at most).', 'e.boutique': 'Choose a boutique.',
      'e.date': 'Choose a day between tomorrow and the next three weeks.', 'e.slot': 'Choose a time slot.',
      'e.city': 'Enter your city.', 'e.name': 'Enter your name.',
      'e.contact': 'Enter an email (e.g. giulia@email.com) or a phone number (e.g. +39 333 123 4567).',
      'e.send': 'Sending failed. Check your connection and try again.',
      'done.r.k': 'Try-on booked', 'done.r.t': 'See you soon', 'done.r.p': '{b} boutique, {d}, {s}. Ready for you: {m}. We have sent your confirmation.',
      'done.e.k': 'Early Access', 'done.e.t': 'You\'re on the list', 'done.e.p': 'We will write 48 hours before the official launch with your priority access. Top of your list: {m}.',
      'done.ics': 'Add to calendar', 'done.again': 'Back to the form', 'ics.title': 'Ferragamo · Centenary capsule try-on',
      'sticky.r': 'Try in boutique',
      'faq.title': 'FAQ',
      'faq.q1': 'Do I have to buy if I book a try-on?', 'faq.a1': 'No. Reserve & Try simply has the pieces ready in your size. No obligation to buy.',
      'faq.q2': 'When does Early Access open?', 'faq.a2': '48 hours before the official online launch. We will send you a message with a personal link.',
      'faq.q3': 'Can I change boutique or time?', 'faq.a3': 'Yes: reply to your confirmation message or contact Client Service and we will move your appointment.',
      'footer.legal': 'Academic project concept · not affiliated with Salvatore Ferragamo S.p.A. · #Ferragamo100'
    }
  };

  /* ================= UTILITÀ ================= */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var params = new URLSearchParams(location.search);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = { lang: 'it', mode: 'reserve', selected: [], guest: '' };
  var form = $('#leadForm');
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function t(k, vars) {
    var s = (I18N[state.lang] && I18N[state.lang][k]) || I18N.it[k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.split('{' + v + '}').join(vars[v]); });
    return s;
  }
  function L(o) { return o[state.lang] || o.it; }
  function lookById(id) { for (var i = 0; i < CONTENT.looks.length; i++) if (CONTENT.looks[i].id === id) return CONTENT.looks[i]; return null; }
  function track(event, data) { window.dataLayer = window.dataLayer || []; var o = { event: event }; for (var k in data) o[k] = data[k]; window.dataLayer.push(o); }

  /* ================= FOTO E VIDEO (caricati da soli se presenti) ================= */
  function loadMedia(root) {
    $$('.media', root).forEach(function (m) {
      if (m.dataset.loaded) return; m.dataset.loaded = '1';
      if (m.dataset.src) {
        var img = new Image(); img.alt = ''; img.decoding = 'async';
        if (!m.closest('.hero')) img.loading = 'lazy';
        img.onload = function () { if (m.querySelector('video')) img.remove(); else m.classList.add('has-img'); };
        img.onerror = function () { img.remove(); };
        img.src = (window.__IMG && window.__IMG[m.dataset.src]) || m.dataset.src;
        m.appendChild(img); // va nella pagina subito, così il caricamento differito funziona
      }
      if (m.dataset.video && !reduce) {
        var v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.setAttribute('playsinline', ''); v.preload = 'metadata';
        v.addEventListener('loadeddata', function () { var i = m.querySelector('img'); if (i) i.remove(); m.appendChild(v); m.classList.add('has-img'); v.play().catch(function () {}); });
        v.src = m.dataset.video;
      }
    });
  }

  /* ================= RENDER ================= */
  function renderStations() {
    $('#stations').innerHTML = CONTENT.stations.map(function (s, i) {
      var l = lookById(s.look);
      return '<div class="panel station' + (i % 2 ? ' dark' : '') + '">' +
        '<div class="st-img media" data-src="assets/img/archivio-' + s.year + '.jpg" data-tone="sepia" data-label="' + t('st.archive') + ' ' + s.year + '"></div>' +
        '<div class="st-text">' +
          '<p class="st-label">N. ' + s.n + ' · ' + L(s.tag) + '</p>' +
          '<p class="st-year">' + s.year + '</p>' +
          '<h3 class="h4">' + L(s.title) + '</h3>' +
          '<p class="paragraph">' + L(s.text) + '</p>' +
          '<div class="st-now"><div class="media" data-src="assets/img/' + s.look + '.jpg" data-tone="' + (i % 2 ? 'night' : 'stone') + '" data-label="2027"></div>' +
            '<div><p class="st-now-k">2027</p><p class="st-now-name">' + (l ? L(l.name) : '') + '</p>' +
            '<button type="button" class="more" data-try="' + s.look + '"><span aria-hidden="true">↪</span> <span>' + t('st.try') + '</span></button></div></div>' +
        '</div></div>';
    }).join('');
  }
  function renderLooks() {
    $('#looks').innerHTML = CONTENT.looks.map(function (l, i) {
      return '<li class="look reveal"><p class="look-n">' + ('0' + (i + 1)).slice(-2) + '</p>' +
        '<h3>' + L(l.name) + '</h3><p class="look-ref">' + L(l.ref) + '</p>' +
        '<button type="button" class="more" data-sel="' + l.id + '" aria-pressed="false"></button></li>';
    }).join('');
  }
  function renderChips() {
    $('#modelChips').innerHTML = CONTENT.looks.map(function (l) {
      return '<label class="chip"><input type="checkbox" name="models" value="' + l.id + '"><span>' + L(l.name) + '</span></label>';
    }).join('');
  }
  function syncSelection() {
    var full = state.selected.length >= CONFIG.maxModels;
    $$('#modelChips input').forEach(function (i) { i.checked = state.selected.indexOf(i.value) > -1; i.disabled = full && !i.checked; });
    $$('[data-sel]').forEach(function (b) {
      var on = state.selected.indexOf(b.dataset.sel) > -1;
      b.setAttribute('aria-pressed', on);
      b.innerHTML = '<span aria-hidden="true">' + (on ? '✓' : '↪') + '</span> <span>' + t(on ? 'cap.selected' : 'cap.select') + '</span>';
    });
    $('#modelCount').textContent = state.selected.length + '/' + CONFIG.maxModels;
    if (state.selected.length) clearErr('models');
  }
  function toggleLook(id, forceOn) {
    var i = state.selected.indexOf(id);
    if (i > -1 && !forceOn) state.selected.splice(i, 1);
    else if (i === -1) { if (state.selected.length >= CONFIG.maxModels) state.selected.shift(); state.selected.push(id); track('select_look', { look_id: id }); }
    syncSelection();
  }

  function applyLang(lang) {
    state.lang = I18N[lang] ? lang : 'it';
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === state.lang); });
    var mq = state.lang === 'en' ? 'Ferragamo · 100 years, one night · 1927 → 2027 · #Ferragamo100 · ' : 'Ferragamo · 100 anni, una notte · 1927 → 2027 · #Ferragamo100 · ';
    $$('.marquee-track span').forEach(function (s) { s.textContent = mq; });
    if (state.guest) { var g = $('#guestLine'); g.textContent = t('hero.guest', { h: '@' + state.guest }); g.hidden = false; }
    renderStations(); renderLooks(); renderChips(); syncSelection(); setMode(state.mode, true);
    loadMedia(document); observe(); layoutHS();
    $$('.err:not([hidden])').forEach(function (e) { if (e.dataset.key) e.textContent = t(e.dataset.key); });
    store('f100_lang', state.lang);
  }

  /* ================= MODALITÀ ================= */
  function setMode(mode, keepErrors) {
    state.mode = mode === 'early' ? 'early' : 'reserve';
    form.elements.mode.value = state.mode;
    $$('.modes [role=tab]').forEach(function (b) { var on = b.dataset.mode === state.mode; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    form.setAttribute('aria-labelledby', 'tab-' + state.mode);
    $$('[data-only]', form).forEach(function (el) { var show = el.dataset.only === state.mode; el.hidden = !show; $$('input,select', el).forEach(function (i) { i.disabled = !show; }); });
    $('#modeDesc').textContent = t(state.mode === 'reserve' ? 'mode.r' : 'mode.e');
    $('#submitLabel').textContent = t(state.mode === 'reserve' ? 'f.submit.r' : 'f.submit.e');
    if (!keepErrors) clearAllErr();
  }

  /* ================= VALIDAZIONE ================= */
  function showErr(name, key) {
    var e = $('#e-' + name); if (!e) return;
    e.dataset.key = key; e.textContent = t(key); e.hidden = false;
    var f = e.closest('.field'); if (f) f.classList.add('invalid');
    var input = f && $('input:not([type=radio]):not([type=checkbox]),select', f);
    if (input) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', e.id); }
  }
  function clearErr(name) {
    var e = $('#e-' + name); if (!e) return; e.hidden = true;
    var f = e.closest('.field'); if (f) f.classList.remove('invalid');
    var input = f && $('[aria-invalid]', f); if (input) input.removeAttribute('aria-invalid');
  }
  function clearAllErr() { ['models', 'boutique', 'date', 'slot', 'city', 'name', 'contact'].forEach(clearErr); $('#formMsg').hidden = true; }
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function contactType(v) { v = v.trim(); if (EMAIL.test(v)) return 'email'; return /^\+?\d{7,15}$/.test(v.replace(/[\s().-]/g, '')) ? 'phone' : ''; }
  function dateBounds() { var d = new Date(); d.setHours(0, 0, 0, 0); var a = new Date(d); a.setDate(a.getDate() + 1); var b = new Date(d); b.setDate(b.getDate() + CONFIG.bookingDaysAhead); return { min: a, max: b }; }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function validate() {
    clearAllErr();
    var ok = true, el = form.elements, first = null;
    function fail(n, k, f) { showErr(n, k); ok = false; if (!first) first = f; }
    if (!state.selected.length) fail('models', 'e.models', $('#modelChips input'));
    if (state.mode === 'reserve') {
      if (!form.querySelector('input[name=boutique]:checked')) fail('boutique', 'e.boutique', form.querySelector('input[name=boutique]'));
      var b = dateBounds(), v = el.date.value;
      if (!v || v < iso(b.min) || v > iso(b.max)) fail('date', 'e.date', el.date);
      if (!el.slot.value) fail('slot', 'e.slot', el.slot);
    } else if (el.city.value.trim().length < 2) fail('city', 'e.city', el.city);
    if (el.name.value.trim().length < 2) fail('name', 'e.name', el.name);
    if (!contactType(el.contact.value)) fail('contact', 'e.contact', el.contact);
    if (first) first.focus();
    return ok;
  }

  /* ================= INVIO AL CRM ================= */
  function payload() {
    var el = form.elements, ct = contactType(el.contact.value), c = el.contact.value.trim();
    var bq = form.querySelector('input[name=boutique]:checked');
    var r = state.mode === 'reserve';
    var p = {
      lead_type: r ? 'reserve_try' : 'early_access', models: state.selected.slice(), name: el.name.value.trim(),
      email: ct === 'email' ? c : '', phone: ct === 'phone' ? c : '',
      city: r ? (bq ? bq.value : '') : el.city.value.trim(), boutique: r && bq ? bq.value : '',
      appointment_date: r ? el.date.value : '', appointment_slot: r ? el.slot.value : '',
      marketing_consent: el.marketing.checked, privacy_ack: true, lang: state.lang, campaign: CONFIG.campaign,
      guest_handle: state.guest, submitted_at: new Date().toISOString(), page: location.href.split('#')[0], referrer: document.referrer
    };
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { p[k] = params.get(k) || store('f100_' + k) || ''; });
    return p;
  }
  function send(data) {
    if (!CONFIG.endpoint) { console.info('[Ferragamo100] lead (endpoint CRM non configurato):', data); return Promise.resolve(); }
    return fetch(CONFIG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(function (r) { if (!r.ok) throw new Error(r.status); });
  }
  function fmtDate(v) { var p = v.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(state.lang === 'en' ? 'en-GB' : 'it-IT', { weekday: 'long', day: 'numeric', month: 'long' }); }
  function modelNames(ids) { return ids.map(function (id) { var l = lookById(id); return l ? L(l.name) : id; }).join(' · '); }
  var lastLead = null;
  function showDone(d) {
    lastLead = d; var r = d.lead_type === 'reserve_try';
    $('#doneKicker').textContent = t(r ? 'done.r.k' : 'done.e.k');
    $('#doneTitle').textContent = t(r ? 'done.r.t' : 'done.e.t');
    $('#doneText').textContent = r ? t('done.r.p', { b: d.boutique, d: fmtDate(d.appointment_date), s: d.appointment_slot, m: modelNames(d.models) }) : t('done.e.p', { m: modelNames(d.models) });
    $('#icsBtn').hidden = !r;
    form.hidden = true; $('.modes').hidden = true; $('#modeDesc').hidden = true;
    var done = $('#done'); done.hidden = false; done.focus();
  }
  function downloadIcs() {
    if (!lastLead) return;
    var d = lastLead.appointment_date.replace(/-/g, ''), tm = lastLead.appointment_slot.match(/(\d{2}):(\d{2})/g) || ['10:30', '11:30'];
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ferragamo//F100//IT', 'BEGIN:VEVENT', 'UID:' + Date.now() + '@ferragamo100',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
      'DTSTART;TZID=Europe/Rome:' + d + 'T' + tm[0].replace(':', '') + '00', 'DTEND;TZID=Europe/Rome:' + d + 'T' + (tm[1] || tm[0]).replace(':', '') + '00',
      'SUMMARY:' + t('ics.title'), 'LOCATION:Ferragamo ' + lastLead.boutique, 'DESCRIPTION:' + modelNames(lastLead.models), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'ferragamo-100-prova.ics';
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ================= MENU ================= */
  var menu = $('#menu'), burger = $('#burger');
  function openMenu(open) {
    burger.setAttribute('aria-expanded', open);
    document.body.classList.toggle('menu-open', open);
    if (open) { menu.hidden = false; requestAnimationFrame(function () { menu.classList.add('open'); }); $$('.menu nav a').forEach(function (a, i) { a.style.transitionDelay = (0.06 * i + 0.1) + 's'; }); setTimeout(function () { $('.menu nav a').focus(); }, 300); }
    else { menu.classList.remove('open'); setTimeout(function () { if (!menu.classList.contains('open')) menu.hidden = true; }, reduce ? 0 : 500); }
  }
  burger.addEventListener('click', function () { openMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { openMenu(false); burger.focus(); } });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) openMenu(false); });

  /* ================= EVENTI ================= */
  function goBook() { $('#prenota').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
  document.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-lang]'))) { applyLang(el.dataset.lang); return; }
    if ((el = e.target.closest('[data-sel]'))) { toggleLook(el.dataset.sel); return; }
    if ((el = e.target.closest('[data-try]'))) { toggleLook(el.dataset.try, true); setMode('reserve'); goBook(); return; }
    if ((el = e.target.closest('[data-mode-link]'))) { setMode(el.dataset.modeLink); track('mode_select', { mode: el.dataset.modeLink, from: 'cta' }); return; }
    if ((el = e.target.closest('.modes [role=tab]'))) { setMode(el.dataset.mode); track('mode_select', { mode: el.dataset.mode, from: 'tab' }); }
  });
  $('.modes').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var n = state.mode === 'reserve' ? 'early' : 'reserve'; setMode(n); $('#tab-' + n).focus();
  });
  $('#modelChips').addEventListener('change', function (e) {
    if (e.target.name !== 'models') return;
    var i = state.selected.indexOf(e.target.value);
    if (e.target.checked && i === -1) state.selected.push(e.target.value);
    if (!e.target.checked && i > -1) state.selected.splice(i, 1);
    syncSelection();
  });
  form.addEventListener('input', function (e) { var n = e.target.name; if (n && n !== 'models') clearErr(n); });
  form.addEventListener('change', function (e) { var n = e.target.name; if (n === 'boutique' || n === 'slot' || n === 'date') clearErr(n); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements.website.value) return;
    if (!validate()) return;
    var btn = $('#submitBtn'), label = $('#submitLabel'), old = label.textContent, data = payload();
    btn.disabled = true; label.textContent = t('f.sending');
    send(data).then(function () {
      track('lead_submit', { lead_type: data.lead_type, models: data.models.join(','), boutique: data.boutique, guest_handle: data.guest_handle });
      showDone(data);
    }).catch(function () { var m = $('#formMsg'); m.textContent = t('e.send'); m.hidden = false; })
      .then(function () { btn.disabled = false; label.textContent = old; });
  });
  $('#icsBtn').addEventListener('click', downloadIcs);
  $('#againBtn').addEventListener('click', function () {
    form.reset(); state.selected = []; syncSelection();
    $('#done').hidden = true; form.hidden = false; $('.modes').hidden = false; $('#modeDesc').hidden = false;
    setMode(state.mode); $('#name').focus();
  });

  /* ================= SCROLL ORIZZONTALE (desktop) ================= */
  var hs = $('#percorso'), track_ = $('#hsTrack'), hsOn = false, hsMax = 0;
  function layoutHS() {
    hsOn = window.innerWidth >= 1024 && !reduce;
    document.documentElement.classList.toggle('hs-on', hsOn);
    if (!hsOn) { hs.style.height = ''; track_.style.transform = ''; $$('[data-speed]', hs).forEach(function (el) { el.style.transform = ''; }); return; }
    hsMax = Math.max(0, track_.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rail')));
    hs.style.height = (hsMax * 0.82 + window.innerHeight) + 'px';
    onScroll();
  }
  function hsProgress() { var r = hs.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (hs.offsetHeight - window.innerHeight || 1))); }

  /* ================= TEMA DELLA BARRA (chiaro/scuro) ================= */
  var sections = $$('[data-theme]');
  function themeAt() {
    var mobile = window.innerWidth < 1024, y = mobile ? 26 : window.innerHeight / 2, theme = 'dark';
    for (var i = 0; i < sections.length; i++) {
      var r = sections[i].getBoundingClientRect();
      if (r.top <= y && r.bottom > y) theme = sections[i].dataset.theme;
    }
    if (hsOn && theme === 'light') {
      var hr = hs.getBoundingClientRect();
      if (hr.top <= y && hr.bottom > y) {
        var x = mobile ? 0 : 66;
        $$('.panel', track_).forEach(function (p) { var pr = p.getBoundingClientRect(); if (pr.left <= x && pr.right > x && (p.classList.contains('p-black') || p.classList.contains('dark'))) theme = 'dark'; });
      }
    }
    document.body.classList.toggle('rail-light', theme === 'light');
    document.body.classList.toggle('rail-dark', theme !== 'light');
  }

  var ticking = false;
  function onScroll() {
    if (hsOn) {
      var p = hsProgress();
      track_.style.transform = 'translate3d(' + (-p * hsMax).toFixed(1) + 'px,0,0)';
      $$('[data-speed]', hs).forEach(function (el) { el.style.transform = 'translate3d(' + ((p - 0.25) * parseFloat(el.dataset.speed) * 900).toFixed(1) + 'px,0,0)'; });
    }
    themeAt();
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(layoutHS, 150); });

  /* ================= REVEAL, ZOOM, BARRA MOBILE ================= */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (ents) {
    ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add(en.target.classList.contains('reveal') ? 'in' : 'in-view'); if (en.target.classList.contains('reveal')) io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -10% 0px' }) : null;
  function observe() { $$('.reveal:not(.in), .hero').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in', 'in-view'); }); }
  // Capitoli: le scritte entrano quando il capitolo riempie lo schermo e rientrano se si torna indietro
  if ('IntersectionObserver' in window) {
    var chIO = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        var c = en.target.closest('.chapter');
        if (en.intersectionRatio > 0.3) c.classList.add('in-view');
        else if (en.intersectionRatio === 0) c.classList.remove('in-view');
      });
    }, { threshold: [0, 0.3, 0.6] });
    $$('.ch-inner').forEach(function (el) { chIO.observe(el); });
  } else { $$('.chapter').forEach(function (el) { el.classList.add('in-view'); }); }
  if ('IntersectionObserver' in window) {
    var sticky = $('#sticky'), heroOut = false, bookIn = false;
    var upd = function () { var on = heroOut && !bookIn; sticky.classList.toggle('show', on); sticky.setAttribute('aria-hidden', !on); $$('a', sticky).forEach(function (a) { a.tabIndex = on ? 0 : -1; }); };
    new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting; upd(); }).observe($('.hero'));
    new IntersectionObserver(function (e) { bookIn = e[0].isIntersecting; upd(); }, { rootMargin: '0px 0px -25% 0px' }).observe($('#prenota'));
  }

  /* ================= OROLOGIO DI FIRENZE ================= */
  function tick() {
    try { $('#clock').textContent = new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Rome' }).format(new Date()); } catch (e) {}
  }

  /* ================= AVVIO ================= */
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { if (params.get(k)) store('f100_' + k, params.get(k)); });
  var g = (params.get('guest') || '').replace(/^@/, '');
  if (/^[A-Za-z0-9._]{2,30}$/.test(g)) state.guest = g;
  (params.get('look') || '').split(',').forEach(function (id) { if (lookById(id) && state.selected.length < CONFIG.maxModels) state.selected.push(id); });
  var b = dateBounds(); form.elements.date.min = iso(b.min); form.elements.date.max = iso(b.max);
  state.mode = params.get('mode') === 'early' ? 'early' : 'reserve';
  applyLang(params.get('lang') || store('f100_lang') || ((navigator.language || 'it').slice(0, 2) === 'it' ? 'it' : 'en'));
  tick(); setInterval(tick, 15000);
  requestAnimationFrame(function () { document.body.classList.add('loaded'); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutHS);
  window.addEventListener('load', layoutHS);
  track('landing_view', { guest_handle: state.guest, utm_source: params.get('utm_source') || '' });
})();

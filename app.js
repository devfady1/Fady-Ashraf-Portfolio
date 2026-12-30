/* ==========================================================================
   Fady Ashraf — chapters
   Arabic is the page. English lives here and swaps in on the toggle.
   ========================================================================== */

(function () {
  'use strict';

  var EN = {
    'top.name': 'Fady Ashraf',
    'nav.about': 'About',
    'nav.work': 'Work',
    'nav.contact': 'Contact',
    'nav.more': 'More work',

    'hero.kicker': 'Full-stack developer · Assiut, Egypt',
    'hero.first': 'Fady',
    'hero.last': 'Ashraf',
    'hero.line': 'I build clinical software that is not allowed to <em>fail</em>.',
    'hero.sub': 'Four years of Django, five projects, most of them in a place where nothing is allowed to go wrong.',
    'cta.work': 'Start with the work',
    'cta.contact': 'Talk to me',
    'hero.cap': 'Assiut, Egypt — 2026',
    'scroll': 'Scroll',

    'idx.1': 'Balsam',
    'idx.2': 'Salama',
    'idx.3': 'SOTRAH',
    'idx.4': 'SAKANK',
    'idx.5': 'LaBort',
    'idx.thread': 'The thread',
    'idx.more': 'More work',

    'next.lbl': 'Next',
    'lbl.problem': 'The problem',
    'lbl.built': 'What I built',
    'lbl.hard': 'The hard part',

    'ch01.kicker': 'About',
    'ch01.title': 'Builder <em>×</em> Engineer',
    'ch01.p1': 'I am a full-stack developer in Assiut, Egypt. The last four years have been mostly medical: a clinics platform for a client in Saudi Arabia, a hospital management system in Libya that is still in maintenance, and the integration work that ties both of them to devices, prescriptions and money.',
    'ch01.p2': 'I like the unglamorous half of software: the interface that has to match the lab machine, the consultation that cannot drop in the middle, the payment that has to reconcile to the right appointment. My default is Django, PostgreSQL and React, and I go down to the device when the device is the problem.',
    'ch01.p3': 'I am also a student, which is why some of what is here is coursework: a robot that talks, and a safety vest with a 60 GHz radar built with a team.',

    'fact.based': 'Based in',
    'fact.basedV': 'Assiut, Egypt',
    'fact.exp': 'Experience',
    'fact.expV': '4 years',
    'fact.focus': 'Focus',
    'fact.focusV': 'Healthcare systems',
    'fact.status': 'Status',
    'fact.statusV': 'Open to work',

    'ch02.kicker': 'Balsam — clinics platform, Saudi Arabia',
    'ch02.title': 'Two payments, <em>one</em> appointment.',
    'ch02.meta': 'Full-stack · ~1 year · Django · WebSockets · React · PostgreSQL',
    'ch02.problem': 'A clinics platform for a client in Saudi Arabia: doctors, patients, online consultations, payments and pharmacy delivery in one place.',
    'ch02.built': 'I built the doctor management system and the live consultation layer over WebSockets, integrated a card payment gateway and STC Qitaf points as a payment method, and connected the prescription flow to a pharmacy partner so a prescription is reviewed and delivered to the patient. I also worked with offline clinics to bring home visits into the same system.',
    'ch02.hard': 'Two money systems, one appointment. A card charge and a points redemption both had to reconcile to the same consultation.',

    'ch03.kicker': 'Salama System — a general hospital, Libya',
    'ch03.title': 'Devices do not speak <em>your</em> language.',
    'ch03.meta': 'Backend & integration · ~2 years · HL7 · DICOM · Python · ICU',
    'ch03.problem': 'A hospital management system for a general hospital in Libya: scheduling, patient records, radiology and the ICU.',
    'ch03.built': 'My work is the integration layer: HL7 interfaces between systems that were never designed to talk to each other, DICOM for radiology studies, fingerprint devices for staff and patient identity, and ICU medical devices reporting readings in real time.',
    'ch03.hard': 'Hospital hardware is old, proprietary and indifferent to your abstractions. Getting a monitor\u2019s numbers onto a nurse\u2019s screen, continuously and correctly, is the whole job.',

    'ch04.kicker': 'The thread',
    'ch04.title': 'Something that has to work <em>now</em>.',
    'ch04.copy': 'In the clinic, in the hospital, in the vest: what they share is not a language or a framework. It is that there is always a moment, a consultation, a monitor reading, an alert, where the system cannot be late.',
    'ch04.copy2': 'That is the thread running through everything here, and the reason most of my tools were chosen for one job: to get the information there on time.',

    'ch05.kicker': 'SOTRAH — team project, 2026',
    'ch05.title': 'Data that arrives <em>after</em> the accident is useless.',
    'ch05.meta': 'Team project · 2026 · Django · 60 GHz radar',
    'ch05.problem': 'HR and occupational-safety software for medical staff, paired with a smart vest that watches the wearer\u2019s surroundings with a 60 GHz radar.',
    'ch05.built': 'Built with a team. I worked on the backend and the data model that ties a worker\u2019s shift, their safety record and their vest together.',
    'ch05.hard': 'Safety data is only worth anything if it arrives before the accident. The model had to be built around alerts, not reports.',

    'ch06.kicker': 'SAKANK — apartment booking',
    'ch06.title': 'The booking and the money have to <em>agree</em>.',
    'ch06.meta': 'Full-stack · Django 5 · Stripe · PWA · notifications',
    'ch06.problem': 'An apartment booking platform: listings, availability, bookings and payments, built as a Django 5 application.',
    'ch06.built': 'Stripe payments, notification flows and a PWA front end, so the same app installs on a phone. The kind of project where the hard part is everything that happens after the user clicks pay.',
    'ch06.hard': 'Bookings and money have to agree. A payment that succeeds against a listing taken a second earlier is the bug that kills trust.',

    'ch07.kicker': 'LaBort — coursework, 2026',
    'ch07.title': 'The robot is waiting for the <em>answer</em>.',
    'ch07.meta': 'Coursework · ESP · Python server · Flutter',
    'ch07.problem': 'A small robot built for a Flutter and IoT course: ESP hardware that listens and speaks, a Python server that does the thinking, and a Flutter app that drives it.',
    'ch07.built': 'Three pieces, three languages, one conversation: device to server to app. It is the project where the software has to survive contact with hardware.',
    'ch07.hard': 'Latency stops being an abstraction when a robot is waiting for the answer.',

    'ch08.kicker': 'More work',
    'ch08.title': 'Smaller projects, <em>same</em> craft.',
    'ch08.lead': 'Six side and coursework projects between 2024 and 2026. Each one started because something was missing.',
    'w1': 'A store system: products, stock and orders.',
    'w2': 'A platform that connects a customer to a tradesman.',
    'w3': 'A summarising tool for long text.',
    'w4': 'A church competitions platform.',
    'w5': 'A trading statistics dashboard.',
    'w6': 'Prayer times.',

    'ch09.kicker': 'Contact',
    'ch09.title': 'Let\u2019s build something that is <em>not allowed to fail</em>.',
    'ch09.copy': 'I am open to full-time roles in backend or full-stack, in Egypt or remote. Email is the fastest way to reach me.',

    'form.name': 'Name',
    'form.email': 'Email',
    'form.msg': 'What are we building?',
    'form.send': 'Send',
    'form.hint': 'This opens your mail app with the message ready to send.',

    'footer.left': 'Fady Ashraf — Assiut, Egypt',
    'footer.right': 'One HTML file, one stylesheet, one script. No build step.'
  };

  var META = {
    ar: {
      title: 'فادي أشرف — مطوّر Full-Stack للأنظمة الطبية',
      desc: 'فادي أشرف، مطوّر Full-Stack من أسيوط، مصر. يبني أنظمة طبية: HL7، DICOM، تكامل أجهزة العناية المركزة، WebSockets، ومدفوعات.',
      alt: 'فادي أشرف'
    },
    en: {
      title: 'Fady Ashraf — Full-stack developer, healthcare systems',
      desc: 'Fady Ashraf is a full-stack Django developer in Assiut, Egypt, building clinical systems: HL7, DICOM, ICU device integration, WebSockets and payments.',
      alt: 'Fady Ashraf'
    }
  };

  var EMAIL = 'fadya5323@gmail.com';
  var STORE = 'fa-chapters-lang';
  var html = document.documentElement;

  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var AR = {};
  nodes.forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (!(k in AR)) AR[k] = el.innerHTML;
  });

  var lang = 'ar';

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'ar';
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    nodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      var v = lang === 'en' ? (EN[k] !== undefined ? EN[k] : AR[k]) : AR[k];
      if (v !== undefined) el.innerHTML = v;
    });

    var img = document.querySelector('.photo-frame img');
    if (img) img.setAttribute('alt', META[lang].alt);

    document.title = META[lang].title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', META[lang].desc);

    /* chapter kicker numerals follow the language */
    Array.prototype.forEach.call(document.querySelectorAll('.ch'), function (ch) {
      var kn = ch.querySelector('.k-num');
      if (!kn) return;
      var n = ch.getAttribute('data-num') || '';
      kn.textContent = lang === 'en' ? n : n.replace(/[0-9]/g, function (d) {
        return '٠١٢٣٤٥٦٧٨٩'.charAt(+d);
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll('.lang-opt'), function (o) {
      o.classList.toggle('is-on', o.getAttribute('data-set') === lang);
    });

    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(STORE); } catch (e) {}
  var q = new URLSearchParams(location.search).get('lang');
  if (q === 'ar' || q === 'en') saved = q;
  if (saved === 'en') setLang('en');

  var toggle = document.getElementById('langToggle');
  if (toggle) toggle.addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });

  /* ---------------- scroll: progress, chapter rail, prism ---------------- */
  var bar = document.getElementById('progressBar');
  var railFill = document.getElementById('railFill');
  var railNum = document.getElementById('railNum');
  var topbar = document.getElementById('topbar');
  var prism = document.getElementById('prism');
  var pin = document.getElementById('ch-04');
  var chapters = Array.prototype.slice.call(document.querySelectorAll('[data-num]'));
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || window.pageYOffset;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, y / h)) : 0;

      if (bar) bar.style.width = (p * 100).toFixed(2) + '%';
      if (railFill) railFill.style.height = (p * 100).toFixed(2) + '%';
      if (topbar) topbar.classList.toggle('on', y > 30);

      // current chapter = the one whose box contains the viewport middle
      var mid = y + window.innerHeight * 0.45;
      var current = chapters[0];
      for (var i = 0; i < chapters.length; i++) {
        var el = chapters[i];
        var top = el.offsetTop;
        if (mid >= top && mid < top + el.offsetHeight) { current = el; break; }
      }
      if (current && railNum) railNum.textContent = current.getAttribute('data-num');

      // the glass object turns with the pinned chapter
      if (prism && pin) {
        var start = pin.offsetTop;
        var span = pin.offsetHeight - window.innerHeight;
        var cp = span > 0 ? (y - start) / span : 0;
        cp = Math.max(0, Math.min(1, cp));
        prism.style.setProperty('--ry', (24 + cp * 260).toFixed(1) + 'deg');
        prism.style.setProperty('--rz', (cp * 14 - 7).toFixed(1) + 'deg');
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------------- reveal ---------------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    Array.prototype.forEach.call(items, function (el, i) {
      el.style.transitionDelay = Math.min(i, 5) * 55 + 'ms';
      io.observe(el);
    });
  } else {
    Array.prototype.forEach.call(items, function (el) { el.classList.add('in'); });
  }

  /* ---------------- contact form ---------------- */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var from = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      if (!name || !from || !msg) { form.reportValidity(); return; }
      var subject = (lang === 'ar' ? 'رسالة من الموقع — ' : 'Portfolio enquiry — ') + name;
      var body = msg + '\n\n—\n' + name + '\n' + from;
      window.location.href = 'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
    });
  }
})();


/* ==========================================================================
   SCENE CHANGES — every chapter is a cut, not a fade. The section reports how
   far it is through its own entrance (--p) and exit (--x), and CSS does the
   rest: the copy rises out of the floor, the ghost numeral lags behind it, and
   a lit rule sweeps the full height of the frame as the chapter takes over.
   ========================================================================== */
(function () {
  var scenes = Array.prototype.slice.call(document.querySelectorAll('section[data-num]'));
  if (!scenes.length) return;

  scenes.forEach(function (el) {
    if (!el.querySelector('.scene-wipe')) {
      var w = document.createElement('i');
      w.className = 'scene-wipe';
      w.setAttribute('aria-hidden', 'true');
      el.appendChild(w);
    }
  });

  var queued = false;
  function frame() {
    queued = false;
    var vh = window.innerHeight || 800;
    for (var i = 0; i < scenes.length; i++) {
      var r = scenes[i].getBoundingClientRect();
      var p = (vh - r.top) / (vh * 0.9);
      var x = (-r.top) / (vh * 0.9);
      p = p < 0 ? 0 : p > 1 ? 1 : p;
      x = x < 0 ? 0 : x > 1 ? 1 : x;
      scenes[i].style.setProperty('--p', p.toFixed(4));
      scenes[i].style.setProperty('--x', x.toFixed(4));
    }
  }
  function onScroll() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
})();

import './styles.css';

(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EMAIL = 'neelimaniraj2006@gmail.com';

  /* ---------- data ---------- */
  var projects = [
    { name: 'PowerBlind+', kicker: 'Full-stack · ML', sub: 'Smart meter anomaly detection',
      idea: 'A web app for an electricity company. It reads smart meter data, flags likely theft, faulty meters and communication failures, and shows why each meter was flagged.',
      pts: ['SHAP charts show which readings pushed a meter towards theft, faulty or communication failure, so operators can choose what to inspect first.',
            'React front end with 10 pages, a Node and Express API with 32 endpoints, MongoDB, and a separate Python FastAPI service that runs an XGBoost model trained on 1.8 million daily readings.',
            'Login with JWT, Admin and Operator roles, account lockout, rate limiting and an audit log. 147 automated API tests.'],
      learned: 'How to split a bigger app into a front end, an API and an ML service, and how tests catch mistakes before users do.',
      flows: [{ l: 'Request path', n: [['Screens', 'React, 10 pages'], ['API', 'Express, 32 endpoints'], ['Auth', 'JWT + roles'], ['Data', 'MongoDB']] },
              { l: 'Prediction path', n: [['Readings', '365 days per meter'], ['ML service', 'FastAPI + XGBoost'], ['Explanation', 'SHAP values'], ['Operator', 'Inspection list']] }],
      specs: [[32, 'API endpoints'], [147, 'tests'], [4, 'anomaly classes'], [26, 'model features']],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'XGBoost', 'Docker'], repo: 'https://github.com/ManiNeeli/powerblind_plus' },
    { name: 'AI Bug Tracker', kicker: 'Full-stack · AI', sub: 'Gemini sorts the bugs for you',
      idea: 'You report a bug, and Gemini sets its priority and category and suggests a fix. You can search, filter and see counts on a dashboard.',
      pts: ['A React front end (Vite, Tailwind CSS, React Router) and an Express and MongoDB API with 10 endpoints.',
            'Gemini sets the priority and category and suggests a fix for every new bug. A "Re-run AI" button runs it again.',
            'If the main AI model fails, a second model is tried. If both fail, the bug is still saved.',
            'Search by text, filter by status, priority and category, and see counts on a dashboard.',
            'JWT login with hashed passwords, protected pages, Helmet, restricted CORS, and rate limits on login and AI calls.'],
      learned: 'How to protect API routes with middleware, and how to keep an app working when an outside AI service fails.',
      flows: [{ l: 'Request path', n: [['Screens', 'React + Router'], ['API', 'Express, 10 endpoints'], ['Auth', 'JWT middleware'], ['Data', 'MongoDB']] },
              { l: 'AI path', n: [['New bug', 'Title + description'], ['Gemini', 'Main model'], ['Fallback', 'Second model'], ['Saved bug', 'Priority, category, fix']] }],
      specs: [[10, 'REST endpoints'], [2, 'data models'], [2, 'AI models in chain']],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'Tailwind CSS'], repo: 'https://github.com/ManiNeeli/bug-tracker' },
    { name: 'Payroll System', kicker: 'Backend · MERN', sub: 'Employee management and payroll',
      idea: 'A web app for a company to manage employees: attendance, leave and salary. Admin, HR and Employee users each see their own screens.',
      pts: ['Employees check in and out, working hours are calculated, and HR approves leave.',
            'Salary maths for PF, ESI, professional tax and TDS under the old and new Indian tax regimes, with downloadable PDF payslips.',
            'Role-based access, so each role only sees its own 14 screens. An admin audit log records changes.'],
      learned: 'How login, roles and permissions work together in a full-stack app, and how to turn real rules like tax slabs into code.',
      flows: [{ l: 'Request path', n: [['Screens', 'React, 14 role screens'], ['API', 'Express, 28 endpoints'], ['Auth', 'JWT + RBAC'], ['Data', 'MongoDB, 10 models']] },
              { l: 'Payroll path', n: [['Attendance', 'Check-in, leave, HR approval'], ['Payroll engine', 'PF, ESI, PT, TDS'], ['Payslip', 'PDF with jsPDF']] }],
      specs: [[28, 'REST endpoints'], [6, 'modules'], [10, 'models'], [14, 'role screens']],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'], repo: 'https://github.com/ManiNeeli/Payroll_System' },
    { name: 'YatraSaarthi', kicker: 'Frontend · AI', sub: 'Voice-first travel booking',
      idea: 'A travel booking app where you speak your request instead of filling in long forms. It also checks payment links to help you avoid scam links.',
      pts: ['Speak in English, Hindi or Telugu. The app picks out the from-place, to-place, date, travel mode and class.',
            'Asks Gemini for a fixed JSON format, so the app can use the answer directly to fill the booking.',
            'A link checker that uses AI to say whether a booking link looks safe before you pay.'],
      learned: 'How to ask an AI model for its answer in a fixed JSON format, and how to build reusable React components.',
      flows: [{ l: 'Booking path', n: [['Voice input', 'Web Speech API'], ['AI reads it', 'Gemini, JSON format'], ['Booking form', 'React components']] },
              { l: 'Safety path', n: [['Booking URL', 'Before payment'], ['Link check', 'Gemini AI'], ['Result', 'Safe or not']] }],
      specs: [[3, 'Gemini functions'], [3, 'languages'], [4, 'React components']],
      stack: ['React.js', 'TypeScript', 'Gemini API'], repo: 'https://github.com/ManiNeeli/Yaatrasaarthi', demo: true }
  ];

  function tomorrow() { var d = new Date(Date.now() + 864e5), p = function (n) { return String(n).padStart(2, '0'); }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  var demoLang = {
    en: ['English', '“Train ticket from Hyderabad to Vijayawada tomorrow, sleeper class.”'],
    hi: ['Hindi', '“कल हैदराबाद से विजयवाड़ा की ट्रेन टिकट, स्लीपर क्लास।”'],
    te: ['Telugu', '“రేపు హైదరాబాద్ నుండి విజయవాడకు ట్రైన్ టికెట్, స్లీపర్ క్లాస్.”']
  };

  /* ---------- render projects ---------- */
  var cards = $('#cards'), feat = $('#feature');
  var bt = projects.filter(function (p) { return p.name === 'AI Bug Tracker'; })[0];
  var rest = projects.filter(function (p) { return p !== bt; });
  function chipsHTML(a) { return '<div class="chips">' + a.map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('') + '</div>'; }
  function specsHTML(p) { return '<div class="specs">' + p.specs.map(function (x) { return '<div class="spec"><b data-count="' + x[0] + '">' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>'; }
  function flowHTML(p) {
    var tabs = p.flows.map(function (f, k) { return '<button class="tab" role="tab" type="button" data-k="' + k + '" aria-selected="' + (k === 0) + '">' + f.l + '</button>'; }).join('');
    return '<div class="flowwrap"><div class="tabs" role="tablist" aria-label="Flow of a request">' + tabs + '<button class="tab replay" type="button">Replay</button></div><div class="flow"></div></div>';
  }
  function wireFlow(art, p) {
    var flowEl = $('.flow', art), timers = [];
    function draw(k) { flowEl.innerHTML = p.flows[k].n.map(function (n, j) { return (j ? '<span class="ar"></span>' : '') + '<div class="node"><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join(''); }
    function play() {
      timers.forEach(clearTimeout); timers = [];
      var els = $$('.node, .ar', flowEl); els.forEach(function (e) { e.classList.remove('on'); });
      if (RM) { els.forEach(function (e) { e.classList.add('on'); }); return; }
      els.forEach(function (e, j) { timers.push(setTimeout(function () { e.classList.add('on'); }, 250 + j * 330)); });
    }
    draw(0);
    $$('.tab[data-k]', art).forEach(function (b) {
      b.addEventListener('click', function () { $$('.tab[data-k]', art).forEach(function (x) { x.setAttribute('aria-selected', x === b); }); draw(+b.dataset.k); play(); });
    });
    $('.replay', art).addEventListener('click', play);
    var seen = false;
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting && !seen) { seen = true; play(); }
      if (!en[0].isIntersecting && seen && en[0].boundingClientRect.top > 0) { seen = false; $$('.node, .ar', flowEl).forEach(function (e) { e.classList.remove('on'); }); }
    }, { threshold: 0.35 }).observe(art);
    if (RM) play();
  }

  /* featured: AI Bug Tracker with a try-it simulation */
  var bugs = [
    { t: 'Login button does nothing on Safari', pr: 'High', cat: 'UI', fix: 'Check the button\'s click handler and the form submit code on Safari.' },
    { t: 'Dashboard counts do not update after deleting a bug', pr: 'Medium', cat: 'Frontend state', fix: 'Fetch the counts again after the delete request finishes.' },
    { t: 'API returns 500 when the title is empty', pr: 'High', cat: 'Backend validation', fix: 'Check the title on the server and return a 400 with a clear message.' }
  ];
  feat.innerHTML =
    '<article class="feature"><div class="f-top"><span class="kick">Main project · Full-stack · AI</span><span class="star">Start here</span></div>' +
    '<div class="f-grid"><div><h3>' + bt.name + '</h3><p class="psub">' + bt.sub + '</p><p class="idea">' + bt.idea + '</p>' +
    '<ul class="pts">' + bt.pts.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' + specsHTML(bt) + chipsHTML(bt.stack) +
    '<div class="cta"><a class="repo" href="' + bt.repo + '" target="_blank" rel="noopener">View code on GitHub <span aria-hidden="true">&nearr;</span></a></div></div>' +
    '<div class="sim" id="sim"><div class="sim-h"><b>Try it: report a bug</b><span>simulation</span></div>' +
    '<div><div class="lab" id="bl">1. Pick a bug to report</div><div class="bugs" role="radiogroup" aria-labelledby="bl">' +
    bugs.map(function (b, i) { return '<button type="button" class="bug" role="radio" aria-checked="' + (i === 0) + '" data-i="' + i + '">' + b.t + '</button>'; }).join('') + '</div></div>' +
    '<div><div class="lab">2. Break the AI (optional)</div><div class="sw"><button type="button" class="swb" aria-pressed="false" data-m="main">Main model fails</button><button type="button" class="swb" aria-pressed="false" data-m="second">Second model fails</button></div></div>' +
    '<button type="button" class="btn solid run">Run AI</button>' +
    '<ol class="steps" role="status" aria-live="polite"><li><i></i><span></span></li><li><i></i><span></span></li><li><i></i><span></span></li><li><i></i><span></span></li></ol>' +
    '<div class="out"></div><small>A simulation of how the app behaves. It does not call a real AI.</small></div></div>' +
    '<div class="f-flow">' + flowHTML(bt) + '</div>' +
    '<div class="learned" style="margin-top:1.2rem"><b>What I learned</b>' + bt.learned + '</div></article>';
  var art0 = $('.feature', feat);
  wireFlow(art0, bt);

  (function sim() {
    var root = $('#sim'), pick = 0, fail = { main: false, second: false }, tok = 0, ran = false, timers = [];
    var steps = $$('.steps li', root), out = $('.out', root), runBtn = $('.run', root);
    var idle = ['Bug received', 'Main model (Gemini)', 'Second model', 'Bug saved'];
    function plan() {
      var b = bugs[pick], st = [['ok', 'Bug received and checked']], ai = null;
      if (!fail.main) { st.push(['ok', 'Main model answered']); st.push(['skip', 'Second model not needed']); ai = 'main'; }
      else {
        st.push(['bad', 'Main model failed']);
        if (!fail.second) { st.push(['ok', 'Second model answered']); ai = 'second'; } else { st.push(['bad', 'Second model failed']); }
      }
      st.push(['ok', ai ? 'Bug saved with priority, category and fix' : 'Bug saved without AI fields']);
      return { st: st, ai: ai, b: b };
    }
    function paint(pl, n) {
      steps.forEach(function (li, i) {
        var on = i < n; li.className = on ? pl.st[i][0] : ''; $('span', li).textContent = on ? pl.st[i][1] : idle[i];
      });
      if (n < 4) { out.innerHTML = '<p style="margin:0;color:#4B4872">Running...</p>'; return; }
      if (pl.ai) {
        var cls = pl.b.pr === 'High' ? 'p-high' : pl.b.pr === 'Medium' ? 'p-med' : 'p-low';
        out.innerHTML = '<div class="pills"><span class="pill ' + cls + '">Priority: ' + pl.b.pr + '</span><span class="pill">Category: ' + pl.b.cat + '</span></div>' +
          '<p><b>Suggested fix</b>' + pl.b.fix + '</p><p><b>Answered by</b>The ' + pl.ai + ' model</p>';
      } else {
        out.innerHTML = '<p style="margin:0">Priority and category are empty, but the bug is still in the list. The "Re-run AI" button can try again later.</p>';
      }
    }
    function run(animate) {
      timers.forEach(clearTimeout); timers = []; var pl = plan();
      if (!animate || RM) { paint(pl, 4); return; }
      paint(pl, 0);
      for (var n = 1; n <= 4; n++) (function (n) { timers.push(setTimeout(function () { paint(pl, n); }, 380 * n)); })(n);
    }
    run(false);
    $$('.bug', root).forEach(function (b) { b.addEventListener('click', function () { pick = +b.dataset.i; $$('.bug', root).forEach(function (x) { x.setAttribute('aria-checked', x === b); }); run(true); }); });
    $$('.swb', root).forEach(function (b) { b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); fail[b.dataset.m] = on; run(true); }); });
    runBtn.addEventListener('click', function () { runBtn.textContent = 'Re-run AI'; run(true); });
    var once = false;
    new IntersectionObserver(function (en) { if (en[0].isIntersecting && !once) { once = true; run(true); } }, { threshold: 0.5 }).observe(root);
  })();

  /* the other three projects, stacked */
  rest.forEach(function (p, i) {
    var art = document.createElement('article');
    art.className = 'pcard'; art.style.setProperty('--i', i);
    var demo = '';
    if (p.demo) {
      demo = '<div class="demo"><div class="tabs" role="tablist" aria-label="Spoken language">' +
        Object.keys(demoLang).map(function (k, j) { return '<button class="tab" type="button" role="tab" data-lang="' + k + '" aria-selected="' + (j === 0) + '">' + demoLang[k][0] + '</button>'; }).join('') +
        '</div><p class="said" lang="en">' + demoLang.en[1] + '</p><dl class="fields">' +
        [['source', 'Hyderabad'], ['destination', 'Vijayawada'], ['date', tomorrow()], ['mode', 'train'], ['class', 'Sleeper']].map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') +
        '</dl><small>Example of what the AI step returns. Not live AI.</small></div>';
    }
    art.innerHTML =
      '<div><span class="kick">' + p.kicker + '</span><h3>' + p.name + '</h3><p class="psub">' + p.sub + '</p><p class="idea">' + p.idea + '</p>' +
      '<ul class="pts">' + p.pts.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      '<div class="learned"><b>What I learned</b>' + p.learned + '</div></div>' +
      '<div class="pright">' + specsHTML(p) + flowHTML(p) + demo + '</div>' +
      '<div class="pfoot">' + chipsHTML(p.stack) + '<a class="repo" href="' + p.repo + '" target="_blank" rel="noopener">View code on GitHub <span aria-hidden="true">&nearr;</span></a></div>';
    cards.appendChild(art);
    wireFlow(art, p);
    if (p.demo) {
      var said = $('.said', art), fl = $$('.fields div', art), ft = [];
      function fill() {
        ft.forEach(clearTimeout); ft = [];
        fl.forEach(function (f) { f.classList.remove('f'); });
        fl.forEach(function (f, j) { ft.push(setTimeout(function () { f.classList.add('f'); }, RM ? 0 : 400 + j * 260)); });
      }
      $$('.tab[data-lang]', art).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('.tab[data-lang]', art).forEach(function (x) { x.setAttribute('aria-selected', x === b); });
          said.textContent = demoLang[b.dataset.lang][1]; said.lang = b.dataset.lang; fill();
        });
      });
      fill();
    }
  });

  /* ---------- static lists ---------- */
  var learning = [
    ['API', 'Building REST APIs', 'Node.js, Express and MongoDB in three projects: 32 endpoints in PowerBlind+, 28 in the Payroll System and 10 in the Bug Tracker.', 'var(--a1)'],
    ['JWT', 'Login and permissions', 'JWT login in three projects. Admin and Operator roles, refresh tokens and account lockout in PowerBlind+.', 'var(--a2)'],
    ['147', 'Testing', 'Wrote 147 automated API tests for PowerBlind+ (unit, integration and black-box) with Vitest.', 'var(--a3)'],
    ['AI', 'Using AI in apps', 'Gemini for voice booking and bug analysis, and an XGBoost model for meter anomalies. I learned to ask for JSON answers and to plan for the AI failing.', 'var(--a4)'],
    ['UI', 'Building React screens', 'React front ends with Tailwind CSS, React Router, charts and reusable components in all four projects.', 'var(--a1)'],
    ['DB', 'Databases', 'MongoDB with Mongoose in three projects and Prisma in one. I have also studied MySQL and Oracle SQL and finished a DBMS course on Udemy.', 'var(--a2)'],
    ['DSA', 'Problem solving', 'Practising data structures and algorithms in Java on LeetCode.', 'var(--a3)']
  ];
  $('#learn').innerHTML = learning.map(function (l) { return '<li data-rv><span class="ico" style="--c:' + l[3] + '">' + l[0] + '</span><h3>' + l[1] + '</h3><p>' + l[2] + '</p></li>'; }).join('');

  var layers = [
    ['Client', ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite'], 'var(--a1)'],
    ['API', ['Node.js', 'Express.js', 'REST', 'JWT', 'RBAC'], 'var(--a2)'],
    ['AI / ML', ['Gemini API', 'XGBoost', 'SHAP'], 'var(--a3)'],
    ['Data', ['MongoDB', 'Mongoose', 'Prisma'], 'var(--a4)'],
    ['Ship', ['Docker', 'nginx', 'Vercel'], 'var(--a1)']
  ];
  $('#layers').innerHTML = layers.map(function (l) { return '<div class="layer" data-rv style="--c:' + l[2] + '"><h3>' + l[0] + '</h3><div class="chips">' + l[1].map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('') + '</div></div>'; }).join('');

  var groups = [['Languages', ['C', 'C++', 'Core Java', 'JavaScript', 'TypeScript']], ['Web', ['React.js', 'Next.js', 'Node.js', 'Express.js', 'HTML', 'CSS', 'Tailwind CSS', 'REST APIs', 'Firebase']],
    ['Databases', ['MongoDB', 'MySQL', 'Oracle SQL', 'Firebase Firestore']], ['Auth and security', ['JWT', 'bcryptjs', 'Role-based access control', 'Zod', 'Helmet']],
    ['Developer tools', ['Git', 'GitHub', 'VS Code', 'Postman', 'MongoDB Compass', 'Vite', 'Docker', 'Vitest']], ['AI and ML', ['Google Gemini API', 'XGBoost', 'SHAP', 'Genkit', 'Claude', 'Cursor']]];
  $('#groups').innerHTML = groups.map(function (g) { return '<div data-rv><h3>' + g[0] + '</h3><div class="chips">' + g[1].map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('') + '</div></div>'; }).join('');

  $('#certs').innerHTML = [['Database Management Systems (RDBMS) and Microsoft Fabric SQL', 'May 2026', 'Udemy, 25 hours'], ['Programming using Java', 'June 2026', 'Infosys Springboard'],
    ['Introduction to Data Science Job Simulation', 'July 2026', 'Commonwealth Bank, via Forage'], ['Data Analytics Job Simulation', 'July 2026', 'Deloitte, via Forage']]
    .map(function (c) { return '<li><b>' + c[0] + '</b><small>' + c[1] + '</small><p>' + c[2] + '</p></li>'; }).join('');
  $('#dsa').innerHTML = ['Arrays', 'Strings', 'Linked lists', 'Trees', 'Graphs', 'Recursion', 'Basic dynamic programming', 'Searching and sorting'].map(function (t) { return '<span class="chip">' + t + '</span>'; }).join('');

  /* ---------- hero name: variable font swells toward the pointer ---------- */
  var nameEl = $('#name'), letters = [];
  'Neeli Maniraj'.split('').forEach(function (ch, i) {
    var sp = document.createElement('span'); sp.setAttribute('aria-hidden', 'true'); sp.style.setProperty('--i', i);
    if (ch === ' ') { sp.className = 'sp'; nameEl.appendChild(sp); return; }
    sp.textContent = ch; nameEl.appendChild(sp); letters.push(sp);
  });
  if (!RM) {
    var px = 0, py = 0, pending = false, heroEl = $('#hello');
    var apply = function () {
      pending = false;
      letters.forEach(function (s) {
        var r = s.getBoundingClientRect(), dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height / 2);
        var t = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 260); t = t * t * (3 - 2 * t);
        s.style.fontVariationSettings = '"wght" ' + Math.round(560 + 240 * t) + ', "wdth" 100';
        s.style.transform = 'translateY(' + (-0.07 * t).toFixed(3) + 'em) rotate(' + ((px < r.left + r.width / 2 ? -1 : 1) * 4 * t).toFixed(2) + 'deg)';
        s.style.color = t > 0.02 ? 'color-mix(in srgb, var(--brand) ' + Math.round(t * 100) + '%, var(--ink))' : '';
      });
    };
    document.addEventListener('pointermove', function (e) {
      px = e.clientX; py = e.clientY;
      if (heroEl.getBoundingClientRect().bottom < 0 || pending) return;
      pending = true; requestAnimationFrame(apply);
    });
    document.documentElement.addEventListener('pointerleave', function () { px = -9999; py = -9999; apply(); });
  }

  /* ---------- hero console ---------- */
  var scripts = [
    { title: 'AI Bug Tracker', lines: [
      ['cmd', 'POST /api/bugs'], ['out', '{ "title": "Login button does nothing" }'], ['out', '<span class="c-key">gemini</span> reading the report...'],
      ['out', '  priority <span class="c-hot">high</span>   category <span class="c-hot">UI</span>'], ['out', '  fix      check the button\'s click handler'], ['out', '<span class="c-ok">201 Created</span>  bug saved'] ] },
    { title: 'PowerBlind+', lines: [
      ['cmd', 'GET /api/consumers/:id/prediction'], ['out', 'ML service: XGBoost, 26 features'], ['out', '  class  <span class="c-hot">theft</span>'],
      ['out', '  why    <span class="c-key">SHAP</span> shows which readings pushed it'], ['out', '  next   add to the inspection list'], ['out', '<span class="c-ok">200 OK</span>'] ] },
    { title: 'YatraSaarthi', lines: [
      ['cmd', 'speak: "train to Vijayawada tomorrow"'], ['out', '<span class="c-key">gemini</span> returns fixed JSON'], ['out', '  destination <span class="c-hot">Vijayawada</span>'],
      ['out', '  mode        <span class="c-hot">train</span>'], ['out', '  date        <span class="c-hot">tomorrow</span>'], ['out', '<span class="c-ok">form filled</span>'] ] }
  ];
  var term = $('#term'), title = $('#consoleTitle'), run = 0;
  function line(kind, html) { return '<div class="c-' + kind + '">' + html + '</div>'; }
  function showAll(s) { title.textContent = s.title; term.innerHTML = s.lines.map(function (l) { return line(l[0], l[1]); }).join(''); }
  if (RM) { showAll(scripts[0]); }
  else {
    (function play(idx) {
      var my = ++run, s = scripts[idx % scripts.length], i = 0; title.textContent = s.title; term.innerHTML = '';
      function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
      (async function () {
        for (i = 0; i < s.lines.length; i++) {
          if (my !== run) return;
          var l = s.lines[i], d = document.createElement('div'); d.className = 'c-' + l[0]; term.appendChild(d);
          if (l[0] === 'cmd') {
            for (var c = 1; c <= l[1].length; c++) { if (my !== run) return; d.innerHTML = l[1].slice(0, c) + '<span class="caret"></span>'; await wait(22); }
            d.textContent = l[1]; await wait(380);
          } else { d.innerHTML = l[1]; await wait(430); }
        }
        await wait(3200);
        if (my === run) play(idx + 1);
      })();
    })(0);
  }

  /* ---------- count up ---------- */
  function countUp(el) {
    if (RM) return;
    var v = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '', done = false;
    new IntersectionObserver(function (en, io) {
      if (!en[0].isIntersecting || done) return; done = true; io.disconnect();
      var t0 = performance.now();
      (function step(now) { var p = Math.min(1, (now - t0) / 1100); el.textContent = (v * (1 - Math.pow(1 - p, 3))).toFixed(dec) + suf; if (p < 1) requestAnimationFrame(step); })(t0);
    }, { threshold: 0.7 }).observe(el);
  }
  $$('[data-count]').forEach(countUp);

  /* ---------- reveal on scroll (starts visible enough to read) ---------- */
  if (!RM && 'IntersectionObserver' in window) {
    var rio = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('pre'); rio.unobserve(e.target); } }); }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    $$('[data-rv]').forEach(function (el) { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); rio.observe(el); } });
  }

  /* ---------- sections: route pill, rail with packet ---------- */
  var secs = $$('main > section'), rail = $('#rail'), routeTxt = $('#routeTxt');
  rail.innerHTML = '<div class="rail-line"><div class="rail-fill"></div></div>' +
    secs.map(function (s, i) { return '<a href="#' + s.id + '" aria-label="' + s.dataset.route + '" title="' + s.dataset.route + '" style="top:' + (i / (secs.length - 1) * 100) + '%"></a>'; }).join('') + '<i class="packet"></i>';
  var dots = $$('a', rail), packet = $('.packet', rail), fill = $('.rail-fill', rail), tops = [];
  function measure() { tops = secs.map(function (s) { return s.getBoundingClientRect().top + scrollY; }); update(); }
  function update() {
    var y = scrollY + innerHeight * 0.4, i = 0;
    for (var k = 0; k < tops.length; k++) if (tops[k] <= y) i = k;
    var next = tops[i + 1] === undefined ? document.documentElement.scrollHeight : tops[i + 1];
    var frac = Math.min(1, Math.max(0, (y - tops[i]) / (next - tops[i])));
    var pos = Math.min(1, (i + (i < tops.length - 1 ? frac : 0)) / (secs.length - 1));
    packet.style.top = fill.style.height = (pos * 100) + '%';
    dots.forEach(function (d, j) { d.classList.toggle('passed', j <= i); });
    var r = secs[i].dataset.route.split(' ');
    var html = '<b>' + r[0] + '</b> ' + r[1];
    if (routeTxt.innerHTML !== html) routeTxt.innerHTML = html;
  }
  var tick = false;
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; update(); }); } }, { passive: true });
  addEventListener('resize', measure); addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();

  /* ---------- copy email, theme, magnet, cursor ---------- */
  var resp = $('#resp');
  function copy(btn) {
    var done = function () { var old = btn.textContent; btn.textContent = 'Copied'; resp.textContent = '200 OK  email copied to your clipboard'; setTimeout(function () { btn.textContent = old; }, 1800); };
    var fallback = function () { var r = document.createRange(); r.selectNodeContents($('#email')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); resp.textContent = 'Select and copy the address above.'; };
    try { navigator.clipboard.writeText(EMAIL).then(done, fallback); } catch (e) { fallback(); }
  }
  $('#copyHero').addEventListener('click', function () { copy(this); });
  $('#copyMail').addEventListener('click', function () { copy(this); });

  $('#theme').addEventListener('click', function () {
    var root = document.documentElement, dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
  });

  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine && !RM) {
    $$('.mag').forEach(function (m) {
      m.addEventListener('pointermove', function (e) { var r = m.getBoundingClientRect(); m.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px)'; });
      m.addEventListener('pointerleave', function () { m.style.transform = ''; });
    });
    var cur = document.createElement('div'); cur.className = 'cur'; cur.setAttribute('aria-hidden', 'true'); cur.innerHTML = '<i class="d"></i><span class="l"></span>'; document.body.appendChild(cur);
    var lab = cur.querySelector('.l'), tx = 0, ty = 0, cx = 0, cy = 0, on = false, last = '';
    document.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY; if (!on) { on = true; cx = tx; cy = ty; cur.style.opacity = 1; }
      var t = e.target.closest('a, button, [data-cur]'), txt = t ? (t.dataset.cur || (t.target === '_blank' ? 'open \u2197' : t.tagName === 'A' ? 'go' : 'click')) : '';
      if (txt !== last) { last = txt; lab.textContent = txt; cur.classList.toggle('on', !!txt); }
    });
    document.documentElement.addEventListener('pointerleave', function () { cur.style.opacity = 0; on = false; });
    (function loop() { cx += (tx - cx) * 0.28; cy += (ty - cy) * 0.28; cur.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)'; requestAnimationFrame(loop); })();
  }

  })();

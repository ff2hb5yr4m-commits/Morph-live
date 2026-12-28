{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const PHONE = '972546608629', MAIL = 'booking@morph-live.com';

// Views: each page is a section, chosen by the address hash
const nav = $('#nav'), menu = $('#menu');
const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
function show() {
  const id = location.hash.slice(1), views = $$('[data-view]');
  const view = views.find(v => v.dataset.view === id) || views[0];
  views.forEach(v => v.classList.toggle('on', v === view));
  nav.querySelectorAll('a').forEach(a => a.hash === '#' + view.dataset.view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  closeMenu();
  scrollTo(0, 0);
}
addEventListener('hashchange', show);
show();
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
// Links menu: Escape, a click outside or a choice closes them
const folds = $$('.fold').map(f => ({ btn: f.querySelector('button'), list: f.querySelector('ul'), box: f }));
const setFold = (f, on) => { f.list.classList.toggle('on', on); f.btn.setAttribute('aria-expanded', on); };
const closeFolds = except => folds.forEach(f => f !== except && setFold(f, false));
folds.forEach(f => {
  f.btn.addEventListener('click', () => { closeFolds(f); closeMenu(); setFold(f, !f.list.classList.contains('on')); });
  f.list.addEventListener('click', e => e.target.closest('a') && setFold(f, false));
  f.box.addEventListener('focusout', e => e.relatedTarget && !f.box.contains(e.relatedTarget) && setFold(f, false));
});
document.addEventListener('click', e => e.target.closest('.fold') || closeFolds());
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const f = folds.find(x => x.list.classList.contains('on')); if (f) { setFold(f, false); f.btn.focus(); } });
$('#apply').addEventListener('click', () => $('#apply-form').scrollIntoView({ block: 'start' }));

// Forms: there is no server yet, so a form prepares a message the visitor sends
function sendBox(after, title, text, head) {
  after.parentElement.querySelector('.sent')?.remove();
  const box = document.createElement('div');
  box.className = 'sent'; box.tabIndex = -1;
  box.innerHTML = '<strong></strong><pre></pre><div class="row"><a class="btn wa">שליחה בוואטסאפ</a><a class="btn ml">שליחה במייל</a><button type="button" class="btn cp">העתקה</button></div>';
  box.querySelector('strong').textContent = head;
  box.querySelector('pre').textContent = text;
  box.querySelector('.wa').href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text);
  box.querySelector('.ml').href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(text);
  box.querySelector('.cp').addEventListener('click', async ev => {
    try { await navigator.clipboard.writeText(text); ev.target.textContent = 'הועתק'; }
    catch { ev.target.textContent = 'סמנו והעתיקו ידנית'; }
  });
  after.after(box); box.focus(); box.scrollIntoView({ block: 'center' });
}
$$('form[data-title]').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const lines = [...form.querySelectorAll('label')].map(l => [l.querySelector('span').textContent, l.querySelector('input,select,textarea').value.trim()]).filter(x => x[1]).map(x => x.join(': '));
  const text = form.dataset.title + '\n\n' + lines.join('\n');
  sendBox(form, form.dataset.title, text, 'הפרטים מוכנים. נשאר לשלוח אותם:');
}));

const quiz = $('#quiz'), star = q => q.opt ? '' : ' <span class="lime">*</span>';
const field = q => q.o
  ? `<fieldset class="q" data-q="${q.id}"><legend>${q.t}${star(q)}</legend><div class="opts ${q.cls}">${q.o.map((o, i) => `<label><input type="${q.kind}" id="q${q.id}-${i}" name="q${q.id}" value="${o}">${o}</label>`).join('')}</div>${q.ends ? `<div class="ends"><span>1 · ${q.ends[0]}</span><span>5 · ${q.ends[1]}</span></div>` : ''}</fieldset>`
  : `<div class="q" data-q="${q.id}"><label for="q${q.id}">${q.t}${star(q)}${q.hint ? `<small>${q.hint}</small>` : ''}</label>${q.kind === 'long' ? `<textarea id="q${q.id}" name="q${q.id}"></textarea>` : `<input id="q${q.id}" name="q${q.id}" type="${q.type}"${q.ltr ? ' dir="ltr"' : ''}>`}</div>`;
$('#qbody').innerHTML = STEPS.map((s, i) => `<div class="step" ${i ? 'hidden' : ''}>${s.t ? `<h4 tabindex="-1">${s.t}</h4>` : ''}${s.note ? `<div class="note"><h5>${s.note[0]}</h5><p>${s.note[1]}</p><p>${s.note[2]}</p></div>` : ''}${s.q.map(field).join('')}</div>`).join('');
const stepEls = $$('#qbody .step');
const answers = q => new FormData(quiz).getAll('q' + q.id).map(v => v.trim()).filter(Boolean);
const track = () => TRACKS.indexOf(answers(STEPS[0].q[0])[0]);
const path = () => [0, 1 + Math.max(0, track()), 4, 5, 6];
let at = 0;
function go(n, move) {
  at = n;
  const cur = path()[at];
  stepEls.forEach((e, i) => e.hidden = i !== cur);
  $$('.qbar i').forEach((e, i) => e.classList.toggle('done', i <= at));
  $('#qstep').textContent = `שלב ${at + 1} מתוך 5`;
  $('#qback').hidden = !at;
  $('#qnext').textContent = at === 4 ? 'שליחת השאלון' : 'הבא';
  $('#qerr').textContent = '';
  if (move) { $('.qbar').scrollIntoView({ block: 'start' }); stepEls[cur].querySelector('h4')?.focus({ preventScroll: true }); }
}
go(0);
$('#qback').addEventListener('click', () => go(at - 1, true));
quiz.addEventListener('input', () => $('#qerr').textContent = '');
quiz.addEventListener('submit', async e => {
  e.preventDefault();
  const bad = STEPS[path()[at]].q.find(q => !q.opt && !answers(q).length || q.type === 'email' && !$('#q' + q.id).checkValidity());
  if (bad) {
    $('#qerr').textContent = bad.type === 'email' && answers(bad).length ? 'כתובת המייל לא נראית תקינה.' : 'חסרה תשובה: ' + bad.t;
    const el = quiz.querySelector(`[data-q="${bad.id}"]`);
    el.scrollIntoView({ block: 'center' }); el.querySelector('input,textarea').focus({ preventScroll: true });
    return;
  }
  if (at < 4) return go(at + 1, true);
  const used = path().flatMap(i => STEPS[i].q), body = new URLSearchParams();
  used.forEach(q => answers(q).forEach(v => body.append('entry.' + q.id, v)));
  body.append('fvv', '1'); body.append('pageHistory', '0,' + (1 + track()) + ',4');
  const next = $('#qnext'); next.disabled = true; next.textContent = 'שולח...';
  try {
    // Google does not let a site read its reply, so this only fails when the request could not leave the browser
    await fetch(FORM, { method: 'POST', mode: 'no-cors', body });
    quiz.reset();
    quiz.querySelectorAll(':scope>:not(.qhead)').forEach(x => x.remove());
    quiz.insertAdjacentHTML('beforeend', `<div class="thanks" tabindex="-1"><h3 class="lime" style="font-size:36px">תודה 🙏</h3><p>עברתי איתך עכשיו את הצעד הראשון. אעבור על התשובות כדי להבין איפה אתה נמצא, מה אתה מחפש והאם התהליך מתאים. אם אראה שיש התאמה, נמשיך משם לשיחה קצרה.</p><p dir="ltr" style="text-align:right">MØRPH</p><p style="color:var(--mute);font-size:15px">לא חזרתי אליך תוך 24 שעות? <a href="https://wa.me/${PHONE}">כתבו לי בוואטסאפ</a></p></div>`);
    quiz.querySelector('.thanks').focus({ preventScroll: true }); quiz.scrollIntoView({ block: 'start' });
  } catch {
    next.disabled = false; next.textContent = 'שליחת השאלון';
    const title = 'MØRPH SCHOOL | בדיקת התאמה לליווי אישי';
    sendBox(quiz, title, title + '\n\n' + used.filter(q => answers(q).length).map(q => q.t + '\n' + answers(q).join(', ')).join('\n\n'), 'השליחה לא יצאה מכאן. התשובות שמורות, אפשר לשלוח אותן כך:');
  }
});

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = (el, fn) => new IntersectionObserver(es => fn(es[es.length - 1].isIntersecting), { threshold: .3 }).observe(el);
const setBtn = (b, off, what) => { b.textContent = off ? '▶' : '❚❚'; b.setAttribute('aria-label', (off ? 'הפעלת ' : 'עצירת ') + what); };

// Photo carousel: turns by itself, and by drag, arrows, keys or a click on a side photo
{
  const reel = $('#reel'), ring = reel.querySelector('.ring'), pics = [...ring.children], N = pics.length, spin = $('#spin');
  let pos = 0, inView = false, hold = false, off = calm, from = null;
  const draw = () => pics.forEach((p, i) => {
    let d = (((i - pos) % N) + N) % N; if (d > N / 2) d -= N;
    p.style.setProperty('--d', d.toFixed(3));
    p.style.zIndex = 50 - Math.round(Math.abs(d) * 10);
    p.classList.toggle('front', Math.abs(d) < .5);
  });
  const turn = n => { pos = Math.round(pos + n); draw(); };
  draw(); setBtn(spin, off, 'הקרוסלה');
  seen(reel, v => { inView = v; if (v) pics.forEach(p => p.loading = 'eager'); });
  let last = 0;
  setInterval(() => { if (inView && !hold && !off && !from && !document.hidden && Date.now() - last > 2400) turn(1); }, 2600);
  reel.addEventListener('pointerenter', e => { hold = e.pointerType === 'mouse'; });
  reel.addEventListener('pointerleave', () => { hold = false; });
  reel.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { last = Date.now(); turn(+b.dataset.go); } });
  spin.addEventListener('click', () => { off = !off; hold = false; setBtn(spin, off, 'הקרוסלה'); });
  reel.addEventListener('keydown', e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n) { e.preventDefault(); last = Date.now(); turn(n); } });
  ring.addEventListener('pointerdown', e => { if (e.button) return; from = { x: e.clientX, pos, v: 0, t: e.timeStamp, lx: e.clientX }; ring.setPointerCapture(e.pointerId); });
  ring.addEventListener('pointermove', e => {
    if (!from) return;
    if (Math.abs(e.clientX - from.x) > 5) reel.classList.add('drag');
    const w = pics[0].offsetWidth * .74;
    from.v = (e.clientX - from.lx) / Math.max(1, e.timeStamp - from.t) / w; from.lx = e.clientX; from.t = e.timeStamp;
    pos = from.pos - (e.clientX - from.x) / w; draw();
  });
  const drop = e => {
    if (!from) return;
    const f = from; from = null; last = Date.now(); reel.classList.remove('drag');
    if (e.type === 'pointerup' && Math.abs(e.clientX - f.x) < 6) {
      const i = pics.indexOf(document.elementFromPoint(e.clientX, e.clientY));
      pos = f.pos; turn(i < 0 ? 0 : parseFloat(pics[i].style.getPropertyValue('--d')));
    } else turn(Math.max(-2, Math.min(2, -f.v * 160)));
  };
  ring.addEventListener('pointerup', drop); ring.addEventListener('pointercancel', drop);
}

// Performance video: muted clips from along the show run by themselves; a click opens the full show on YouTube at that moment.
// Where YouTube is blocked (as in the Claude preview) the cover picture and the link stay
{
  const VID = '7mm_VmPmjg8', CLIP = 9000, SPOTS = [.12, .3, .48, .66, .82, .22, .4, .57, .74, .9];
  const box = $('#player'), link = $('#play'), cut = $('#cut');
  let yt, ready = false, asked = false, inView = false, off = calm, n = 0, next, show;
  const at = k => Math.floor((yt.getDuration() || 0) * SPOTS[k % SPOTS.length]);
  const jump = () => { box.classList.add('jump'); setTimeout(() => { if (ready) yt.seekTo(at(++n), true); }, 350); };
  const sync = () => {
    if (!ready) return;
    if (inView && !off && !document.hidden) yt.playVideo();
    else { yt.pauseVideo(); clearInterval(next); clearTimeout(show); next = show = 0; box.classList.remove('live', 'jump'); }
  };
  const state = e => {
    if (e.data !== YT.PlayerState.PLAYING) return;
    if (!inView || off || document.hidden) return sync();
    cut.hidden = false;
    setTimeout(() => box.classList.remove('jump'), 250);
    // the cover stays on until YouTube's own title bar has faded
    if (!show) show = setTimeout(() => box.classList.add('live'), 3200);
    if (!next) { if (!n && yt.getCurrentTime() < 5) yt.seekTo(at(0), true); next = setInterval(jump, CLIP); }
  };
  const load = () => {
    if (asked) return; asked = true;
    window.onYouTubeIframeAPIReady = () => {
      yt = new YT.Player('yt', { videoId: VID, playerVars: { autoplay: 1, mute: 1, controls: 0, playsinline: 1, rel: 0, disablekb: 1, fs: 0, iv_load_policy: 3 },
        events: { onReady: () => { ready = true; yt.mute(); const f = yt.getIframe(); f.tabIndex = -1; f.title = 'קטעים מההופעה'; sync(); }, onStateChange: state, onError: () => { off = true; sync(); cut.hidden = true; } } });
    };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.append(s);
  };
  setBtn(cut, off, 'הווידאו'); if (calm) cut.hidden = false;
  seen(box, v => { inView = v; if (v && !off) load(); sync(); });
  document.addEventListener('visibilitychange', sync);
  cut.addEventListener('click', () => { off = !off; setBtn(cut, off, 'הווידאו'); if (!off) load(); sync(); });
  link.addEventListener('click', () => { const t = ready ? Math.floor(yt.getCurrentTime()) : 0; link.href = 'https://www.youtube.com/watch?v=' + VID + (t > 5 ? '&t=' + t + 's' : ''); });
}

// Hero video
const stage = $('.stage'), loop = $('#loop'), intro = $('#intro'), still = $('#still');
let stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mark = () => { still.textContent = stopped ? '▶' : '❚❚'; still.setAttribute('aria-label', stopped ? 'הפעלת וידאו הרקע' : 'עצירת וידאו הרקע'); };
const run = () => { if (!stopped && !document.hidden && $('[data-view=home]').classList.contains('on')) loop.play().catch(() => {}); };
// Opening order: logo intro, then the site. The loop starts loading only once the intro plays, so it cannot slow it down
const root = document.documentElement, cover = $('#opening');
const load = () => { if (!loop.src) loop.src = matchMedia('(max-width: 700px)').matches ? 'media/loop-m.mp4' : 'media/loop-d.mp4'; };
let opened = false;
const open = () => { if (opened) return; opened = true; load(); root.classList.remove('opening'); run(); setTimeout(() => cover.remove(), 1000); };
mark();
if (!root.classList.contains('opening')) open();
else {
  intro.addEventListener('ended', open); intro.addEventListener('error', open);
  ['pointerdown', 'keydown', 'wheel'].forEach(t => addEventListener(t, open, { once: true, passive: true })); // skip
  const slow = setTimeout(open, 5000); // the intro did not start in time
  intro.addEventListener('playing', () => { clearTimeout(slow); load(); setTimeout(open, 5500); }, { once: true });
  intro.play().catch(open);
}
still.addEventListener('click', () => { stopped = !stopped; mark(); stopped ? loop.pause() : run(); });
addEventListener('hashchange', () => { open(); run(); });
document.addEventListener('visibilitychange', run);
}

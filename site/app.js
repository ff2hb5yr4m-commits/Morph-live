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
// Fold-out link menus: one open at a time; Escape, a click outside or a choice closes them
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

// Video: plays inside the page. If the host blocks YouTube frames (as the Claude preview does), the poster comes back with a note
const player = $('#player'), play = $('#play');
play.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.title = 'Morph - Live @ Feel the Music festival 2025';
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.src = 'https://www.youtube.com/embed/7mm_VmPmjg8?autoplay=1&playsinline=1&rel=0';
  player.replaceChildren(f);
});
document.addEventListener('securitypolicyviolation', e => {
  if (!/^(frame|child)-src/.test(e.effectiveDirective)) return;
  $('#play') || player.replaceChildren(play);
  $('#playnote').textContent = 'התצוגה המקדימה חוסמת את YouTube. הנגן יפעל כאן כשהאתר יעלה לאוויר.';
});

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

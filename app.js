// Ohda web client. Paste the Web app URL of the Ohda Apps Script deployment here.
const API_URL = 'https://script.google.com/macros/s/AKfycbxczB-4kURSx9AbbF2009AZxvEk2WNGZNHIAktWir0vftSdw8wjdUCFDuY8ZaWE3nBClg/exec';
const AR = { brand:'عُهدة', signin:'دخول', email:'البريد الإلكتروني', password:'كلمة المرور', out:'خروج', dash:'لوحة التحكم', neu:'طلب سلفة', list:'الطلبات', users:'المستخدمون',
 total:'إجمالي الطلبات', proc:'قيد المعالجة', paidN:'المصروفة', paidUsd:'المصروف بالدولار', pcrWait:'تسويات معلقة', pcrDone:'تسويات مكتملة', bals:'الأرصدة الحالية', byDept:'حسب القسم', byProj:'حسب المشروع', name:'الاسم', balance:'الرصيد (دولار)', status:'الحالة', count:'العدد', empty:'لا توجد بيانات بعد.',
 recipient:'المستلم إن لم يكن مقدم الطلب', dept:'القسم', project:'المشروع', amount:'المبلغ', currency:'العملة', description:'الوصف', budgetLine:'بند الموازنة (اختياري)', location:'الموقع', phone:'الهاتف (اختياري)', method:'طريقة الدفع', payName:'اسم البنك أو المحفظة', payAccount:'اسم الحساب', payNumber:'رقم الحساب أو IBAN أو رمز المحفظة', notes:'ملاحظات (اختياري)', needBy:'تاريخ الاحتياج', send:'طلب رمز السلفة', created:'تم إنشاء الطلب',
 search:'بحث بالرمز أو الاسم أو المشروع', all:'كل الحالات', signed:'النموذج الموقع', upload:'رفع النموذج', back:'إعادة للتوقيع', rate:'السعر لكل 1 دولار', proof:'إثبات الدفع', pay:'تسجيل الصرف', sure:'تأكيد الصرف؟ اضغط مرة ثانية', files:'المرفقات', payment:'إثبات الدفع', done:'تم الحفظ', roles:'الأدوار', active:'فعال', save:'حفظ المستخدم', edit:'تعديل', newpw:'كلمة مرور (اتركها فارغة للإبقاء)', nourl:'لم يضبط رابط الخادم في app.js', wait:'جار التحميل…',
 'Awaiting signature':'بانتظار التوقيع','Awaiting payment':'بانتظار الصرف','Paid':'مصروفة','With finance':'لدى المالية','Owed to requester':'مستحق للموظف','Cleared':'مسدد','Balance open':'رصيد مفتوح','Monthly reconciliation due':'التسوية الشهرية مستحقة',
 Requester:'مقدم طلب',Finance:'المالية',Ledger:'الدفتر',Export:'التصدير',Admin:'مدير النظام',Cash:'نقدا',Bank:'بنك',Wallet:'محفظة',Syria:'سوريا',Turkiye:'تركيا',
 BAD_LOGIN:'البريد أو كلمة المرور غير صحيحة',LOCKED:'محاولات كثيرة، حاول بعد 10 دقائق',SESSION_EXPIRED:'انتهت الجلسة، سجل الدخول',FORBIDDEN:'ليست لديك صلاحية',BAD_AMOUNT:'مبلغ غير صالح (منزلتان على الأكثر)',BAD_RATE:'أدخل سعر الصرف',FILE_REQUIRED:'أرفق الملف',BAD_FILE_TYPE:'المسموح PDF أو JPG أو PNG',FILE_TOO_LARGE:'الملف أكبر من 5MB',BAD_STATUS:'تغيرت حالة الطلب، حدث الصفحة',PAYMENT_DETAILS_REQUIRED:'أكمل بيانات البنك أو المحفظة',BAD_EMAIL:'البريد غير صالح أو مستخدم',PASSWORD_TOO_SHORT:'كلمة المرور 8 أحرف على الأقل',BAD_ROLES:'اختر دورا',CANNOT_DEMOTE_SELF:'لا يمكنك إزالة صلاحيتك' };
const EN = { brand:'Ohda', signin:'Sign in', email:'Email', password:'Password', out:'Sign out', dash:'Dashboard', neu:'New advance', list:'Requests', users:'Users', total:'All requests', proc:'In progress', paidN:'Paid', paidUsd:'Paid out (USD)', pcrWait:'Reconciliations pending', pcrDone:'Reconciliations approved', bals:'Current balances', byDept:'By department', byProj:'By project', name:'Name', balance:'Balance (USD)', status:'Status', count:'Count', empty:'Nothing here yet.',
 recipient:'Recipient, if not the requester', dept:'Department', project:'Project', amount:'Amount', currency:'Currency', description:'Description', budgetLine:'Budget line (optional)', location:'Location', phone:'Phone (optional)', method:'Payment information', payName:'Bank or wallet name', payAccount:'Account name', payNumber:'Account no., IBAN or wallet code', notes:'Notes (optional)', needBy:'Date required', send:'Request JAR code', created:'Request created',
 search:'Search code, name or project', all:'All statuses', signed:'Signed form', upload:'Upload form', back:'Return for signature', rate:'Rate per 1 USD', proof:'Payment proof', pay:'Record payment', sure:'Press again to confirm payment', files:'Attachments', payment:'Payment proof', done:'Saved', roles:'Roles', active:'Active', save:'Save user', edit:'Edit', newpw:'Password (blank keeps it)', nourl:'Server URL is not set in app.js', wait:'Loading…', BAD_LOGIN:'Wrong email or password', LOCKED:'Too many attempts, wait 10 minutes', SESSION_EXPIRED:'Session ended, sign in again', FORBIDDEN:'You do not have permission', BAD_AMOUNT:'Invalid amount (2 decimals at most)', BAD_RATE:'Enter the exchange rate', FILE_REQUIRED:'Attach the file', BAD_FILE_TYPE:'PDF, JPG or PNG only', FILE_TOO_LARGE:'File is over 5MB', BAD_STATUS:'The request changed, reload', PAYMENT_DETAILS_REQUIRED:'Complete the bank or wallet details', BAD_EMAIL:'Email invalid or in use', PASSWORD_TOO_SHORT:'Password needs 8+ characters', BAD_ROLES:'Choose a role', CANNOT_DEMOTE_SELF:'You cannot remove your own access' };
let lang = 'ar', token = '', user = null, tab = 'dash';
try { lang = localStorage.getItem('ohda_lang') || 'ar'; token = sessionStorage.getItem('ohda_token') || ''; } catch (e) {}
const t = k => (lang === 'ar' ? AR : EN)[k] || k, $ = i => document.getElementById(i);
const usd = c => (c / 100).toLocaleString('en-US', { minimumFractionDigits: 2 });
function el(tag, attrs, ...kids) {   // text is always inserted as text, never as HTML
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) k.startsWith('on') ? n[k] = v : v !== false && v != null && n.setAttribute(k, v === true ? '' : v);
  n.append(...kids.flat().filter(x => x != null && x !== false)); return n;
}
let timer;
function say(m, bad) { const b = $('msg'); b.textContent = m; b.className = bad ? 'bad' : ''; b.hidden = false; clearTimeout(timer); timer = setTimeout(() => b.hidden = true, 4000); }
async function call(a, p) {
  if (!API_URL) throw new Error('nourl');
  const r = await (await fetch(API_URL, { method: 'POST', body: JSON.stringify({ a, p: { ...p, token } }) })).json();
  if (!r.ok) { if (r.e === 'SESSION_EXPIRED') signOut(); throw new Error(r.e); }
  return r.d;
}
// runs an action once: the button stays disabled until the server answers
async function act(btn, f) { btn.disabled = true; try { await f(); } catch (e) { say(t(e.message), true); } btn.disabled = false; }
const button = (label, f, cls) => el('button', { type: 'button', class: cls, onclick: e => act(e.currentTarget, f) }, t(label));
const field = (k, props, tag = 'input') => el('label', { class: k === 'description' || k === 'notes' ? 'wide' : null }, t(k), el(tag, { name: k, ...props }));
const select = (k, opts) => el('label', {}, t(k), el('select', { name: k }, el('option', { value: '' }, '—'), opts.map(o => el('option', { value: o }, t(o)))));
const values = box => Object.fromEntries([...box.querySelectorAll('[name]')].filter(i => i.type !== 'file').map(i => [i.name, i.value]));
const fileOf = input => new Promise((ok, no) => {
  const f = input.files[0]; if (!f) return no(new Error('FILE_REQUIRED'));
  if (f.size > 5e6) return no(new Error('FILE_TOO_LARGE'));
  const r = new FileReader(); r.onload = () => ok({ name: f.name, type: f.type, data: r.result.split(',')[1] }); r.onerror = () => no(new Error('FILE_REQUIRED')); r.readAsDataURL(f);
});
const table = (heads, rows) => rows.length ? el('div', { class: 'box x' }, el('table', {}, el('tr', {}, heads.map(h => el('th', {}, t(h)))), rows.map(r => el('tr', {}, r.map(c => el('td', {}, c)))))) : el('div', { class: 'box' }, t('empty'));
const has = (...r) => r.some(x => user.roles.includes(x));

function signOut() { token = ''; user = null; try { sessionStorage.removeItem('ohda_token'); } catch (e) {} render(); }
function loginView() {
  const box = el('form', { class: 'box login', onsubmit: e => { e.preventDefault(); act(e.target.querySelector('button'), async () => {
    const d = await call('login', values(box)); token = d.token; user = d.user; tab = 'dash';
    try { sessionStorage.setItem('ohda_token', token); } catch (x) {} render(); }); } },
    field('email', { type: 'email', required: true, autocomplete: 'username' }), field('password', { type: 'password', required: true, autocomplete: 'current-password' }), el('button', { class: 'p' }, t('signin')));
  return box;
}
async function dashView() {
  const jar = has('Requester', 'Finance'), money = has('Requester', 'Finance', 'Ledger');
  const [list, pcr, bals, led] = await Promise.all([jar ? call('jar.list') : [], jar ? call('pcr.list') : [], money ? call('balances.list') : [], money ? call('ledger.list') : []]);
  if (!money) return el('div', { class: 'box' }, t('empty'));
  const paid = led.filter(l => l.ref.startsWith('JAR'));
  const stat = (k, v) => el('div', {}, t(k), el('b', { dir: 'ltr' }, String(v)));
  const by = key => { const m = {}; list.forEach(j => m[j[key]] = (m[j[key]] || 0) + 1); return table([key === 'dept' ? 'dept' : 'project', 'count'], Object.entries(m)); };
  return el('div', {},
    el('div', { class: 'sum' }, jar && [stat('total', list.length), stat('proc', list.filter(j => j.status !== 'Paid').length), stat('paidN', list.filter(j => j.status === 'Paid').length)], stat('paidUsd', usd(paid.reduce((s, l) => s + +l.usdCents, 0))),
      jar && [stat('pcrWait', pcr.filter(c => c.status === 'With finance').length), stat('pcrDone', pcr.filter(c => c.status === 'Approved').length)]),
    el('h2', {}, t('bals')), table(['name', 'balance', 'status'], bals.map(b => [b.name, el('bdi', { dir: 'ltr' }, usd(b.usdCents)), t(b.status)])),
    jar && [el('h2', {}, t('byDept')), by('dept'), el('h2', {}, t('byProj')), by('project')]);
}
function newView() {
  const projects = ['Orange', 'Shared Costs', ...Array.from({ length: 901 }, (_, i) => String(i + 100))];
  const box = el('div', { class: 'box grid' },
    select('dept', ['Programs','Finance','Supply chains','Grants','People and Culture','Information Technology','Operations','Other']), select('project', projects),
    field('amount', { inputmode: 'decimal', dir: 'ltr' }), select('currency', ['USD', 'TL', 'SYP']), field('needBy', { type: 'date' }), select('location', ['Syria', 'Turkiye']),
    field('description', { rows: 3 }, 'textarea'), select('method', ['Cash', 'Bank', 'Wallet']), field('payName'), field('payAccount'), field('payNumber', { dir: 'ltr' }),
    field('recipient'), field('budgetLine'), field('phone', { type: 'tel', dir: 'ltr' }), field('notes'));
  const acct = [...box.querySelectorAll('[name^=pay]')].map(i => i.parentNode), m = box.querySelector('[name=method]');
  (m.onchange = () => acct.forEach(l => l.hidden = !m.value || m.value === 'Cash'))();
  box.append(el('div', { class: 'wide' }, button('send', async () => { const j = await call('jar.create', values(box)); tab = 'list'; await render(); say(t('created') + ' ' + j.code); }, 'p')));
  return box;
}
async function openFile(f) {
  const d = await call('file.get', { id: f.id });
  const url = URL.createObjectURL(new Blob([Uint8Array.from(atob(d.data), c => c.charCodeAt(0))], { type: d.type }));
  el('a', { href: url, download: d.name }).click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function jarCard(j) {
  const steps = ['Awaiting signature', 'Awaiting payment', 'Paid'], at = steps.indexOf(j.status);
  const act2 = el('div', { class: 'row' }), input = () => el('input', { type: 'file', accept: '.pdf,.jpg,.jpeg,.png' });
  const after = async () => { await render(); say(t('done')); };
  if (j.status === steps[0] && j.owner === user.id) { const f = input(); act2.append(el('label', {}, t('signed'), f), button('upload', async () => { await call('jar.sign', { id: j.id, file: await fileOf(f) }); await after(); }, 'p')); }
  if (j.status === steps[1] && has('Finance')) {
    const amt = el('input', { inputmode: 'decimal', dir: 'ltr', value: j.amountCents / 100 }), rate = el('input', { inputmode: 'decimal', dir: 'ltr' }), f = input();
    let armed = false;
    act2.append(el('label', {}, t('amount') + ' ' + j.currency, amt), j.currency !== 'USD' && el('label', {}, t('rate'), rate) || '', el('label', {}, t('proof'), f),
      button('pay', async () => { if (!armed) { armed = true; return say(t('sure')); } armed = false; await call('jar.pay', { id: j.id, amount: amt.value, rate: rate.value, file: await fileOf(f) }); await after(); }, 'p'),
      button('back', async () => { await call('jar.unsign', { id: j.id }); await after(); }));
    amt.oninput = rate.oninput = () => armed = false;
  }
  return el('article', { class: 'box' },
    el('div', { class: 'row between' }, el('b', { dir: 'ltr' }, j.code), el('b', { dir: 'ltr' }, (j.amountCents / 100).toLocaleString('en-US') + ' ' + j.currency)),
    el('div', {}, `${j.requester} | ${t(j.dept)} | ${j.project} | ${j.created.slice(0, 10)}`), el('div', {}, j.description),
    el('small', {}, `${t('needBy')}: ${j.needBy} | ${t(j.method)} ${[j.payName, j.payAccount, j.payNumber].filter(Boolean).join(' / ')}`),
    el('ol', { class: 'track' }, steps.map((s, i) => el('li', { class: i <= at ? 'd' : null, 'aria-current': i === at ? 'step' : null }, t(s)))),
    j.files.length ? el('div', { class: 'row' }, t('files'), j.files.map(f => button(f.kind.split(':')[0], () => openFile(f)))) : null, act2);
}
async function listView() {
  const list = (await call('jar.list')).reverse(), out = el('div');
  const q = el('input', { placeholder: t('search'), 'aria-label': t('search') });
  const s = el('select', { 'aria-label': t('status') }, el('option', { value: '' }, t('all')), ['Awaiting signature', 'Awaiting payment', 'Paid'].map(x => el('option', { value: x }, t(x))));
  const draw = () => { const found = list.filter(j => (!s.value || j.status === s.value) && `${j.code} ${j.requester} ${j.project}`.toLowerCase().includes(q.value.toLowerCase()));
    out.replaceChildren(...(found.length ? found.map(jarCard) : [el('div', { class: 'box' }, t('empty'))])); };
  q.oninput = s.onchange = draw; draw();
  return el('div', {}, el('div', { class: 'row', style: 'margin-bottom:12px' }, q, s), out);
}
async function usersView() {
  const list = await call('users.list'); let id = null;
  const boxes = ['Requester', 'Finance', 'Ledger', 'Export', 'Admin'].map(r => el('input', { type: 'checkbox', value: r }));
  const on = el('input', { type: 'checkbox', checked: true });
  const form = el('div', { class: 'box grid' }, field('name'), field('email', { type: 'email', autocomplete: 'off' }), field('newpw', { type: 'password', autocomplete: 'new-password' }),
    el('div', { class: 'row wide' }, t('roles'), boxes.map(b => el('span', {}, b, ' ' + t(b.value))), el('span', {}, on, ' ' + t('active'))));
  form.append(el('div', { class: 'wide' }, button('save', async () => { const v = values(form);
    await call('users.save', { id, name: v.name, email: v.email, password: v.newpw, roles: boxes.filter(b => b.checked).map(b => b.value), active: on.checked }); await render(); say(t('done')); }, 'p')));
  const edit = u => button('edit', () => { id = u.id; form.querySelector('[name=name]').value = u.name; form.querySelector('[name=email]').value = u.email; boxes.forEach(b => b.checked = u.roles.includes(b.value)); on.checked = u.active; scrollTo(0, 0); });
  return el('div', {}, form, table(['name', 'email', 'roles', 'active', 'edit'], list.map(u => [u.name, u.email, u.roles.map(t).join(', '), u.active ? '✓' : '✗', edit(u)])));
}
let seq = 0;
async function render() {
  const n = ++seq;
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('brand').textContent = t('brand'); $('lang').textContent = lang === 'ar' ? 'English' : 'العربية'; $('out').textContent = t('out');
  $('out').hidden = !user; $('who').textContent = user ? user.name : '';
  if (!user) { $('nav').replaceChildren(); return $('app').replaceChildren(loginView()); }
  const tabs = ['dash', has('Requester') && 'neu', has('Requester', 'Finance') && 'list', has('Admin') && 'users'].filter(Boolean);
  if (!tabs.includes(tab)) tab = 'dash';
  $('nav').replaceChildren(...tabs.map(k => el('button', { class: k === tab ? 'on' : null, onclick: () => { tab = k; render(); } }, t(k))));
  $('app').replaceChildren(el('p', {}, t('wait')));
  try { const view = await ({ dash: dashView, neu: newView, list: listView, users: usersView })[tab](); if (n === seq) $('app').replaceChildren(view); }
  catch (e) { if (n === seq && user) { $('app').replaceChildren(); say(t(e.message), true); } }
}
$('lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('ohda_lang', lang); } catch (e) {} render(); };
$('out').onclick = signOut;
render();
if (token) call('me').then(d => { user = d.user; render(); }).catch(() => signOut());

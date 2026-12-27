// Ohda web client. The server URL is in config.js.
const AR = { brand:'عُهدة', signin:'دخول', email:'البريد الإلكتروني', password:'كلمة المرور', out:'خروج', dash:'لوحة التحكم', neu:'طلب سلفة', list:'الطلبات', users:'المستخدمون',
 total:'إجمالي الطلبات', proc:'قيد المعالجة', paidN:'المصروفة', paidUsd:'المصروف بالدولار', pcrWait:'تسويات معلقة', pcrDone:'تسويات مكتملة', bals:'الأرصدة الحالية', balances:'الأرصدة', byDept:'حسب القسم', byProj:'حسب المشروع', name:'الاسم', balance:'الرصيد (دولار)', status:'الحالة', count:'العدد', empty:'لا توجد بيانات بعد.',
 recipient:'المستلم إن لم يكن مقدم الطلب', dept:'القسم', project:'المشروع', amount:'المبلغ', currency:'العملة', description:'الوصف', budgetLine:'بند الموازنة (اختياري)', location:'الموقع', phone:'الهاتف (اختياري)', method:'طريقة الدفع', payName:'اسم البنك أو المحفظة', payAccount:'اسم الحساب', payNumber:'رقم الحساب أو IBAN أو رمز المحفظة', notes:'ملاحظات (اختياري)', needBy:'تاريخ الاحتياج', send:'طلب رمز السلفة', created:'تم إنشاء الطلب',
 search:'بحث بالرمز أو الاسم أو المشروع', all:'كل الحالات', signed:'النموذج الموقع', upload:'رفع النموذج', back:'إعادة للتوقيع', rate:'السعر لكل 1 دولار', proof:'إثبات الدفع', pay:'تسجيل الصرف', sure:'تأكيد الصرف؟ اضغط مرة ثانية', files:'المرفقات', payment:'إثبات الدفع', done:'تم الحفظ', roles:'الأدوار', active:'فعال', save:'حفظ المستخدم', edit:'تعديل', newpw:'كلمة مرور (اتركها فارغة للإبقاء)', nourl:'لم يضبط رابط الخادم في config.js', wait:'جار التحميل…',
 'Awaiting signature':'بانتظار التوقيع','Awaiting payment':'بانتظار الصرف','Paid':'مصروفة','With finance':'لدى المالية','Owed to requester':'مستحق للموظف','Cleared':'مسدد','Balance open':'رصيد مفتوح','Monthly reconciliation due':'التسوية الشهرية مستحقة',
 Requester:'مقدم طلب',Finance:'المالية',Ledger:'الدفتر',Export:'التصدير',Admin:'مدير النظام',Cash:'نقدا',Bank:'بنك',Wallet:'محفظة',Syria:'سوريا',Turkiye:'تركيا',
 BAD_LOGIN:'البريد أو كلمة المرور غير صحيحة',LOCKED:'محاولات كثيرة، حاول بعد 10 دقائق',SESSION_EXPIRED:'انتهت الجلسة، سجل الدخول',FORBIDDEN:'ليست لديك صلاحية',BAD_AMOUNT:'مبلغ غير صالح (منزلتان على الأكثر)',BAD_RATE:'أدخل سعر الصرف',FILE_REQUIRED:'أرفق الملف',BAD_FILE_TYPE:'المسموح PDF أو JPG أو PNG',FILE_TOO_LARGE:'الملف أكبر من 5MB',BAD_STATUS:'تغيرت حالة الطلب، حدث الصفحة',PAYMENT_DETAILS_REQUIRED:'أكمل بيانات البنك أو المحفظة',BAD_EMAIL:'البريد غير صالح أو مستخدم',PASSWORD_TOO_SHORT:'كلمة المرور 8 أحرف على الأقل',BAD_ROLES:'اختر دورا',CANNOT_DEMOTE_SELF:'لا يمكنك إزالة صلاحيتك' };
const EN = { brand:'Ohda', signin:'Sign in', email:'Email', password:'Password', out:'Sign out', dash:'Dashboard', neu:'New advance', list:'Requests', users:'Users', total:'All requests', proc:'In progress', paidN:'Paid', paidUsd:'Paid out (USD)', pcrWait:'Reconciliations pending', pcrDone:'Reconciliations approved', bals:'Current balances', balances:'Balances', byDept:'By department', byProj:'By project', name:'Name', balance:'Balance (USD)', status:'Status', count:'Count', empty:'Nothing here yet.',
 recipient:'Recipient, if not the requester', dept:'Department', project:'Project', amount:'Amount', currency:'Currency', description:'Description', budgetLine:'Budget line (optional)', location:'Location', phone:'Phone (optional)', method:'Payment information', payName:'Bank or wallet name', payAccount:'Account name', payNumber:'Account no., IBAN or wallet code', notes:'Notes (optional)', needBy:'Date required', send:'Request JAR code', created:'Request created',
 search:'Search code, name or project', all:'All statuses', signed:'Signed form', upload:'Upload form', back:'Return for signature', rate:'Rate per 1 USD', proof:'Payment proof', pay:'Record payment', sure:'Press again to confirm payment', files:'Attachments', payment:'Payment proof', done:'Saved', roles:'Roles', active:'Active', save:'Save user', edit:'Edit', newpw:'Password (blank keeps it)', nourl:'Server URL is not set in config.js', wait:'Loading…', BAD_LOGIN:'Wrong email or password', LOCKED:'Too many attempts, wait 10 minutes', SESSION_EXPIRED:'Session ended, sign in again', FORBIDDEN:'You do not have permission', BAD_AMOUNT:'Invalid amount (2 decimals at most)', BAD_RATE:'Enter the exchange rate', FILE_REQUIRED:'Attach the file', BAD_FILE_TYPE:'PDF, JPG or PNG only', FILE_TOO_LARGE:'File is over 5MB', BAD_STATUS:'The request changed, reload', PAYMENT_DETAILS_REQUIRED:'Complete the bank or wallet details', BAD_EMAIL:'Email invalid or in use', PASSWORD_TOO_SHORT:'Password needs 8+ characters', BAD_ROLES:'Choose a role', CANNOT_DEMOTE_SELF:'You cannot remove your own access' };
Object.assign(AR,{sumLines:'مجموع التسوية',pcr:'التسويات',fin:'الإدارة المالية',ledger:'الدفتر',advance:'السلفة الأصلية',addLine:'إضافة سطر',invoice:'رقم الفاتورة',vendor:'المورد',payDate:'تاريخ الدفع',invoiceFile:'الفاتورة',paymentFile:'إثبات الدفع (اختياري)',rateFile:'إثبات السعر (اختياري)',del:'حذف',signedPcr:'التسوية الموقعة',sendFin:'إرسال للمالية',approve:'اعتماد التسوية',ret:'إعادة للتعديل',reason:'سبب الإعادة',again:'اضغط مرة ثانية للتأكيد',giveBack:'إرجاع مبلغ (دولار)',transfer:'إثبات التحويل',sendRet:'إرسال الإثبات',confirmRet:'تأكيد الاستلام',reject:'رفض',settle:'تسجيل دفع الفرق',returns:'تحويلات بانتظار التأكيد',date:'التاريخ',ref:'المرجع',Draft:'مسودة',Approved:'معتمدة',DUPLICATE_INVOICE:'هذه الفاتورة مسجلة لهذا المورد',NO_OPEN_BALANCE:'لا يوجد رصيد مفتوح',LINE_INCOMPLETE:'أكمل جميع حقول السطر',ABOVE_BALANCE:'المبلغ أكبر من الرصيد',RETURN_PENDING:'يوجد تحويل بانتظار التأكيد',NOTHING_OWED:'لا يوجد فرق مستحق',NO_LINES:'أضف سطرا أولا',TOO_MANY_LINES:'بلغت الحد الأقصى للأسطر',DATE_REQUIRED:'حدد التاريخ'});
Object.assign(EN,{sumLines:'Reconciliation total',pcr:'Reconciliations',fin:'Finance',ledger:'Ledger',advance:'Original advance',addLine:'Add line',invoice:'Invoice no.',vendor:'Vendor',payDate:'Payment date',invoiceFile:'Invoice',paymentFile:'Payment proof (optional)',rateFile:'Rate proof (optional)',del:'Delete',signedPcr:'Signed reconciliation',sendFin:'Send to Finance',approve:'Approve reconciliation',ret:'Return for changes',reason:'Reason for return',again:'Press again to confirm',giveBack:'Amount to return (USD)',transfer:'Transfer proof',sendRet:'Send proof',confirmRet:'Confirm received',reject:'Reject',settle:'Record difference paid',returns:'Transfers awaiting confirmation',date:'Date',ref:'Reference',DUPLICATE_INVOICE:'This invoice is already entered for this vendor',NO_OPEN_BALANCE:'No open balance',LINE_INCOMPLETE:'Complete every line field',ABOVE_BALANCE:'Amount is above the balance',RETURN_PENDING:'A transfer is already awaiting confirmation',NOTHING_OWED:'Nothing is owed',NO_LINES:'Add a line first',TOO_MANY_LINES:'Line limit reached',DATE_REQUIRED:'Choose the date'});
let lang = 'ar', token = '', user = null, tab = 'dash';
try { lang = localStorage.getItem('ohda_lang') || 'ar'; token = sessionStorage.getItem('ohda_token') || ''; } catch (e) {}
const t = k => (lang === 'ar' ? AR : EN)[k] || k, $ = i => document.getElementById(i);
const usd = c => (c / 100).toLocaleString('en-US', { minimumFractionDigits: 2 });
function el(tag, attrs, ...kids) {   // text is always inserted as text, never as HTML
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) k.startsWith('on') ? n[k] = v : v !== false && v != null && n.setAttribute(k, v === true ? '' : v);
  n.append(...kids.flat(Infinity).filter(x => x != null && x !== false)); return n;
}
let timer;
function say(m, bad) { const b = $('msg'); b.textContent = m; b.className = bad ? 'bad' : ''; b.hidden = false; clearTimeout(timer); timer = setTimeout(() => b.hidden = true, 4000); }
async function call(a, p) {
  if (!API_URL) throw new Error('nourl');
  let r;
  try { r = await (await fetch(API_URL, { method: 'POST', body: JSON.stringify({ a, p: { ...p, token } }) })).json(); }
  catch (e) { throw new Error('OFFLINE'); }
  if (!r.ok) { if (r.e === 'SESSION_EXPIRED') signOut(); throw new Error(r.e); }
  return r.d;
}
// runs an action once: the button stays disabled until the server answers
async function act(btn, f) { btn.disabled = true; try { await f(); } catch (e) { say(t(e.message), true); } btn.disabled = false; }
const button = (label, f, cls) => el('button', { type: 'button', class: cls === 'p' ? 'btn pri' : 'btn', onclick: e => act(e.currentTarget, f) }, t(label));
const field = (k, props, tag = 'input') => el('label', { class: k === 'description' || k === 'notes' ? 'wide' : null }, t(k), el(tag, { name: k, ...props }));
const select = (k, opts) => el('label', {}, t(k), el('select', { name: k }, el('option', { value: '' }, '—'), opts.map(o => el('option', { value: o }, t(o)))));
const values = box => Object.fromEntries([...box.querySelectorAll('[name]')].filter(i => i.type !== 'file').map(i => [i.name, i.value]));
const fileOf = input => new Promise((ok, no) => {
  const f = input.files[0]; if (!f) return no(new Error('FILE_REQUIRED'));
  if (f.size > 5e6) return no(new Error('FILE_TOO_LARGE'));
  const r = new FileReader(); r.onload = () => ok({ name: f.name, type: f.type, data: r.result.split(',')[1] }); r.onerror = () => no(new Error('FILE_REQUIRED')); r.readAsDataURL(f);
});
const table = (heads, rows) => rows.length ? el('div', { class: 'card box x' }, el('table', {}, el('tr', {}, heads.map(h => el('th', {}, t(h)))), rows.map(r => el('tr', {}, r.map(c => el('td', {}, c)))))) : el('div', { class: 'card box' }, t('empty'));
const has = (...r) => r.some(x => user.roles.includes(x));

function signOut() { token = ''; user = null; try { sessionStorage.removeItem('ohda_token'); } catch (e) {} render(); }
let mode = 'login';
function publicView() {
  const signup = mode === 'signup', go2 = m => { mode = m; render(); };
  const box = el('form', { class: 'card box login-box', onsubmit: e => { e.preventDefault(); act(e.target.querySelector('button'), async () => {
    await call(mode, values(box)); mode = 'login'; await render(); say(t(signup ? 'signupSent' : 'forgotSent')); }); } },
    el('h2', {}, t(mode)), signup && field('name', { required: true }), field('email', { type: 'email', required: true }), signup && field('password', { type: 'password', required: true, minlength: 8, autocomplete: 'new-password' }), el('button', { class: 'btn pri' }, t('sendReq')));
  return el('div', {}, box, el('div', { class: 'login-box' }, el('button', { type: 'button', class: 'btn', onclick: () => go2('login') }, t('backLogin'))));
}
function loginView() {
  if (mode !== 'login') return publicView();
  const more = el('div', { class: 'login-box row' }, ['signup', 'forgot'].map(m => el('button', { type: 'button', class: 'btn', onclick: () => { mode = m; render(); } }, t(m))));
  const box = el('form', { class: 'card box login-box', onsubmit: e => { e.preventDefault(); act(e.target.querySelector('button'), async () => {
    const d = await call('login', values(box)); token = d.token; user = d.user; tab = 'dash';
    try { sessionStorage.setItem('ohda_token', token); } catch (x) {} render(); }); } },
    field('email', { type: 'email', required: true, autocomplete: 'username' }), field('password', { type: 'password', required: true, autocomplete: 'current-password' }), el('button', { class: 'btn pri' }, t('signin')));
  return el('div', {}, box, more);
}
async function dashView() {
  const jar = has('Requester', 'Finance'), money = has('Requester', 'Finance', 'Ledger');
  const [list, pcr, bals, led] = await Promise.all([jar ? call('jar.list') : [], jar ? call('pcr.list') : [], money ? call('balances.list') : [], money ? call('ledger.list') : []]);
  if (!money) return el('div', { class: 'card box' }, t('empty'));
  const paid = led.filter(l => l.ref.startsWith('JAR'));
  const stat = (k, v) => el('div', { class: 'stat' }, t(k), el('b', { dir: 'ltr' }, String(v)));
  const by = key => { const m = {}; list.forEach(j => m[j[key]] = (m[j[key]] || 0) + 1); return table([key === 'dept' ? 'dept' : 'project', 'count'], Object.entries(m)); };
  const wait = [['✍️', 'Awaiting signature', has('Requester') && list.filter(j => j.owner === user.id && j.status === 'Awaiting signature').length, 'list'],
    ['💵', 'Awaiting payment', has('Finance') && list.filter(j => j.status === 'Awaiting payment').length, 'fin'],
    ['🧾', 'With finance', has('Finance') && pcr.filter(c => c.status === 'With finance').length, 'fin']].filter(x => x[2]);
  return el('div', {},
    el('div', { class: 'greet' }, el('h2', {}, t('hello') + ' ' + user.name)),
    wait.length ? el('div', { class: 'card box' }, el('h2', {}, '⏳ ' + t('waiting')), el('div', { class: 'rgrid' }, wait.map(([i, k, n, to]) => el('button', { type: 'button', class: 'rcard', onclick: () => go(to) }, el('span', { class: 'ric' }, i), el('span', { class: 'rtx' }, t(k)), el('span', { class: 'rpr' }, String(n)))))) : null,
    has('Requester') ? el('button', { type: 'button', class: 'rcard', onclick: () => go('neu') }, el('span', { class: 'ric' }, '➕'), el('span', { class: 'rtx' }, el('b', {}, t('neu')), el('small', {}, t('neuHint')))) : null,
    el('div', { class: 'stats sum' }, jar && [stat('total', list.length), stat('proc', list.filter(j => j.status !== 'Paid').length), stat('paidN', list.filter(j => j.status === 'Paid').length)], stat('paidUsd', usd(paid.reduce((s, l) => s + +l.usdCents, 0))),
      jar && [stat('pcrWait', pcr.filter(c => c.status === 'With finance').length), stat('pcrDone', pcr.filter(c => c.status === 'Approved').length)]),
    el('h2', {}, t('bals')), table(['name', 'balance', 'status'], bals.map(b => [b.name, el('bdi', { dir: 'ltr' }, usd(b.usdCents)), t(b.status)])),
    jar && [el('h2', {}, t('byDept')), by('dept'), el('h2', {}, t('byProj')), by('project')]);
}
const expand = l => l.flatMap(x => { const r = /^(\d+)-(\d+)$/.exec(x); return r && r[2] - r[1] < 2000 ? Array.from({ length: Math.max(0, r[2] - r[1] + 1) }, (_, i) => String(+r[1] + i)) : [x]; });
async function newView() {
  const lists = await call('lists.get'), projects = expand(lists.projects);
  const box = el('div', { class: 'card box grid' },
    select('dept', lists.depts), select('project', projects),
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
  return el('article', { class: 'card box' },
    el('div', { class: 'row between' }, el('b', { dir: 'ltr' }, j.code), el('span', { class: 'pill s' + (at < 2 ? at : 3) }, t(j.status)), el('b', { dir: 'ltr' }, (j.amountCents / 100).toLocaleString('en-US') + ' ' + j.currency)),
    el('div', {}, `${j.requester} | ${t(j.dept)} | ${j.project} | ${j.created.slice(0, 10)}`), el('div', {}, j.description),
    el('small', {}, `${t('needBy')}: ${j.needBy} | ${t(j.method)} ${[j.payName, j.payAccount, j.payNumber].filter(Boolean).join(' / ')}`),
    el('ol', { class: 'track' }, steps.map((s, i) => el('li', { class: i <= at ? 'd' : null, 'aria-current': i === at ? 'step' : null }, t(s)))),
    button('printJar', () => printJar(j)),
    j.files.length ? el('div', { class: 'row' }, t('files'), j.files.map(f => button(f.kind.split(':')[0], () => openFile(f)))) : null, act2);
}
// بطاقة قابلة للطي: تفتح تلقائيا إذا كان فيها إجراء مطلوب من المستخدم
function fold(card, open) {
  const [head, ...rest] = card.children;
  card.replaceChildren(el('details', { class: 'fold', open }, el('summary', {}, head), rest));
  return card;
}
function chipBar(opts, onPick) {
  const bar = el('div', { class: 'row anav', style: 'margin-bottom:12px' }, opts.map(([k, label], i) => el('button', { type: 'button', class: 'chip' + (i ? '' : ' on'), onclick: e => { [...bar.children].forEach(b => b.classList.toggle('on', b === e.currentTarget)); onPick(k); } }, label)));
  return bar;
}
async function listView() {
  const list = (await call('jar.list')).reverse(), out = el('div');
  const q = el('input', { placeholder: t('search'), 'aria-label': t('search') });
  const s = el('select', { 'aria-label': t('status') }, el('option', { value: '' }, t('all')), ['Awaiting signature', 'Awaiting payment', 'Paid'].map(x => el('option', { value: x }, t(x))));
  const draw = () => { const found = list.filter(j => (!s.value || j.status === s.value) && `${j.code} ${j.requester} ${j.project}`.toLowerCase().includes(q.value.toLowerCase()));
    out.replaceChildren(...(found.length ? found.map(j => fold(jarCard(j), (j.status === 'Awaiting signature' && j.owner === user.id) || (j.status === 'Awaiting payment' && has('Finance')))) : [el('div', { class: 'card box' }, t('empty'))])); };
  q.oninput = s.onchange = draw; draw();
  return el('div', {}, el('div', { class: 'row', style: 'margin-bottom:12px' }, q, s), out);
}
const fileInput = () => el('input', { type: 'file', accept: '.pdf,.jpg,.jpeg,.png' });
const done = async () => { await render(); say(t('done')); };
function sure(label, f, cls) { let armed = false; return button(label, async () => { if (!armed) { armed = true; setTimeout(() => armed = false, 4000); return say(t('again')); } armed = false; await f(); await done(); }, cls); }
const money = c => el('bdi', { dir: 'ltr' }, usd(c));
function pcrCard(c, jars) {
  const own = c.owner === user.id, draft = c.status === 'Draft', j = jars.find(x => x.id === c.jar) || {}, acts = el('div', { class: 'row' });
  if (draft && own) { const f = fileInput(); acts.append(el('label', {}, t('signedPcr'), f), button('sendFin', async () => { await call('pcr.send', { id: c.id, file: await fileOf(f) }); await done(); }, 'p')); }
  if (c.status === 'With finance' && has('Finance')) { const why = el('input');
    acts.append(sure('approve', () => call('pcr.approve', { id: c.id }), 'p'), el('label', {}, t('reason'), why), sure('ret', () => call('pcr.return', { id: c.id, reason: why.value }))); }
  return el('article', { class: 'card box' },
    el('div', { class: 'row between' }, el('b', { dir: 'ltr' }, `${c.code} ← ${j.code || ''}`), el('b', {}, t(c.status))), el('div', {}, j.requester || ''),
    el('div', { class: 'x' }, el('table', {}, el('tr', {}, ['project','description','vendor','invoice','budgetLine','payDate','amount'].map(k => el('th', {}, t(k))), el('th', {}, 'USD'), el('th', {}, t('files'))),
      c.lines.map(l => el('tr', {}, [l.project, l.description, l.vendor, l.invoice, l.budgetLine, l.payDate, `${l.amountCents / 100} ${l.currency}` + (l.currency === 'USD' ? '' : ` @ ${l.rate}`)].map(v => el('td', {}, v)), el('td', {}, money(l.usdCents)),
        el('td', {}, c.files.filter(f => f.line === l.id).map(f => button(f.kind + 'File', () => openFile(f))), draft && own && sure('del', () => call('pcr.delLine', { id: c.id, line: l.id }))))))),
    el('p', {}, t('sumLines'), ': ', money(c.lines.reduce((s, l) => s + l.usdCents, 0)), ' USD'),
    button('printPcr', () => printPcr(c, j)),
    c.files.filter(f => f.kind === 'signed').map(f => button('signedPcr', () => openFile(f))), acts);
}
async function pcrView() {
  const [jars, pcrs, bals] = await Promise.all([call('jar.list'), call('pcr.list'), call('balances.list')]);
  const open = jars.filter(j => j.owner === user.id && j.status === 'Paid' && !pcrs.some(c => c.jar === j.id && c.status === 'With finance'));
  let form = null;
  if (has('Requester') && open.length && bals.some(b => b.owner === user.id && b.usdCents > 0)) {
    const pick = el('select', {}, open.map(j => el('option', { value: j.id }, `${j.code} | ${j.project}`)));
    const files = { invoiceFile: fileInput(), paymentFile: fileInput(), rateFile: fileInput() };
    form = el('div', { class: 'card box grid' }, el('label', {}, t('advance'), pick), field('project'), field('description'), field('vendor'), field('invoice'), field('budgetLine'), field('payDate', { type: 'date' }),
      field('amount', { inputmode: 'decimal', dir: 'ltr' }), select('currency', ['USD','TL','SYP']), field('rate', { inputmode: 'decimal', dir: 'ltr' }), Object.entries(files).map(([k, i]) => el('label', {}, t(k), i)));
    form.append(el('div', { class: 'wide' }, button('addLine', async () => {
      const body = { ...values(form), jar: pick.value };
      for (const [k, i] of Object.entries(files)) if (k === 'invoiceFile' || i.files[0]) body[k] = await fileOf(i);
      await call('pcr.addLine', body); await done(); }, 'p')));
  }
  pcrs.reverse();
  const out = el('div'), q = el('input', { type: 'search', placeholder: t('search'), 'aria-label': t('search') });
  let st = '';
  const draw = () => { const found = pcrs.filter(c => { const j = jars.find(x => x.id === c.jar) || {}; return (!st || c.status === st) && `${c.code} ${j.code} ${j.requester} ${j.project}`.toLowerCase().includes(q.value.toLowerCase()); });
    out.replaceChildren(...(found.length ? found.map(c => fold(pcrCard(c, jars), (c.status === 'Draft' && c.owner === user.id) || (c.status === 'With finance' && has('Finance')))) : [el('div', { class: 'card box' }, t('empty'))])); };
  q.oninput = draw; draw();
  const bar = chipBar(['', 'Draft', 'With finance', 'Approved'].map(k => [k, `${k ? t(k) : t('all')} (${pcrs.filter(c => !k || c.status === k).length})`]), k => { st = k; draw(); });
  return el('div', {}, form, pcrs.length ? [bar, el('div', { class: 'row', style: 'margin-bottom:12px' }, q)] : null, out);
}
function returnCard(r, names) {
  return el('article', { class: 'card box row between' }, el('span', {}, names[r.owner] || '', ' ', money(+r.usdCents), ' USD'),
    r.file && button('transfer', () => openFile({ id: r.file })),
    has('Finance') ? el('div', { class: 'row' }, sure('confirmRet', () => call('return.decide', { id: r.id, confirm: true }), 'p'), sure('reject', () => call('return.decide', { id: r.id, confirm: false }))) : el('b', {}, t('With finance')));
}
async function balancesView() {
  const [bals, rets] = await Promise.all([call('balances.list'), has('Requester', 'Finance') ? call('return.list') : []]);
  const names = Object.fromEntries(bals.map(b => [b.owner, b.name])), pending = rets.filter(r => r.status === 'Pending');
  const mine = bals.find(b => b.owner === user.id);
  let form = null;
  if (has('Requester') && mine && mine.usdCents > 0 && !pending.some(r => r.owner === user.id)) {
    const amt = el('input', { inputmode: 'decimal', dir: 'ltr' }), f = fileInput();
    form = el('div', { class: 'card box row' }, el('label', {}, t('giveBack'), amt), el('label', {}, t('transfer'), f), button('sendRet', async () => { await call('return.send', { amount: amt.value, file: await fileOf(f) }); await done(); }, 'p'));
  }
  return el('div', {}, table(['name','balance','status'], bals.map(b => [b.name, money(b.usdCents), t(b.status)])), form, pending.map(r => returnCard(r, names)));
}
async function finView() {
  const [jars, pcrs, rets, bals] = await Promise.all(['jar.list','pcr.list','return.list','balances.list'].map(a => call(a)));
  const names = Object.fromEntries(bals.map(b => [b.owner, b.name]));
  const blocks = [];
  const block = (title, items) => { const b = el('section', {}, el('h2', {}, `${t(title)} (${items.length})`), items.length ? items : el('div', { class: 'card box' }, t('empty'))); blocks.push([title, b, items.length]); return b; };
  const page = el('div', {},
    block('Awaiting payment', jars.filter(j => j.status === 'Awaiting payment').map(jarCard)),
    block('pcrWait', pcrs.filter(c => c.status === 'With finance').map(c => pcrCard(c, jars))),
    block('returns', rets.filter(r => r.status === 'Pending').map(r => returnCard(r, names))),
    block('Owed to requester', bals.filter(b => b.usdCents < 0).map(b => el('article', { class: 'card box row between' }, el('span', {}, b.name, ' ', money(-b.usdCents), ' USD'), sure('settle', () => call('balance.settle', { owner: b.owner }), 'p')))));
  page.prepend(chipBar([['', t('all')], ...blocks.map(([k, , n]) => [k, `${t(k)} (${n})`])], k => blocks.forEach(([x, b]) => b.hidden = !!k && x !== k)));
  return page;
}
async function ledgerView() {
  const [led, bals] = await Promise.all([call('ledger.list'), call('balances.list')]);
  const names = Object.fromEntries(bals.map(b => [b.owner, b.name])), run = {};
  const rows = led.map(l => { run[l.owner] = (run[l.owner] || 0) + +l.usdCents;
    return [l.date, names[l.owner] || '', el('bdi', { dir: 'ltr' }, l.ref), el('bdi', { dir: 'ltr' }, `${l.amountCents / 100} ${l.cur}`), l.rate, money(+l.usdCents), money(run[l.owner])]; }).reverse();
  const list = table(['date','name','ref','amount','rate','USD','balance'], rows);
  if (!has('Finance') || !bals.length) return list;
  const who = el('select', {}, bals.map(b => el('option', { value: b.owner }, b.name)));
  const dir = el('select', {}, el('option', { value: 'add' }, t('adjAdd')), el('option', { value: 'sub' }, t('adjSub')));
  const amt = el('input', { inputmode: 'decimal', dir: 'ltr' }), why = el('input', { maxlength: 120 });
  const form = el('details', { class: 'card box' }, el('summary', {}, t('adjust')), el('div', { class: 'grid' }, el('label', {}, t('name'), who), el('label', {}, t('adjDir'), dir), el('label', {}, t('amount') + ' (USD)', amt), el('label', {}, t('adjWhy'), why),
    el('div', { class: 'wide' }, sure('adjSave', () => call('ledger.adjust', { owner: who.value, dir: dir.value, amount: amt.value, reason: why.value }), 'p'))));
  return el('div', {}, form, list);
}
let adm = 'users';
async function adminView() {
  const [all, lists] = await Promise.all([call('users.list'), call('lists.get')]);
  const users = all;
  const count = r => users.filter(u => u.active && u.roles.includes(r)).length;
  const tile = (k, v, c) => el('div', { class: 'stat tile ' + c }, el('b', {}, String(v)), t(k));
  const chips = el('div', { class: 'row anav' }, ['users', 'depts', 'projects', 'ann'].map(k => el('button', { type: 'button', class: 'chip' + (adm === k ? ' on' : ''), onclick: () => { adm = k; render(); } }, t(k))));
  let body;
  if (adm === 'users') body = await usersView(users.filter(u => !u.pending));
  else if (adm === 'ann') {
    const cur = await call('ann.get') || {}, text = el('textarea', { rows: 3, maxlength: 300, dir: 'auto' }), until = el('input', { type: 'date', value: cur.until || null });
    text.value = cur.text || '';
    body = el('div', { class: 'card box' }, el('label', {}, t('annText'), text), el('label', {}, t('annUntil'), until),
      el('div', { class: 'row' }, button('annSave', async () => { await call('ann.save', { text: text.value, until: until.value }); await render(); say(t('done')); }, 'p')));
  }
  else {
    const key = adm, area = el('textarea', { rows: 10, dir: 'auto' }); area.value = lists[key].join('\n');
    body = el('div', { class: 'card box' }, el('p', { class: 'mut' }, t(key === 'depts' ? 'hintDepts' : 'hintProj')), area,
      el('div', { class: 'row' }, button('saveList', async () => { await call('lists.save', { key, values: area.value.split('\n') }); await render(); say(t('done')); }, 'p')));
  }
  const pending = users.filter(u => u.pending), forgotten = users.filter(u => u.reset);
  const decide = (u, active) => async () => { await call('users.save', { id: u.id, name: u.name, email: u.email, password: '', roles: ['Requester'], active }); await render(); say(t('done')); };
  const waiting = (pending.length || forgotten.length) ? el('div', { class: 'card box' }, el('h2', {}, '⏳ ' + t('waiting')),
    pending.map(u => el('div', { class: 'row between' }, el('span', {}, '👤 ' + u.name + ' · ' + u.email), el('span', { class: 'row' }, button('accept', decide(u, true), 'p'), button('reject', decide(u, false))))),
    forgotten.map(u => el('p', {}, '🔑 ' + u.name + ' · ' + u.email + ' — ' + t('resetHint')))) : null;
  return el('div', { class: 'adm' }, waiting,
    el('div', { class: 'stats sum' }, tile('users', users.length, 't-staff'), tile('activeN', users.filter(u => u.active).length, 't-orders'), tile('finN', count('Finance'), 't-cost'), tile('reqN', count('Requester'), 't-today')),
    chips, body);
}
async function usersView(list) {
  let id = null;
  const boxes = ['Requester', 'Finance', 'Ledger', 'Export', 'Admin'].map(r => el('input', { type: 'checkbox', value: r }));
  const on = el('input', { type: 'checkbox', checked: true });
  const form = el('div', { class: 'card box grid' }, field('name'), field('email', { type: 'email', autocomplete: 'off' }), field('newpw', { type: 'password', autocomplete: 'new-password' }),
    el('div', { class: 'row wide' }, t('roles'), boxes.map(b => el('span', {}, b, ' ' + t(b.value))), el('span', {}, on, ' ' + t('active'))));
  form.append(el('div', { class: 'wide' }, button('save', async () => { const v = values(form);
    await call('users.save', { id, name: v.name, email: v.email, password: v.newpw, roles: boxes.filter(b => b.checked).map(b => b.value), active: on.checked }); await render(); say(t('done')); }, 'p')));
  const edit = u => button('edit', () => { id = u.id; form.querySelector('[name=name]').value = u.name; form.querySelector('[name=email]').value = u.email; boxes.forEach(b => b.checked = u.roles.includes(b.value)); on.checked = u.active; scrollTo(0, 0); });
  const results = el('div', {});
  const draw = q => results.replaceChildren(table(['name', 'email', 'roles', 'active', 'edit'], list.filter(u => (u.name + ' ' + u.email).toLowerCase().includes(q.toLowerCase())).map(u => [u.name, u.email, u.roles.map(t).join('، '), u.active ? '✓' : '✗', edit(u)])));
  draw('');
  return el('div', {}, form, el('input', { type: 'search', placeholder: t('findUser'), oninput: e => draw(e.target.value) }), results);
}
Object.assign(AR,{reports:'التقارير',settings:'الإعدادات',from:'من',to:'إلى',expJar:'تصدير الطلبات',expPcr:'تصدير التسويات',expLed:'تصدير الدفتر',expAud:'تصدير سجل التدقيق',printJar:'طباعة نموذج السلفة (PDF)',printPcr:'طباعة نموذج التسوية (PDF)',oldpw:'كلمة المرور الحالية',nextpw:'كلمة المرور الجديدة',changepw:'تغيير كلمة المرور',pwdone:'تم التغيير، ادخل بالكلمة الجديدة'});
Object.assign(EN,{reports:'Reports',settings:'Settings',from:'From',to:'To',expJar:'Export requests',expPcr:'Export reconciliations',expLed:'Export ledger',expAud:'Export audit trail',printJar:'Print advance form (PDF)',printPcr:'Print reconciliation form (PDF)',oldpw:'Current password',nextpw:'New password',changepw:'Change password',pwdone:'Changed, sign in with the new password'});
let sink = null;
function csv(name, rows) {
  if (sink) return sink.push({ name: name.replace('.csv', ''), rows: rows.map(r => r.map(v => v == null ? '' : v)) });
  const q = v => { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v) && isNaN(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
  const url = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(q).join(',')).join('\r\n')], { type: 'text/csv' }));
  el('a', { href: url, download: name }).click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function reportsView() {
  const d = await call('export'), from = el('input', { type: 'date' }), to = el('input', { type: 'date' }), out = el('div');
  const inRange = x => (!from.value || x >= from.value) && (!to.value || x <= to.value);
  const jars = () => d.jars.filter(j => inRange(j.date)), led = () => d.ledger.filter(l => inRange(l.date));
  const group = key => { const m = {}; jars().forEach(j => { const g = m[j[key]] || (m[j[key]] = [0, 0]); g[0]++; g[1] += led().filter(l => l.ref === j.code).reduce((s, l) => s + +l.usdCents, 0); });
    return [el('h2', {}, t(key === 'dept' ? 'byDept' : 'byProj')), table([key, 'count', 'paidUsd'], Object.entries(m).map(([k, g]) => [t(k), g[0], money(g[1])]))]; };
  const draw = () => out.replaceChildren(...group('dept'), ...group('project'));
  from.onchange = to.onchange = draw; draw();
  const pcrLines = () => d.pcrs.flatMap(c => c.lines.filter(l => inRange(l.payDate)).map(l => [c.code, (d.jars.find(j => j.id === c.jar) || {}).code, c.requester, c.status, l.project, l.description, l.vendor, l.invoice, l.budgetLine, l.payDate, l.amountCents / 100, l.currency, l.rate, l.usdCents / 100]));
  const sets = [], add = (label, f) => { sets.push(f); return button(label, f); };
  const excel = async () => { sink = []; try { sets.forEach(f => f()); const url = URL.createObjectURL(new Blob([xlsxBuild(sink)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); el('a', { href: url, download: 'ohda.xlsx' }).click(); setTimeout(() => URL.revokeObjectURL(url), 1000); } finally { sink = null; } };
  return el('div', {}, el('div', { class: 'card box row' }, el('label', {}, t('from'), from), el('label', {}, t('to'), to),
    add('expJar', () => csv('requests.csv', [['Code','Date','Requester','Department','Project','Amount','Currency','Status'], ...jars().map(j => [j.code, j.date, j.requester, j.dept, j.project, j.amountCents / 100, j.currency, j.status])])),
    add('expPcr', () => csv('reconciliations.csv', [['PCR','JAR','Requester','Status','Project','Description','Vendor','Invoice','Budget line','Payment date','Amount','Currency','Rate','USD'], ...pcrLines()])),
    add('expLed', () => csv('ledger.csv', [['Date','Requester','Reference','Amount','Currency','Rate','USD'], ...led().map(l => [l.date, l.requester, l.ref, l.amountCents / 100, l.cur, l.rate, l.usdCents / 100])])),
    d.audit && add('expAud', () => csv('audit.csv', [['Time (UTC)','User','Action','Reference','Before','After'], ...d.audit.map(a => [a.at, a.user, a.action, a.ref, a.before, a.after])])), button('expXlsx', excel, 'p')), out);
}
function settingsView() {
  const box = el('div', { class: 'card box login-box' }, field('oldpw', { type: 'password', autocomplete: 'current-password' }), field('nextpw', { type: 'password', autocomplete: 'new-password' }));
  box.append(button('changepw', async () => { const v = values(box); await call('password', { old: v.oldpw, password: v.nextpw }); signOut(); say(t('pwdone')); }, 'p'));
  return box;
}
// ---------- printable forms (browser "Save as PDF") ----------
document.head.append(el('style', {}, "#print{display:none}@media print{@page{size:A4 landscape;margin:10mm}body{background:#fff;color:#000}header,nav,main,#msg{display:none!important}#print{display:block;direction:ltr;font-size:11px}#print table{margin-top:10px}#print td,#print th{border:1px solid #222;color:#000;text-align:center;white-space:normal;padding:4px;height:20px}#print th{background:#e3e8f2;-webkit-print-color-adjust:exact;print-color-adjust:exact}.sg{display:flex;gap:10px;margin-top:16px;break-inside:avoid}.sg div{flex:1;height:80px;border:1.5px solid #222;border-radius:12px;text-align:center;padding:6px}}"));
function printForm(title, info, heads, body, extra, signs) {
  let box = $('print'); if (!box) document.body.append(box = el('div', { id: 'print' }));
  const tbl = (h, b) => el('table', {}, h && el('tr', {}, h.map(x => el('th', {}, x))), b.map(r => el('tr', {}, r.map(c => el('td', {}, String(c == null ? '' : c))))));
  box.replaceChildren(el('h2', { style: 'text-align:center' }, title),
    el('table', {}, info.map(r => el('tr', {}, r.map((c, i) => el(i % 2 ? 'td' : 'th', {}, String(c || '')))))), tbl(heads, body), ...extra.map(x => tbl(x.heads, x.rows)),
    el('div', { class: 'sg' }, signs.map(s => el('div', {}, s))));
  window.print();
}
const pad = (rows, n, cols) => [...rows, ...Array.from({ length: Math.max(0, n - rows.length) }, (_, i) => [rows.length + i + 1, ...Array(cols - 1).fill('')])];
function printJar(j) {
  const prev = j.prevCents, amount = j.amountCents / 100;
  printForm('طلب سلفة عمل | Job Advance Request',
    [['رقم الطلب Request No', j.code, 'التاريخ Date', j.date || j.created.slice(0, 10)], ['مقدم الطلب Requester', `${j.requester} (${j.email})`, 'المستلم Recipient', j.recipient], ['القسم Department', j.dept, 'الموقع Location', j.location], ['تاريخ الاستلام المطلوب Date required', j.needBy, 'الهاتف Phone', j.phone]],
    ['No', 'المشروع Project', 'المبلغ Amount', 'العملة Currency', 'BL', 'الوصف Description'], pad([[1, j.project, amount, j.currency, j.budgetLine, j.description]], 6, 6),
    [{ rows: [['الرصيد الحالي Current balance (USD)', prev == null ? '' : usd(prev)], ['صافي المبلغ المطلوب Total requested', `${j.currency === 'USD' && prev != null ? (j.amountCents - prev) / 100 : amount} ${j.currency}`], ['معلومات الدفع Payment information', [j.method, j.payName, j.payAccount, j.payNumber].filter(Boolean).join(' | ')], ['ملاحظات Notes', j.notes]] }],
    ['Requester | مقدم الطلب', 'Approval By Budget Holder', 'Reviewed By Finance', 'Approval By Finance']);
}
async function printPcr(c, j) {
  const led = (await call('ledger.list')).filter(l => l.owner === c.owner), at = led.findIndex(l => l.ref === c.code);
  const debit = (at < 0 ? led : led.slice(0, at)).reduce((s, l) => s + +l.usdCents, 0), total = c.lines.reduce((s, l) => s + l.usdCents, 0);
  printForm('تسوية سلفة عمل | Job Advance Reconciliation',
    [['رقم الطلب Request No', c.code, 'السلفة Advance', j.code], ['مقدم الطلب Requester', j.requester, 'القسم Department', j.dept]],
    ['No', 'Project', 'Amount', 'Cur.', 'Rate', 'USD', 'Invoice No.', 'Payment date', 'BL', 'Vendor', 'Description'],
    pad(c.lines.map((l, i) => [i + 1, l.project, l.amountCents / 100, l.currency, l.rate, usd(l.usdCents), l.invoice, l.payDate, l.budgetLine, l.vendor, l.description]), 10, 11),
    [{ heads: ['البند Item', 'USD'], rows: [['الرصيد المدين الحالي Current debit balance', usd(debit)], ['المصاريف المقدمة Expenses submitted', usd(total)], ['الرصيد بعد الاعتماد Balance after approval', usd(debit - total)]] }],
    ['Requester | مقدم الطلب', 'Reviewed By Finance Senior Officer', 'Authorized By Programs Manager', 'Authorized By Finance Manager']);
}
let seq = 0;
Object.assign(AR, { users: 'المستخدمون', depts: 'الأقسام', projects: 'المشاريع', activeN: 'الحسابات الفعالة', finN: 'موظفو المالية', reqN: 'مقدمو الطلبات', findUser: 'بحث بالاسم أو البريد', saveList: 'حفظ القائمة', hintDepts: 'قسم واحد في كل سطر.', hintProj: 'مشروع في كل سطر، ويمكن كتابة مدى مثل 100-1000.', BAD_LIST: 'القائمة فارغة أو طويلة جداً', UNKNOWN_ACTION: 'حدّث Code.gs وانشر نسخة جديدة', BAD_DEPARTMENT: 'القسم غير موجود', BAD_PROJECT: 'المشروع غير موجود' });
Object.assign(EN, { depts: 'Departments', projects: 'Projects', activeN: 'Active accounts', finN: 'Finance staff', reqN: 'Requesters', findUser: 'Search name or email', saveList: 'Save list', hintDepts: 'One department per line.', hintProj: 'One project per line; ranges like 100-1000 work.', BAD_LIST: 'The list is empty or too long', UNKNOWN_ACTION: 'Update Code.gs and deploy a new version', BAD_DEPARTMENT: 'Unknown department', BAD_PROJECT: 'Unknown project' });
Object.assign(AR, { adjust: '🛠️ قيد تصحيحي', adjDir: 'أثر القيد', adjAdd: 'زيادة ما على الموظف', adjSub: 'إنقاص ما على الموظف', adjWhy: 'سبب التصحيح', adjSave: 'تسجيل القيد', REASON_REQUIRED: 'اكتب سبب التصحيح' });
Object.assign(EN, { adjust: '🛠️ Correction entry', adjDir: 'Effect', adjAdd: 'Staff owes more', adjSub: 'Staff owes less', adjWhy: 'Reason', adjSave: 'Record entry', REASON_REQUIRED: 'Enter the reason' });
Object.assign(AR, { signup: 'طلب حساب جديد', forgot: 'نسيت كلمة المرور', sendReq: 'إرسال الطلب', backLogin: 'العودة للدخول', signupSent: 'وصل طلبك، ويمكنك الدخول بعد موافقة المدير', forgotSent: 'إن كان البريد مسجلاً فسيصل الطلب للمدير', accept: 'قبول كمقدم طلب', resetHint: 'اضغط تعديل وعيّن كلمة مرور مؤقتة ثم أبلغه بها', TRY_LATER: 'طلبات كثيرة، حاول لاحقاً' });
Object.assign(EN, { signup: 'Request an account', forgot: 'Forgot password', sendReq: 'Send request', backLogin: 'Back to sign in', signupSent: 'Request received; sign in once the admin approves', forgotSent: 'If the email is registered, the admin will see your request', accept: 'Approve as requester', resetHint: 'press Edit, set a temporary password and tell them', TRY_LATER: 'Too many requests, try later' });
Object.assign(AR, { ann: 'إعلان', annText: 'نص الإعلان (اتركه فارغاً لحذفه)', annUntil: 'ينتهي في (اختياري)', annSave: 'حفظ الإعلان', expXlsx: 'تصدير Excel (كل الجداول)' });
Object.assign(EN, { ann: 'Announcement', annText: 'Announcement text (blank removes it)', annUntil: 'Ends on (optional)', annSave: 'Save announcement', expXlsx: 'Export Excel (all sheets)' });
AR.OFFLINE = 'لا يوجد اتصال بالخادم. إن كنت تحفظ شيئا فتأكد من القائمة قبل إعادة المحاولة'; EN.OFFLINE = 'Cannot reach the server. If you were saving, check the list before retrying';
const ICONS = { dash: '🏠', neu: '➕', list: '📄', pcr: '🧾', balances: '⚖️', fin: '💰', ledger: '📒', reports: '📊', users: '👥', settings: '⚙️' };
const side = m => { document.body.classList.toggle('side-open', m === 'open'); document.body.classList.toggle('side-mini', m === 'mini'); };
const go = k => { tab = k; render(); window.scrollTo(0, 0); };
Object.assign(AR, { hello: 'مرحباً', waiting: 'بانتظارك', neuHint: 'املأ النموذج واحصل على رمز السلفة', tag: 'السلف والتسويات.. بكل وضوح' });
Object.assign(EN, { hello: 'Hello', waiting: 'Waiting for you', neuHint: 'Fill the form and get your JAR code', tag: 'Advances and settlements, made clear' });
$('menu').onclick = () => side('open'); $('sx').onclick = $('shade').onclick = () => side(''); $('smini').onclick = () => side('mini'); $('swide').onclick = () => side('open');
async function render() {
  const n = ++seq;
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('brand').textContent = t('brand'); $('lang').textContent = lang === 'ar' ? 'English' : 'العربية'; $('out').textContent = t('out');
  $('out').hidden = !user; $('who').textContent = user ? user.name : ''; $('tag').textContent = t('tag'); document.body.classList.toggle('login', !user); side('');
  if (!user) { $('tabs').replaceChildren(); return $('app').replaceChildren(loginView()); }
  const tabs = ['dash', has('Requester') && 'neu', has('Requester', 'Finance') && 'list', has('Requester', 'Finance') && 'pcr', has('Requester', 'Finance', 'Ledger') && 'balances', has('Finance') && 'fin', has('Requester', 'Finance', 'Ledger') && 'ledger', has('Finance', 'Export') && 'reports', has('Admin') && 'users', 'settings'].filter(Boolean);
  if (!tabs.includes(tab)) tab = 'dash';
  $('tabs').replaceChildren(...tabs.map(k => el('button', { type: 'button', class: k === tab ? 'tab on' : 'tab', title: t(k), onclick: () => go(k) }, el('span', { class: 'ic', 'aria-hidden': 'true' }, ICONS[k]), el('span', {}, t(k)))));
  $('app').replaceChildren(el('p', {}, t('wait')));
  try { const view = await ({ dash: dashView, neu: newView, list: listView, pcr: pcrView, balances: balancesView, fin: finView, ledger: ledgerView, users: adminView, reports: reportsView, settings: settingsView })[tab]();
    const ann = tab === 'dash' ? await call('ann.get').catch(() => null) : null;
    if (n === seq) $('app').replaceChildren(...[ann && el('div', { class: 'banner note card' }, el('b', {}, '📢 ' + t('ann')), el('div', { dir: 'auto' }, ann.text)), view].filter(Boolean)); }
  catch (e) { if (n === seq && user) { $('app').replaceChildren(); say(t(e.message), true); } }
}
$('lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('ohda_lang', lang); } catch (e) {} render(); };
$('out').onclick = signOut;
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
render();
// انقطاع الاتصال لا يخرج المستخدم من جلسته
const resume = () => token && !user && call('me').then(d => { user = d.user; render(); }).catch(e => e.message === 'OFFLINE' ? say(t(e.message), true) : signOut());
resume(); addEventListener('online', resume);

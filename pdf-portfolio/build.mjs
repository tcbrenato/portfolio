// Génère le portfolio PDF (version complète + version courte) à partir de content/<lang>.json
// Usage : node build.mjs [fr|en]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import QRCode from 'qrcode';
import { PDFDocument } from 'pdf-lib';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const lang = process.argv[2] || 'fr';
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', `${lang}.json`), 'utf8'));
const OUT = path.join(ROOT, 'build');
fs.mkdirSync(OUT, { recursive: true });

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const L = C.labels, I = C.identity;

// ---------- Icônes ----------
const ico = {
  mail: '<path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
  in: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
};
const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ico[k]}</svg>`;
const ci = (k, label, display, href) =>
  `<div class="ci">${svg(k)}<div><small>${esc(label)}</small>${href ? `<a href="${esc(href)}">${esc(display)}</a>` : esc(display)}</div></div>`;

const contactsBlock = () => [
  ci('mail', 'E-mail', I.email, `mailto:${I.email}`),
  ...I.phones.map((p) => ci('phone', p.label, p.display, p.href)),
  ci('globe', 'Sites', I.sites.map((s) => s.display).join(' · '), I.sites[0].href),
  ci('code', 'GitHub', I.github.display, I.github.href),
  ci('in', 'LinkedIn', I.linkedin.display, I.linkedin.href),
].join('');

const foot = (n) => `<div class="foot"><span><b>${esc(I.name)}</b> · ${esc(L.portfolio)}</span><span>${esc(I.title)} · ${n}</span></div>`;
const head = (kicker, title, intro) =>
  `<div class="sec-head"><div class="kicker">${esc(kicker)}</div><h2 class="h">${esc(title)}</h2>${intro ? `<p class="intro">${esc(intro)}</p>` : ''}<div class="rule"></div></div>`;
const chips = (arr, cls = '') => arr.map((t) => `<span class="chip ${cls}">${esc(t)}</span>`).join('');

// ---------- Maquettes ----------
const browser = (src, url, h) =>
  `<div class="browser"><div class="bar"><i></i><i></i><i></i><span>${esc(url)}</span></div>` +
  (h ? `<div class="shot" style="height:${h}mm"><img src="${src}" alt=""></div>` : `<img src="${src}" alt="">`) + `</div>`;
const phone = (src, w, h) => `<div class="phone" style="width:${w}mm"><div class="scr" style="height:${h}mm"><img src="${src}" alt=""></div></div>`;

// Schémas d'interface illustratifs (aucune donnée réelle)
function schema(p) {
  const bg = `background:linear-gradient(135deg, ${p.accent}, ${p.accent2})`;
  const side = (n, on = 1) => `<div class="side" style="${bg}"><div class="lg"></div>${Array.from({ length: n }, (_, i) => `<b class="${i === on ? 'on' : ''}"></b>`).join('')}</div>`;
  let body = '';
  const k = p.visual.kind;
  if (k === 'caisse') {
    body = `<div class="row">${['Secrétariat', 'Comptabilité', 'Direction'].map((r, i) => `<span class="pill" style="background:${i === 2 ? '#1B2A41' : p.accent};opacity:${i === 0 ? 1 : .75}">${r}</span>`).join('')}</div>
      <div class="row"><div class="card"><div class="t">Entrées</div><div class="bar" style="width:70%;background:#319163"></div></div><div class="card"><div class="t">Sorties</div><div class="bar" style="width:45%;background:${p.accent}"></div></div><div class="card"><div class="t">Solde</div><div class="bar" style="width:58%;background:#24587B"></div></div></div>
      <div class="lines"><div></div><div></div><div></div><div style="width:70%"></div></div>
      <div class="row" style="justify-content:flex-end"><span class="pill" style="background:#1B2A41">Lecture seule · Direction</span></div>`;
  } else if (k === 'vote') {
    body = `<div class="row"><div class="card"><div class="t">Votes</div><div class="bar" style="width:80%;background:${p.accent}"></div></div><div class="card"><div class="t">Audit</div><div class="bar" style="width:62%;background:#319163"></div></div></div>
      ${[78, 64, 52, 40].map((w, i) => `<div class="row" style="align-items:center"><span style="width:12mm;font-weight:700;color:#5A6C7A">Candidate ${i + 1}</span><div style="flex:1;height:2.2mm;border-radius:99px;background:#F2F5F8"><div style="width:${w}%;height:100%;border-radius:99px;background:${p.accent}"></div></div></div>`).join('')}
      <div class="row" style="justify-content:flex-end"><span class="pill" style="background:#C0392B">Alerte fraude</span><span class="pill" style="background:${p.accent2}">Admin multi-rôles</span></div>`;
  } else if (k === 'proforma') {
    body = `<div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:8pt;color:${p.accent}">PROFORMA</b><span class="pill" style="background:${p.accent}">Exporter en PDF</span></div>
      <div class="row"><div class="card"><div class="t">Client</div><div class="bar" style="width:70%"></div></div><div class="card"><div class="t">Date</div><div class="bar" style="width:50%"></div></div></div>
      <div style="height:3mm;border-radius:.8mm;background:${p.accent}"></div>
      <div class="lines"><div></div><div></div><div></div></div>
      <div class="row" style="justify-content:flex-end"><div class="card" style="flex:0 0 26mm"><div class="t">Total</div><div class="bar" style="width:80%;background:#319163"></div></div></div>`;
  } else if (k === 'agenda') {
    body = `<div class="bubble" style="background:#EEF0FF;color:${p.accent};align-self:flex-end">« Réunion équipe jeudi à 10 h »</div>
      <div class="bubble" style="background:${p.accent};color:#fff">Ajouté : jeudi, 10:00 – 11:00</div>
      <div class="row">${['L', 'M', 'M', 'J', 'V'].map((d, i) => `<div class="card" style="min-height:11mm;padding:1.2mm;text-align:center"><div class="t">${d}</div>${i === 3 ? `<div style="height:4mm;border-radius:.8mm;background:${p.accent};margin-top:1mm"></div>` : i === 1 ? `<div style="height:3mm;border-radius:.8mm;background:#B9BCF5;margin-top:2mm"></div>` : ''}</div>`).join('')}</div>`;
  }
  return `<div class="schema" style="${bg}"><div class="ui">${side(5)}<div class="body">${body}</div></div><div class="note">${esc(L.illustration)}</div></div>`;
}

function visual(p, mini = false) {
  const v = p.visual;
  if (v.type === 'schema') return schema(p);
  if (mini) return `<img src="${v.src}" alt="">`;
  if (v.type === 'browser') return browser(v.src, v.url, 46);
  if (v.type === 'duo') return `<div class="duo">${browser(v.src, v.url, 40)}${phone(v.mobile, 22, 40)}</div>`;
  return '';
}
const linkHtml = (p) => p.link
  ? `<div class="lk">${esc(L.link)} : <a href="${esc(p.link.href)}">${esc(p.link.display)}</a></div>`
  : `<div class="lk none">${esc(L.noLink)}</div>`;

// ---------- Pages ----------
const P = {};
P.cover = () => `<section class="page ed">
  <header class="ed-mast"><span class="ed-brand">${esc(I.brand)}</span><span>${esc(L.portfolio)}</span><span>Édition 2026</span></header>
  <h1 class="ed-name">${esc(I.name)}</h1>
  <div class="ed-deck"><span>${esc(I.title)}</span><span>${esc(I.subtitle)}</span></div>
  <div class="ed-body">
    <div class="ed-col">
      <div class="ed-lbl">N° 01 — Profil</div>
      <p class="ed-lead">${esc(C.cover.pitch)}</p>
      <dl class="ed-facts">
        <dt>Basé à</dt><dd>${esc(I.city)}</dd>
        <dt>Expérience</dt><dd>${esc(C.profile.figures[0].value)} ${esc(C.profile.figures[0].label)}</dd>
        <dt>Projet phare</dt><dd>${esc(C.copaf.title)} — ${esc(C.copaf.subtitle.split('—')[0].trim())}</dd>
        <dt>Marque</dt><dd>${esc(I.brand)} · <a href="${esc(I.sites[1].href)}">${esc(I.sites[1].display)}</a></dd>
      </dl>
    </div>
    <figure class="ed-photo"><img src="assets/photos/portrait-podium-nb.jpg" alt="${esc(I.name)}"><figcaption>${esc(I.officialName)}</figcaption></figure>
  </div>
  <footer class="ed-foot"><a href="mailto:${esc(I.email)}">${esc(I.email)}</a><a href="${esc(I.phones[0].href)}">${esc(I.phones[0].display)}</a><a href="${esc(I.sites[0].href)}">${esc(I.sites[0].display)}</a><a href="${esc(I.linkedin.href)}">LinkedIn</a></footer>
</section>`;

P.profile = (n) => { const pr = C.profile; return `<section class="page">
  ${head(pr.heading, I.officialName)}
  <div class="profile-top">
    <div class="ph"><img src="assets/photos/portrait-laptop.jpg" alt=""></div>
    <div><div class="lead">${esc(pr.lead)}</div>${pr.text.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
  </div>
  <div class="label-h">${esc(pr.figuresHeading)}</div>
  <div class="figs" style="margin-top:0">${pr.figures.map((f) => `<div class="fig"><div class="v">${esc(f.value)}</div><div class="l">${esc(f.label)}</div></div>`).join('')}</div>
  <div class="label-h">${esc(pr.domainsHeading)}</div>
  <div class="domains">${pr.domains.map((d, i) => `<div class="dom"><div class="n">0${i + 1}</div><div><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></div></div>`).join('')}</div>
  ${foot(n)}</section>`; };

P.experience = (n) => { const ex = C.experience; return `<section class="page">
  ${head(ex.heading, 'Expériences', ex.intro)}
  <div class="tl">${ex.items.map((it) => `<div class="tli ${it.current ? 'cur' : ''}">
    <div class="when">${esc(it.roles[0].period)}${it.current ? `<br><span class="now">En poste</span>` : ''}</div><div><div class="dot"></div></div>
    <div><h3>${esc(it.org)}</h3>${it.orgNote ? `<div class="on">${esc(it.orgNote)}</div>` : '<div style="height:1.6mm"></div>'}
      ${it.roles.map((r) => `<div class="role"><span>${esc(r.title)}</span>${it.roles.length > 1 ? `<span class="p">· ${esc(r.period)}</span>` : ''}</div>`).join('')}
      ${it.bullets.length ? `<ul>${it.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
    </div></div>`).join('')}</div>
  ${foot(n)}</section>`; };

P.copafA = (n) => { const c = C.copaf; return `<section class="page">
  <div class="copaf-band"><div class="kicker">${esc(c.kicker)}</div><h2>${esc(c.title)}</h2><div class="sub">${esc(c.subtitle)}</div><p class="ctx">${esc(c.context)}</p><span class="tag">1 / 2</span></div>
  <div class="rolebox">
    <div class="r"><small>${esc(c.roleTitle)}</small><p>${esc(c.role)}</p></div>
    <div class="pl"><h3>${esc(c.platformTitle)}</h3><div class="chips">${chips(c.platformStack, 'c')}</div>
      <div style="margin-top:2mm"><a class="golink" href="${esc(c.link.href)}">${esc(c.link.display)}</a></div></div>
  </div>
  <div style="margin-top:7mm">${browser('assets/captures/copaf-home.jpg', c.link.display, 0)}<div class="cap">${esc(c.captions.home)} — ${esc(L.capture)}.</div></div>
  <div class="label-h" style="margin-top:9mm">${esc(c.toolsTitle)}</div>
  <div class="tools">${c.tools.map((t) => `<div class="tool"><h4>${esc(t.title)}</h4><p>${esc(t.text)}</p></div>`).join('')}</div>
  ${foot(n)}</section>`; };

P.copafB = (n) => { const c = C.copaf; return `<section class="page">
  ${head(c.title + ' · 2 / 2', c.platformTitle)}
  <div class="feat" style="margin-top:5mm">${c.features.map((f) => `<div class="f"><h4>${esc(f.title)}</h4><p>${esc(f.text)}</p></div>`).join('')}</div>
  <div style="display:grid;grid-template-columns:1fr 50mm;gap:7mm;margin-top:9mm;align-items:end">
    <div>${browser('assets/captures/copaf-diagnostic.jpg', c.link.display + '/diagnostic', 104)}<div class="cap">${esc(c.captions.diagnostic)}</div></div>
    <div>${phone('assets/captures/copaf-diagnostic-mobile.jpg', 52, 106)}<div class="cap">${esc(c.captions.mobile)}</div></div>
  </div>
  <div class="speaker" style="margin-top:9mm"><img src="assets/photos/portrait-speaker.jpg" alt=""><div><small>${esc(c.speakerTitle)}</small><p>${esc(c.speaker)}</p></div></div>
  ${foot(n)}</section>`; };

const projCard = (p) => `<article class="proj">
  <div class="vis">${visual(p)}</div>
  <div><div class="badge"><i style="background:${p.accent}"></i>${esc(p.tag)}</div><h3>${esc(p.name)}</h3>
    <dl><dt>${esc(L.problem)}</dt><dd>${esc(p.problem)}</dd><dt>${esc(L.solution)}</dt><dd>${esc(p.solution)}</dd><dt>${esc(L.role)}</dt><dd>${esc(p.role)}</dd><dt>${esc(L.stack)}</dt><dd class="stk">${p.stack.map(esc).join(' · ')}</dd></dl>
    ${linkHtml(p)}</div></article>`;
P.projects = (n, part) => { const pr = C.projects; const items = pr.items.slice(part * 3, part * 3 + 3); return `<section class="page">
  ${part === 0 ? head(pr.heading, 'Solutions livrées', pr.intro) : head(pr.heading + ' · suite', 'Solutions livrées')}
  ${items.map(projCard).join('')}
  ${foot(n)}</section>`; };

P.learn = (n) => `<section class="page">
  ${head('Savoir & savoir-faire', 'Enseignement, formation, compétences')}
  <div class="two">
    <div><h3>${esc(C.teaching.heading)}</h3>${C.teaching.items.map((t) => `<div class="list-item"><h4>${esc(t.title)}</h4><p>${esc(t.text)}</p></div>`).join('')}</div>
    <div><h3>${esc(C.education.heading)}</h3>${C.education.items.map((t) => `<div class="list-item"><h4>${esc(t.title)}</h4><p>${esc(t.org)}</p><div class="per">${esc(t.period)}</div></div>`).join('')}</div>
  </div>
  <div class="label-h" style="margin-top:9mm">${esc(C.skills.heading)}</div>
  <div class="skills">${C.skills.groups.map((g) => `<div class="sk"><h4>${esc(g.title)}</h4><p>${g.items.map(esc).join(' · ')}</p></div>`).join('')}</div>
  ${foot(n)}</section>`;

P.othersGithub = (n) => { const o = C.others, g = C.github; return `<section class="page">
  ${head('Réalisations & code', o.heading)}
  <div class="grid3">${o.items.map((it) => `<div class="oi"><h4>${esc(it.name)}</h4><p>${esc(it.text)}</p>${it.link ? `<a href="${esc(it.link.href)}">${esc(it.link.display)}</a>` : `<span class="nl">—</span>`}</div>`).join('')}</div>
  <div style="margin-top:8mm" class="kicker">Annexe</div>
  <h2 class="h" style="font-size:17pt">${esc(g.heading)}</h2>
  <p class="fn" style="margin-top:1mm">${esc(g.intro)}</p>
  <div class="ghstats" style="margin-top:3.5mm">${g.stats.map((s) => `<div class="ghs"><div class="v">${esc(s.value)}</div><div class="l">${esc(s.label)}</div></div>`).join('')}</div>
  <div style="display:grid;grid-template-columns:62mm 1fr;gap:8mm;margin-top:5mm">
    <div><div class="label-h" style="margin:0 0 2.5mm">${esc(g.langHeading)}</div>
      <div class="langs">${g.languages.map((l) => `<span>${esc(l.name)}</span><div class="tr"><i style="width:${l.share}%"></i></div><span class="pc">${String(l.share).replace('.', ',')} %</span>`).join('')}</div>
      <p class="fn">${esc(g.langNote)}</p></div>
    <div><div class="label-h" style="margin:0 0 2.5mm">${esc(g.reposHeading)}</div>
      <div class="cats">${g.categories.map((c) => `<div class="cat"><h5>${esc(c.title)}</h5>${c.repos.map((r) => `<a href="https://github.com/tcbrenato/${esc(r.name)}"><b>${esc(r.name)}</b> <span>— ${esc(r.text)}</span></a>`).join('')}</div>`).join('')}</div>
      <p class="fn">${esc(g.footnote)}</p></div>
  </div>
  ${foot(n)}</section>`; };

let QR = {};
P.contact = (n) => { const c = C.contact; return `<section class="page dark contact">
  <div><div class="brand" style="display:flex;align-items:center;gap:2.5mm;font-weight:800"><span class="mk"></span>${esc(I.brand)}</div>
    <h2 style="margin-top:22mm">${esc(c.heading)}</h2><p class="txt">${esc(c.text)}</p></div>
  <div class="qrs">${c.qr.map((q) => `<a class="qr" href="${esc(q.href)}">${QR[q.href]}<small>${esc(q.label)}</small><span>${esc(q.display)}</span></a>`).join('')}</div>
  <div><div class="me" style="margin-bottom:7mm"><img src="assets/photos/portrait-speaker-nb.jpg" alt=""><div><b>${esc(I.name)}</b><span>${esc(I.title)}</span></div></div>
    <div class="cgrid">${contactsBlock()}${ci('pin', 'Basé à', I.city)}</div></div>
  ${foot(n)}</section>`; };

// ---------- Version courte ----------
const S = {};
S.one = (n) => { const pr = C.profile; return `<section class="page">
  <div class="s-head"><div>
    <div class="kicker">${esc(C.cover.kicker)}</div>
    <h1 class="name" style="margin-top:2mm">${esc(I.name)}</h1><div class="title">${esc(I.title)}</div><div class="subtitle">${esc(I.subtitle)}</div>
    <div class="cts">${contactsBlock()}</div></div>
    <div class="ph"><img src="assets/photos/portrait-podium.jpg" alt=""></div></div>
  <div style="margin-top:7mm"><div class="kicker">${esc(pr.heading)}</div><div class="lead" style="margin:1.5mm 0 2mm">${esc(pr.lead)}</div>
    ${pr.text.map((t) => `<p style="font-size:9.6pt;color:#2C4255;margin-bottom:2mm">${esc(t)}</p>`).join('')}</div>
  <div class="figs" style="margin-top:4mm">${pr.figures.map((f) => `<div class="fig"><div class="v">${esc(f.value)}</div><div class="l">${esc(f.label)}</div></div>`).join('')}</div>
  <div class="label-h" style="margin-top:7mm">${esc(pr.domainsHeading)}</div>
  <div class="domains">${pr.domains.map((d, i) => `<div class="dom" style="padding:4mm"><div class="n">0${i + 1}</div><div><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></div></div>`).join('')}</div>
  ${foot(n)}</section>`; };

S.copaf = (n) => { const c = C.copaf; return `<section class="page">
  <div class="copaf-band"><div class="kicker">${esc(c.kicker)}</div><h2>${esc(c.title)}</h2><div class="sub">${esc(c.subtitle)}</div><p class="ctx">${esc(c.context)} ${esc(c.speakerTitle)} : ${esc(c.speaker.charAt(0).toLowerCase() + c.speaker.slice(1))}</p></div>
  <div class="rolebox"><div class="r"><small>${esc(c.roleTitle)}</small><p>${esc(c.role)}</p></div>
    <div class="pl"><h3>${esc(c.platformTitle)}</h3><div class="chips">${chips(c.platformStack, 'c')}</div><div style="margin-top:2mm"><a class="golink" href="${esc(c.link.href)}">${esc(c.link.display)}</a></div></div></div>
  <div style="display:grid;grid-template-columns:1fr 30mm;gap:6mm;margin-top:6mm;align-items:end">
    <div>${browser('assets/captures/copaf-home.jpg', c.link.display, 62)}</div><div>${phone('assets/captures/copaf-diagnostic-mobile.jpg', 30, 60)}</div></div>
  <div class="cap">${esc(L.capture)}.</div>
  <div class="feat" style="margin-top:4mm">${[...c.features, ...c.tools].map((f) => `<div class="f"><h4>${esc(f.title)}</h4><p>${esc(f.text)}</p></div>`).join('')}</div>
  ${foot(n)}</section>`; };

S.projects = (n) => `<section class="page">
  ${head(C.projects.heading, 'Solutions livrées', C.projects.intro)}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:4.5mm">${C.projects.items.map((p) => `<div class="mini"><div class="mv">${visual(p, true)}</div>
    <div class="mb"><h4>${esc(p.name)}</h4><p>${esc(p.solution)}</p><div class="stk" style="margin-top:1.4mm">${p.stack.map(esc).join(' · ')}</div>${p.link ? `<a href="${esc(p.link.href)}">${esc(p.link.display)}</a>` : `<span style="font-size:7.2pt;color:#9AA9B5;font-style:italic">${esc(L.noLink)}</span>`}</div></div>`).join('')}</div>
  <div class="label-h" style="margin-top:6mm">${esc(C.others.heading)}</div>
  <p style="font-size:8.4pt;color:#2C4255;line-height:1.6">${C.others.items.map((o) => `<b>${esc(o.name)}</b> <span style="color:#5A6C7A">(${esc(o.text)})</span>`).join(' · ')}</p>
  ${foot(n)}</section>`;

S.last = (n) => `<section class="page">
  <div class="two" style="gap:8mm">
    <div>${head(C.experience.heading, 'Expériences')}
      ${C.experience.items.map((it) => `<div class="list-item" style="padding:2.4mm 0"><h4>${esc(it.org)}</h4>${it.roles.map((r) => `<p style="margin-top:.4mm"><span style="color:#13283A;font-weight:600">${esc(r.title.split(' — ')[0])}</span> · ${esc(r.period)}</p>`).join('')}</div>`).join('')}
      <div class="label-h" style="margin-top:6mm">${esc(C.education.heading)}</div>
      ${C.education.items.map((t) => `<div class="list-item" style="padding:2.2mm 0"><h4>${esc(t.title)}</h4><p>${esc(t.org)} · ${esc(t.period)}</p></div>`).join('')}
      <div class="label-h" style="margin-top:6mm">${esc(C.teaching.heading)}</div>
      ${C.teaching.items.slice(0, 1).map((t) => `<div class="list-item" style="padding:2.2mm 0"><h4>${esc(t.title)}</h4><p>${esc(t.text)}</p></div>`).join('')}
    </div>
    <div>${head(C.skills.heading, 'Boîte à outils')}
      <div style="display:flex;flex-direction:column;gap:4.2mm">${C.skills.groups.map((g) => `<div class="sk"><h4>${esc(g.title)}</h4><p>${g.items.map(esc).join(' · ')}</p></div>`).join('')}</div>
    </div>
  </div>
  <div style="margin-top:auto;margin-bottom:4mm;background:var(--night);color:#fff;border-radius:3mm;padding:6mm;display:grid;grid-template-columns:1fr auto;gap:6mm;align-items:center">
    <div><div class="kicker">${esc(C.contact.heading)}</div><p style="font-size:9pt;color:#C5D4DF;margin-top:1.5mm">${esc(C.contact.text)}</p>
      <p style="font-size:8.8pt;margin-top:2.5mm"><a href="mailto:${esc(I.email)}">${esc(I.email)}</a></p><p style="font-size:8.8pt;margin-top:.6mm"><a href="${esc(I.phones[0].href)}">${esc(I.phones[0].display)}</a> · ${esc(I.phones[1].display)}</p></div>
    <div style="display:flex;gap:3mm">${C.contact.qr.map((q) => `<a href="${esc(q.href)}" style="background:#fff;border-radius:2mm;padding:2mm;text-align:center;width:24mm">${QR[q.href].replace('<svg', '<svg style="width:20mm;height:20mm;display:block;margin:0 auto"')}<span style="font-size:6.4pt;color:#319163;font-weight:700;letter-spacing:.08em;text-transform:uppercase">${esc(q.label)}</span></a>`).join('')}</div>
  </div>
  ${foot(n)}</section>`;

// ---------- Assemblage ----------
const doc = (pages) => `<!DOCTYPE html><html lang="${C.lang}"><head><meta charset="utf-8"><title>${esc(C.meta.title)}</title>
<link rel="stylesheet" href="styles.css"></head><body>${pages.join('\n')}</body></html>`;

async function main() {
  for (const q of C.contact.qr) QR[q.href] = await QRCode.toString(q.href, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#0E2434', light: '#FFFFFF' } });
  const full = [P.cover(), P.profile(2), P.experience(3), P.copafA(4), P.copafB(5), P.projects(6, 0), P.projects(7, 1), P.learn(8), P.othersGithub(9), P.contact(10)];
  const short = [S.one(1), S.copaf(2), S.projects(3), S.last(4)];
  const suffix = lang === 'fr' ? '' : ` ${lang.toUpperCase()}`;
  const jobs = [['full', full, `Portfolio Renato TCHOBO${suffix}.pdf`]];
  if (process.argv.includes('--court')) jobs.push(['short', short, `Portfolio Renato TCHOBO court${suffix}.pdf`]);
  const browserI = await chromium.launch();
  for (const [key, pages, file] of jobs) {
    const htmlPath = path.join(ROOT, `_${key}-${lang}.html`); // à la racine pour les chemins relatifs
    fs.writeFileSync(htmlPath, doc(pages));
    const page = await browserI.newPage();
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const pdfBuf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
    const pdf = await PDFDocument.load(pdfBuf);
    pdf.setTitle(C.meta.title); pdf.setAuthor(C.meta.author); pdf.setSubject(C.meta.subject);
    pdf.setKeywords(C.meta.keywords.split(',').map((s) => s.trim())); pdf.setCreator('Le Shift'); pdf.setLanguage(C.lang);
    const out = path.join(OUT, file);
    fs.writeFileSync(out, await pdf.save());
    // Aperçus PNG de contrôle
    const shotDir = path.join(OUT, `preview-${key}-${lang}`); fs.mkdirSync(shotDir, { recursive: true });
    await page.setViewportSize({ width: 794, height: 1123 });
    const n = await page.locator('section.page').count();
    for (let i = 0; i < n; i++) await page.locator('section.page').nth(i).screenshot({ path: path.join(shotDir, `p${String(i + 1).padStart(2, '0')}.png`) });
    console.log(`${file} : ${pdf.getPageCount()} pages, ${(fs.statSync(out).size / 1024).toFixed(0)} Ko`);
    await page.close();
  }
  await browserI.close();
}
main().catch((e) => { console.error(e); process.exit(1); });

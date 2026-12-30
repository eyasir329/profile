// Writes the whole site as plain HTML files. No dependencies: node build.mjs
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { me, stops, contests, contestMap, study, certificates, early, skills } from './content.mjs';

const by = Object.fromEntries(stops.map((s) => [s.slug, s]));
const LINES = {
  projects: { name: 'Projects', about: 'Software and hardware I built, on my own or for my club.' },
  socratic: { name: 'SocraticStep', about: 'My startup, and the family of products around it.' },
  contests: { name: 'Contests', about: 'Ten onsite team contests in three years, and 1000+ problems solved in between.' },
  study: { name: 'Study', about: 'School, university, a year with the programming club, and my thesis.' },
};
const of = (line) => stops.filter((s) => s.line === line);
const e = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (t, up) => e(t).replace(/\[NEUPC\]/g, `<a href="${up}work/neupc/">NEUPC</a>`);
const list = (a, up = '') => (a?.length ? `<ul>${a.map((x) => `<li>${rich(x, up)}</li>`).join('')}</ul>` : '');
const pic = ([f, w, h, alt], up, eager) => `<img src="${up}assets/img/${f}.webp" width="${w}" height="${h}" alt="${e(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
const anchors = (l) => l.map(([t, h]) => `<a href="${e(h)}">${e(t)}</a>`).join('');

/* ---------- the map ---------- */
function map() {
  const Y = { projects: 105, study: 315, contests: 510 };
  const out = { projects: [], study: [], contests: [], socratic: [] };
  const stop = (line, x, y, label, href, note, o = {}) => {
    const r = o.big ? 15 : 10;
    const [tx, ty, a] = o.side === 'r' ? [x + 24, y + 6, 'start'] : o.side === 'l' ? [x + 22, y + 6, 'start'] : o.side === 'e' ? [x + 4, y + 44, 'end'] : [x, o.up ? y - (o.big ? 28 : 24) : y + (o.big ? 42 : 38), 'middle'];
    out[line].push(`<a class="s${o.big ? ' big' : ''}" href="${href}" data-note="${e(note)}"><rect class="hit" x="${x - 24}" y="${y - 24}" width="48" height="48"/><circle cx="${x}" cy="${y}" r="${r}"/>${o.big ? `<circle class="dot" cx="${x}" cy="${y}" r="5"/>` : ''}<text x="${tx}" y="${ty}" text-anchor="${a}">${e(label)}</text></a>`);
  };
  const chrono = ['eduflow329', 'tourmate', 'surveillance-car', 'contest-env', 'neupc', 'doc-to-markdown', 'profile-system'];
  stop('projects', 520, Y.projects, 'First programs', '#early', 'Small programs and pages from my first years, 2023', { up: 1 });
  chrono.forEach((k, i) => stop('projects', 610 + i * 88, Y.projects, by[k].name, `work/${k}/`, `${by[k].short}, ${by[k].when}`, { up: i % 2, big: k === 'neupc' }));
  const sx = { 'zilla-school': 60, 'ashek-mahmud': 215, university: 370, secretary: 690, 'dop-net': 890 };
  study.forEach((s, i) => {
    const d = s.slug ? by[s.slug] : s;
    stop('study', sx[s.id], Y.study, { 'zilla-school': 'Zilla School', 'ashek-mahmud': 'Ashek Mahmud College', university: 'Netrokona University', secretary: 'Programming Secretary' }[s.id] || d.name, s.slug ? `work/${s.slug}/` : `#${s.id}`, s.slug ? `${d.short}, ${d.when}` : `${d.text.split(',')[0].replace(/\.$/, '')}, ${d.when}`, { up: i === 1 || i === 3, big: s.id === 'university', side: s.id === 'university' ? 'e' : '' });
  });
  stop('study', 1060, Y.study, 'B.Sc. in CSE', '#university', 'Graduated in September 2026, CGPA 3.52 of 4.00', { up: 1 });
  const rev = [...contests].reverse();
  contestMap.forEach((n, i) => stop('contests', 545 + i * 62, Y.contests, n, '#contests', `${rev[i][1]}, ${rev[i][3]} place, ${rev[i][0]}`, { up: i % 2, big: n === 'ICPC' }));
  const loop = of('socratic');
  const [L, R, T, B] = [1235, 1375, 105, 545];
  loop.slice(1).forEach((s, i) => stop('socratic', i < 5 ? L : R, 185 + (i % 5) * 72, s.name, `work/${s.slug}/`, s.short, { side: i < 5 ? 'l' : 'r' }));
  stop('socratic', 1305, T, 'SocraticStep', 'work/socraticstep/', 'My startup: an AI tutor for teaching yourself', { up: 1, big: 1 });
  const pill = (x, y, t, w) => `<g class="pill" aria-hidden="true"><rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34"/><text x="${x}" y="${y + 6}" text-anchor="middle">${t}</text></g>`;
  const path = (d) => `<path class="track" pathLength="1" d="${d}"/>`;
  return `<svg class="map" viewBox="8 48 1474 528" role="group" aria-label="Route map with ${stops.length} projects on four lines">
<g class="line study">${path(`M60 ${Y.study}H1060`)}${pill(530, Y.study, 'Study', 74)}${out.study.join('')}</g>
<g class="line projects">${path(`M382 ${Y.study - 12}L440 ${Y.projects + 34}Q458 ${Y.projects} 492 ${Y.projects}H1290`)}${out.projects.join('')}</g>
<g class="line contests">${path(`M382 ${Y.study + 12}L436 ${Y.contests - 34}Q452 ${Y.contests} 486 ${Y.contests}H1128`)}${out.contests.join('')}</g>
<g class="line socratic">${path(`M1305 ${T}H${R - 34}Q${R} ${T} ${R} ${T + 34}V${B - 34}Q${R} ${B} ${R - 34} ${B}H${L + 34}Q${L} ${B} ${L} ${B - 34}V${T + 34}Q${L} ${T} ${L + 34} ${T}H1305`)}${out.socratic.join('')}</g>
<g class="tags" aria-hidden="true"><g class="projects">${pill(436, 190, 'Projects', 98)}</g><g class="contests">${pill(424, 418, 'Contests', 102)}</g></g>
</svg>`;
}
const counts = { projects: of('projects').length, socratic: of('socratic').length, contests: contests.length, study: study.length };
const key = (extra = '') => `<ul class="key${extra}">${Object.entries(LINES).map(([k, l]) => `<li><a class="${k}" href="#${k}"><b>${l.name}</b><span class="ticks" aria-hidden="true">${'<i></i>'.repeat(counts[k])}</span><span class="n">${counts[k]} stops</span></a></li>`).join('')}</ul>`;

/* ---------- page shell ---------- */
const nav = (up, cur) => `<header class="bar"><a class="home" href="${up || './'}"${cur === 'home' ? ' aria-current="page"' : ''}>${me.name}</a><nav aria-label="Lines">${Object.entries(LINES).map(([k, l]) => `<a class="${k}${cur === k ? ' on' : ''}" href="${up}#${k}">${l.name}</a>`).join('')}</nav><a class="cta" href="${up}#contact">Contact</a><button class="theme" type="button" aria-label="Switch between light and dark"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z"/></svg></button></header>`;
const shell = ({ up, title, desc, path, cur, body, ld }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${me.site}${path}">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${me.site}${path}"><meta property="og:image" content="${me.site}assets/img/share.png"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffcc1a">
<link rel="icon" href="${up}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${up}assets/fonts/anek-latin.woff2" as="font" type="font/woff2" crossorigin>
<script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="stylesheet" href="${up}assets/style.css">
<script src="${up}assets/app.js" defer></script>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n` : ''}</head>
<body${cur && cur !== 'home' ? ` class="${cur}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
${nav(up, cur)}
<main id="main">
${body}
</main>
${footer(up)}
</body>
</html>
`;
const footer = (up) => `<footer id="contact"><div class="wrap"><h2>Get in touch</h2><p>I’m open to software engineer roles, including internships. DevOps, QA and AI work interest me too.</p><p class="mail"><a href="mailto:${me.email}">${me.email}</a></p><div class="links">${anchors(me.links)}<a href="${up}files/Eyasir-Ahamed-Resume.pdf">Resume (PDF)</a></div></div></footer>`;

/* ---------- home ---------- */
const head = (k) => `<div class="head"><h2 id="${k}-title">${LINES[k].name}</h2><p>${LINES[k].about}</p></div>`;
const more = (s) => `<div class="links"><a class="more" href="work/${s.slug}/">More about ${e(s.name)}</a>${anchors(s.links)}</div>`;
const stopRow = (s, cls = '') => `<li class="stop${s.img || s.slug === 'contest-env' ? ' has-img' : ''}${cls}" id="${s.slug}"><div class="text"><h3><a href="work/${s.slug}/">${e(s.name)}</a></h3><p class="when">${e(s.when)}</p><p>${e(s.blurb)}</p>${list(s.points)}${more(s)}</div>${s.img ? `<a class="pic" href="work/${s.slug}/" tabindex="-1" aria-hidden="true">${pic(s.img, '')}</a>` : ''}${s.slug === 'contest-env' ? block(['', s.body[0][1]], '') : ''}</li>`;
const sign = ([bn, en]) => `<span class="sign"><span lang="bn">${bn}</span>${en}</span>`;
const bars = (b) => {
  const from = b.from || 0;
  return `<figure class="bars"><dl>${b.bars.map(([n, v], i) => `<div${b.hero === undefined || b.hero === i ? ' class="hero"' : ''}><dt>${e(n)}</dt><dd><span style="--v:${(((v - from) / (b.max - from)) * 100).toFixed(1)}%"></span><b>${b.unit === '%' ? v.toFixed(1) + '%' : v}</b></dd></div>`).join('')}</dl><figcaption>${e(b.note)}</figcaption></figure>`;
};

const block = ([h, c], up) => {
  const t = h ? `<h2>${e(h)}</h2>` : '';
  if (typeof c === 'string') return `${t}<p>${rich(c, up)}</p>`;
  if (Array.isArray(c)) return t + list(c, up);
  if (c.rows) return `${t}<dl class="pairs">${c.rows.map(([a, b]) => `<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>`;
  if (c.bars) return t + bars(c);
  if (c.code) return `${t}<pre tabindex="0"><code>${e(c.code)}</code></pre>`;
};

const home = `<section class="board"><div class="wrap">
<h1>${me.name}</h1>
<p class="role">Software engineer from <span lang="bn">জামালপুর</span> Jamalpur, Bangladesh</p>
<div class="intro"><p>I design, build and run complete web products, from the rules in the database to the last button on the page. Each stop on this map is something I built, learned or took part in.</p>
<div class="acts"><a class="btn" href="mailto:${me.email}">Email me</a><a class="btn line" href="files/Eyasir-Ahamed-Resume.pdf">Resume (PDF)</a></div></div>
</div></section>
<section class="network" aria-label="Map of my work"><div class="wrap">${map()}<p class="note" data-default="Pick a stop to read about it.">Pick a stop to read about it.</p>${key()}</div></section>

<section class="sec projects" id="projects" aria-labelledby="projects-title"><div class="wrap">${head('projects')}
<ol class="track-list">${of('projects').map((s) => stopRow(s, s.slug === 'neupc' ? ' lead' : '')).join('\n')}</ol></div></section>

<section class="sec socratic" id="socratic" aria-labelledby="socratic-title"><div class="wrap">${head('socratic')}
<ol class="track-list">${stopRow(by.socraticstep, ' lead')}
${of('socratic').slice(1).map((s) => stopRow(s, ' small')).join('\n')}</ol></div></section>

<section class="sec contests" id="contests" aria-labelledby="contests-title"><div class="wrap">${head('contests')}
<p class="lede">At the ICPC Asia Dhaka Regional 2025 my team placed 112th of 300+ and became <b>Mymensingh Divisional Champion</b>.</p>
<div class="depart"><table><caption class="vh">Onsite team contests, latest first</caption><thead><tr><th scope="col">When</th><th scope="col">Contest</th><th scope="col">Team</th><th scope="col">Place</th></tr></thead><tbody>${contests.map(([w, n, t, r, l, hi]) => `<tr${hi ? ' class="hi"' : ''}><td>${w}</td><th scope="row">${l ? `<a href="${e(l)}">${e(n)}</a>` : e(n)}${hi ? '<small>Mymensingh Divisional Champion</small>' : ''}</th><td>${e(t)}</td><td class="rank">${r}</td></tr>`).join('')}</tbody></table></div>
<p>My highest Codeforces rating is 1101. I practise on ${me.links.slice(2).map(([t, h], i, a) => `${i === a.length - 1 ? 'and ' : ''}<a href="${h}">${t}</a>`).join(', ').replace(', and', ' and')}.</p></div></section>

<section class="sec study" id="study" aria-labelledby="study-title"><div class="wrap">${head('study')}
<ol class="track-list">${study.map((s) => {
  if (!s.slug) return `<li class="stop" id="${s.id}"><div class="text"><h3>${e(s.name)}</h3><p class="when">${sign(s.place)}${e(s.when)}</p><p>${e(s.text)}</p>${list(s.points)}</div></li>`;
  const d = by[s.slug];
  return `<li class="stop has-img" id="${s.id}"><div class="text"><h3><a href="work/${s.slug}/">${d.name}</a></h3><p class="when">${e(d.when)}</p><p>${e(d.blurb)}</p>${more(d)}</div>${bars(d.body.find(([h]) => h === 'The result')[1])}</li>`;
}).join('\n')}</ol>
<h3 class="sub">Certificates</h3>
<ul class="rows">${certificates.map(([n, w, d, l]) => `<li><b>${e(n)}</b><span>${e(w)}</span><p>${e(d)}</p>${l ? `<a href="${e(l)}">Verify</a>` : ''}</li>`).join('')}</ul></div></section>

<section class="sec plain" id="skills" aria-labelledby="skills-title"><div class="wrap"><div class="head"><h2 id="skills-title">What I work with</h2><p>Each row links to places where you can see it in use.</p></div>
<ul class="rows skills">${skills.map(([n, t, l]) => `<li><b>${n}</b><p>${e(t)}</p><span class="seen">${l.map((k) => `<a class="${by[k].line}" href="work/${k}/">${by[k].name}</a>`).join('')}</span></li>`).join('')}</ul></div></section>

<section class="sec plain" id="early" aria-labelledby="early-title"><div class="wrap"><div class="head"><h2 id="early-title">Smaller works</h2><p>Hackathon entries, practice and the programs I started with.</p></div>
<ul class="rows early">${early.map(([n, w, d, l]) => `<li><b>${e(n)}</b><span>${w}</span><p>${e(d)}</p>${l.length ? `<div class="links">${anchors(l)}</div>` : ''}</li>`).join('')}</ul></div></section>`;

const person = { '@context': 'https://schema.org', '@type': 'Person', name: me.name, jobTitle: me.role, email: me.email, url: me.site, address: { '@type': 'PostalAddress', addressLocality: 'Jamalpur', addressCountry: 'BD' }, alumniOf: 'Netrokona University', sameAs: me.links.map((l) => l[1]) };
writeFileSync('index.html', shell({ up: '', path: '', cur: 'home', title: `${me.name}, software engineer`, desc: 'Software engineer from Jamalpur, Bangladesh. Projects, a startup, programming contests and research, on one map.', body: home, ld: person }));

/* ---------- one page per stop ---------- */
if (existsSync('work')) rmSync('work', { recursive: true });
for (const s of stops) {
  const up = '../../';
  const sibs = s.line === 'study' ? [] : of(s.line);
  const i = sibs.indexOf(s);
  const [p, n] = [sibs[i - 1], sibs[i + 1]];
  const strip = sibs.length ? `<nav class="strip" aria-label="Other stops on the ${LINES[s.line].name} line"><ol>${sibs.map((x) => `<li${x === s ? ' class="here"' : ''}><a href="../${x.slug}/"${x === s ? ' aria-current="page"' : ''}>${e(x.name)}</a></li>`).join('')}</ol></nav>` : '';
  const arrow = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const body = `<article>
<div class="board stop-board"><div class="wrap"><h1${s.name.length > 11 ? ' class="long"' : ''}>${e(s.name)}</h1><p class="role">${e(s.short)}</p></div></div>
${strip ? `<div class="wrap">${strip}</div>` : ''}
<div class="wrap detail">
<div class="facts"><dl><div><dt>When</dt><dd>${e(s.when)}</dd></div><div><dt>My part</dt><dd>${e(s.role)}</dd></div><div><dt>Built with</dt><dd>${s.built.map(e).join(', ')}</dd></div></dl>${s.links.length ? `<div class="links">${anchors(s.links)}</div>` : ''}</div>
<div class="story"><p class="lede">${e(s.blurb)}</p>
${s.img ? pic(s.img, up, true) : ''}
${s.body.map((b, k) => block(b, up) + (k === 2 && s.img2 ? pic(s.img2, up) : '')).join('\n')}</div>
</div>
<nav class="wrap ends" aria-label="Previous and next stop">${p ? `<a href="../${p.slug}/">${arrow('M15 5l-7 7 7 7')}<span><small>Previous stop</small>${e(p.name)}</span></a>` : `<a href="${up}#${s.line}">${arrow('M15 5l-7 7 7 7')}<span><small>Back to</small>the map</span></a>`}${n ? `<a class="next" href="../${n.slug}/"><span><small>Next stop</small>${e(n.name)}</span>${arrow('M9 5l7 7-7 7')}</a>` : ''}</nav>
</article>`;
  mkdirSync(`work/${s.slug}`, { recursive: true });
  writeFileSync(`work/${s.slug}/index.html`, shell({ up, path: `work/${s.slug}/`, cur: s.line, title: `${s.name} by ${me.name}`, desc: s.blurb, body }));
}

/* ---------- the rest ---------- */
writeFileSync('404.html', shell({ up: '/profile/', path: '404.html', title: 'No such stop', desc: 'This page doesn’t exist.', body: `<section class="board"><div class="wrap"><h1>No such stop</h1><p class="role">There’s no page at this address. It may have moved.</p><div class="acts"><a class="btn" href="/profile/">Back to the map</a></div></div></section>` }));
const urls = ['', ...stops.map((s) => `work/${s.slug}/`)];
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${me.site}${u}</loc></url>`).join('')}</urlset>\n`);
writeFileSync('.nojekyll', '');
console.log(`Wrote index.html, 404.html and ${stops.length} stop pages`);

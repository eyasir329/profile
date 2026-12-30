const root = document.documentElement;

document.querySelector('.theme').addEventListener('click', () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

// The sign under the map says what the stop under the pointer is.
const map = document.querySelector('.map');
if (map) {
  const note = document.querySelector('.note');
  const show = (ev) => {
    const s = ev.target.closest?.('.s');
    note.textContent = s ? `${s.querySelector('text').textContent}: ${s.dataset.note}` : note.dataset.default;
    note.classList.toggle('on', !!s);
  };
  map.addEventListener('pointerover', show);
  map.addEventListener('pointerleave', show);
  map.addEventListener('focusin', show);
  map.addEventListener('focusout', () => { note.textContent = note.dataset.default; note.classList.remove('on'); });
}

// Light the line you are reading in the top bar, and the stop you are at on the track.
const links = new Map([...document.querySelectorAll('.bar nav a')].map((a) => [a.hash.slice(1), a]));
const secs = [...document.querySelectorAll('.sec')];
const rows = [...document.querySelectorAll('.stop')];
if (secs.length) {
  let queued = false;
  const update = () => {
    queued = false;
    const y = innerHeight * 0.4;
    const at = (l) => l.filter((x) => { const r = x.getBoundingClientRect(); return r.top <= y && r.bottom > y; })[0];
    const sec = at(secs);
    const row = at(rows);
    links.forEach((a, id) => a.classList.toggle('on', sec?.id === id));
    rows.forEach((r) => r.classList.toggle('here', r === row));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

// On a stop's own page, bring that stop into view on the strip.
const here = document.querySelector('.strip .here');
if (here) { const ol = here.parentElement; ol.scrollLeft = here.offsetLeft - ol.clientWidth / 2 + here.clientWidth / 2; }

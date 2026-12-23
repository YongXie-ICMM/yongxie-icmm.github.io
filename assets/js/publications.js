(() => {
  const catalogue = document.querySelector('#publication-catalogue');
  if (!catalogue) return;
  const filters = catalogue.querySelector('.publication-filters');
  const search = filters.querySelector('input');
  const buttons = Array.from(filters.querySelectorAll('button'));
  const status = filters.querySelector('[role="status"]');
  const years = Array.from(catalogue.querySelectorAll('.year-heading'), heading => ({
    heading,
    list: heading.nextElementSibling,
    link: catalogue.querySelector('.section-jumps a[href="#' + heading.id + '"]')
  }));
  // Match accents, hyphens and subscript digits in names and chemical formulae.
  const normalize = value => value.normalize('NFKD').toLowerCase()
    .replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const records = Array.from(catalogue.querySelectorAll('.yx-publications > li'), row => ({
    row,
    kind: row.dataset.kind,
    places: row.dataset.places?.split(' ') || [],
    topics: row.dataset.topics?.split(' ') || [],
    text: normalize([row.textContent, row.querySelector('.yx-paper-links a')?.href,
      row.dataset.arxiv && 'arXiv:' + row.dataset.arxiv].join(' '))
  }));
  const url = new URL(location.href);
  search.value = url.searchParams.get('q') || '';
  const requested = url.searchParams.get('type');
  let kind = buttons.some(b => b.dataset.kind === requested) ? requested : 'all';

  // Country counts use only papers with affiliations in at least two locations.
  const atlas = catalogue.querySelector('.atlas');
  const map = atlas.querySelector('.atlas-map');
  const menu = atlas.querySelector('select');
  const readout = atlas.querySelector('.atlas-readout');
  const cloud = atlas.querySelector('.atlas-cloud');
  const hint = atlas.querySelector('.atlas-hint');
  const defaultHint = hint.textContent;
  const active = atlas.querySelector('.atlas-active');
  const names = { BRA: 'Brazil', CHN: 'China', HRV: 'Croatia', CZE: 'Czechia', FRA: 'France',
    DEU: 'Germany', ITA: 'Italy', JPN: 'Japan', POL: 'Poland', SAU: 'Saudi Arabia',
    SGP: 'Singapore', ESP: 'Spain', TWN: 'Taiwan', GBR: 'United Kingdom', USA: 'United States' };
  const european = new Set(['HRV','CZE','FRA','DEU','ITA','POL','ESP','GBR']);
  const cross = records.filter(r => r.places.length > 1);
  const papersIn = (r, id) => !id || (r.places.length > 1 &&
    (id === 'world' || (id === 'europe' ? r.places.some(p => european.has(p)) : r.places.includes(id))));
  const terms = Array.from(cloud.querySelectorAll('button'), node => {
    const id = node.dataset.topic;
    const count = records.filter(r => r.topics.includes(id)).length;
    const caption = node.textContent + ' · ' + count + (count === 1 ? ' paper' : ' papers');
    node.setAttribute('aria-label', caption);
    return {node, id, count, caption};
  }).sort((a, b) => b.count - a.count);
  const points = {};
  const markup = atlas.querySelectorAll('[data-place]');
  for (const [id, label] of Object.entries(names)) {
    const count = cross.filter(r => papersIn(r, id)).length;
    const target = map.querySelector('.atlas-label[data-place="' + id + '"]');
    const pin = target.querySelector('.atlas-pin');
    const suffix = target.querySelector('tspan');
    if (suffix) suffix.textContent = count;
    points[id] = {x: +pin.getAttribute('cx'), y: +pin.getAttribute('cy'), count};
    map.querySelector('.atlas-country[data-place="' + id + '"]').dataset.bin =
      [1,3,10,25].filter(lower => count >= lower).length;
    menu.add(new Option(label + ' · ' + count, id));
  }
  atlas.querySelector('[data-total]').textContent = cross.length;
  atlas.querySelector('[data-regions]').textContent = Object.keys(names).length;
  menu.options[1].textContent += ' · ' + cross.length;
  menu.options[2].textContent += ' · ' + cross.filter(r => papersIn(r, 'europe')).length;
  const initialPlace = url.searchParams.get('place');
  let place = Array.from(menu.options).some(o => o.value === initialPlace) ? initialPlace : '';
  let topic = terms.find(t => t.id === url.searchParams.get('topic'));
  atlas.hidden = false;

  function connections(id) {
    const routes = map.querySelector('.atlas-routes');
    const origin = points[id] ? id : 'ESP';
    const a = points[origin];
    const partners = new Set();
    for (const r of cross) {
      if (!r.places.includes(origin)) continue;
      for (const partner of r.places) {
        if (partner !== origin && (points[id] || !european.has(partner))) partners.add(partner);
      }
    }
    routes.replaceChildren();
    let index = 0;
    for (const partner of partners) {
      const b = points[partner];
      const dx = b.x - a.x, dy = b.y - a.y;
      const bend = partner === 'TWN' ? .26 : partner === 'JPN' ? .62 : .46;
      const lift = Math.min(163, Math.abs(dx) * bend + Math.abs(dy) * .21);
      const midX = (a.x + b.x)/2 + (dx > 0 ? 1 : -1) * Math.abs(dy) * .32;
      const midY = Math.max(17 - (a.y + b.y)/2, (a.y + b.y)/2 - lift);
      const arc = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      arc.setAttribute('d', 'M' + a.x + ' ' + a.y + 'Q' + midX + ' ' + midY + ' ' + b.x + ' ' + b.y);
      arc.setAttribute('pathLength', '100');
      routes.append(arc);
      if (Math.abs(dx) > 85) {
        const trace = arc.cloneNode();
        trace.classList.add('atlas-trace');
        trace.style.setProperty('--delay', (index++ * .28) + 's');
        routes.append(trace);
      }
    }
  }

  function highlight(id, preview) {
    for (const item of markup) {
      item.classList.toggle('is-active', item.dataset.place === id ||
        (id === 'europe' && european.has(item.dataset.place)));
    }
    if (map.dataset.origin !== id) {
      map.dataset.origin = id;
      connections(id);
    }
    const p = points[id];
    readout.hidden = !p || !preview;
    if (readout.hidden) return;
    readout.textContent = names[id] + ' · ' + p.count + (p.count === 1 ? ' paper' : ' papers');
    readout.style.left = Math.max(19,Math.min(81, p.x / 9)) + '%';
    readout.style.top = 'calc(' + p.y / 3.85 + '% - 10px)';
  }
  function showSelection(n) {
    menu.value = place;
    highlight(place, false);
    for (const t of terms) t.node.setAttribute('aria-pressed', String(t === topic));
    active.hidden = !(place || topic);
    const selected = [names[place] || (place === 'europe' ? 'Europe' : place ? 'Cross-border' : ''), topic?.node.textContent];
    active.querySelector('[data-show]').textContent = selected.filter(Boolean).join(' · ') +
      ' — ' + n + (n === 1 ? ' result ↓' : ' results ↓');
  }

  // Pack measured labels from the centre out, at their real system font widths.
  function pack() {
    const width = cloud.clientWidth;
    if (!width) return;
    const compact = width < 500;
    const scale = Math.min(1, width / 790);
    const tiles = [];
    for (const t of terms) {
      const ratio = Math.pow(t.count / terms[0].count, .86);
      t.node.style.fontSize = (12 + (13 + scale * 23) * ratio) + 'px';
    }
    for (const {node} of terms) {
      const w = node.offsetWidth + (compact ? 8 : 13);
      const h = Math.max(compact ? 29 : 23, node.offsetHeight + (compact ? 6 : 5));
      const yOptions = [0];
      for (const t of tiles) yOptions.push(t.top - h/2, t.bottom + h/2);
      let best = Infinity, px = 0, py = 0;
      for (const y of yOptions) {
        const overlaps = tiles.filter(t => t.top < y+h/2 && t.bottom > y-h/2);
        const xOptions = [0];
        for (const t of overlaps) xOptions.push(t.left - w/2, t.right + w/2);
        for (const x of xOptions) {
          if (Math.abs(x) + w/2 > width/2 || overlaps.some(t => t.left < x+w/2 && t.right > x-w/2)) continue;
          const score = Math.hypot(Math.abs(x) + w*.34, (Math.abs(y) + h*.37) * Math.max(.85, width/210));
          if (score < best) { best = score; px = x; py = y; }
        }
      }
      tiles.push({node, x:px, y:py, top:py-h/2, bottom:py+h/2, left:px-w/2, right:px+w/2});
    }
    const top = Math.min(...tiles.map(t => t.top));
    cloud.style.height = (Math.max(...tiles.map(t => t.bottom)) - top) + 'px';
    for (const t of tiles) {
      t.node.style.left = (width/2+t.x) + 'px';
      t.node.style.top = (t.y-top) + 'px';
    }
  }

  pack();
  let measuredWidth = cloud.clientWidth;
  if (window.ResizeObserver) new ResizeObserver(() => {
    if (cloud.clientWidth !== measuredWidth) {
      measuredWidth = cloud.clientWidth;
      pack();
    }
  }).observe(cloud);
  else window.addEventListener('resize', pack);
  document.fonts?.ready.then(pack);

  menu.addEventListener('change', () => { place = menu.value; filter(true); });
  map.addEventListener('pointerover', e => {
    const id = e.target.closest('[data-place]')?.dataset.place;
    if (e.pointerType === 'mouse') highlight(id || place, Boolean(id));
  });
  map.addEventListener('pointerleave', () => highlight(place, false));
  map.addEventListener('click', e => {
    const id = e.target.closest('[data-place]')?.dataset.place;
    if (!id) return;
    place = place === id ? '' : id;
    filter(true);
    if (place) highlight(place, true);
  });
  for (const t of terms) {
    const show = () => { hint.textContent = t.caption; };
    const reset = () => { hint.textContent = defaultHint; };
    t.node.addEventListener('focus', show);
    t.node.addEventListener('blur', reset);
    t.node.addEventListener('pointerenter', show);
    t.node.addEventListener('pointerleave', reset);
    t.node.addEventListener('click', () => {
      topic = topic === t ? undefined : t;
      filter(true);
    });
  }
  active.querySelector('[data-clear]').addEventListener('click', () => {
    place = ''; topic = undefined; kind = 'all'; search.value = ''; filter(true);
    search.focus({preventScroll:true});
  });

  function filter(updateUrl) {
    const query = normalize(search.value);
    const words = query.split(' ');
    const counts = { all: 0, manuscripts: 0, conferences: 0, preprints: 0 };
    for (const record of records) {
      const match = words.every(term => record.text.includes(term)) &&
        papersIn(record, place) && (!topic || record.topics.includes(topic.id));
      if (match) {
        counts.all++;
        counts[record.kind]++;
      }
      record.row.hidden = !match || (kind !== 'all' && record.kind !== kind);
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(kind === button.dataset.kind));
      button.querySelector('span').textContent = counts[button.dataset.kind];
    }
    for (const {heading, list, link} of years) {
      const empty = !list.querySelector('li:not([hidden])');
      heading.hidden = list.hidden = link.hidden = empty;
    }
    const n = counts[kind];
    showSelection(n);
    status.textContent = !n ? 'No matches. Try another search or select All.'
      : (n === 1 ? '1 result' : n + ' results');
    status.classList.toggle('visually-quiet', n > 0);
    if (updateUrl) {
      const current = new URL(location.href);
      if (search.value.trim()) current.searchParams.set('q', search.value.trim());
      else current.searchParams.delete('q');
      if (kind === 'all') current.searchParams.delete('type');
      else current.searchParams.set('type', kind);
      if (place) current.searchParams.set('place', place);
      else current.searchParams.delete('place');
      if (topic) current.searchParams.set('topic', topic.id);
      else current.searchParams.delete('topic');
      current.hash = '';
      history.replaceState(history.state, '', current);
    }
  }

  search.addEventListener('input', () => filter(true));
  buttons.forEach(button => button.addEventListener('click', () => {
    kind = button.dataset.kind;
    filter(true);
  }));
  filter(false);
  filters.hidden = false;
})();

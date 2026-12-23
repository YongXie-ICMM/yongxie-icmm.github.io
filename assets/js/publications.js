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
    text: normalize([row.textContent, row.querySelector('.yx-paper-links a')?.href,
      row.dataset.arxiv && 'arXiv:' + row.dataset.arxiv].join(' '))
  }));
  const url = new URL(location.href);
  search.value = url.searchParams.get('q') || '';
  const requested = url.searchParams.get('type');
  let kind = buttons.some(b => b.dataset.kind === requested) ? requested : 'all';

  function filter(updateUrl) {
    const query = normalize(search.value);
    const terms = query.split(' ');
    const counts = { all: 0, manuscripts: 0, conferences: 0, preprints: 0 };
    for (const record of records) {
      const match = terms.every(term => record.text.includes(term));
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
    status.textContent = !n ? 'No matches. Try another search or select All.'
      : (n === 1 ? '1 result' : n + ' results');
    status.classList.toggle('visually-quiet', n > 0);
    if (updateUrl) {
      const current = new URL(location.href);
      if (search.value.trim()) current.searchParams.set('q', search.value.trim());
      else current.searchParams.delete('q');
      if (kind === 'all') current.searchParams.delete('type');
      else current.searchParams.set('type', kind);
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

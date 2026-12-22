(() => {
  const page = document.querySelector('.team-page');
  if (!page) return;

  // Photos change on request only.
  const photos = Array.from(page.querySelectorAll('.lab-photos figure'));
  const controls = page.querySelector('.lab-controls');
  if (photos.length > 1) {
    let index = 0;
    function showPhoto(step) {
      index = (index + step + photos.length) % photos.length;
      photos.forEach((photo, i) => { photo.hidden = i !== index; });
      controls.querySelector('span').textContent = (index + 1) + ' / ' + photos.length;
    }
    const [previous, next] = controls.querySelectorAll('button');
    previous.addEventListener('click', () => showPhoto(-1));
    next.addEventListener('click', () => showPhoto(1));
    showPhoto(0);
    controls.hidden = false;
  }

  // Alumni are rendered at build time. Search works locally, including MoS₂ / MoS2.
  const input = page.querySelector('.alumni-search input');
  const buttons = Array.from(page.querySelectorAll('[data-degree]'));
  const status = page.querySelector('.search-status');
  const normalize = value => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const groups = Array.from(page.querySelectorAll('.alumni-group'), section => ({
    section,
    entries: Array.from(section.querySelectorAll('.person'), row => ({
      row, text: normalize(row.textContent + ' ' + section.querySelector('h3').textContent)
    }))
  }));
  function filter(degree) {
    buttons.forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.degree === degree));
    const query = normalize(input.value).trim();
    const words = query.split(/\s+/);
    let count = 0;
    groups.forEach(({section, entries}) => {
      const match = degree === 'all' || degree === section.id;
      let shown = 0;
      entries.forEach(({row, text}) => {
        row.hidden = !match || !words.every(word => text.includes(word));
        if (!row.hidden) shown++;
      });
      section.hidden = !shown;
      count += shown;
    });
    status.textContent = !count ? 'No matching records. Try another name, topic or destination.'
      : query ? count + (count === 1 ? ' matching record' : ' matching records') : '';
  }
  input.addEventListener('input', () => filter(buttons.find(b => b.getAttribute('aria-pressed') === 'true').dataset.degree));
  buttons.forEach(btn => btn.addEventListener('click', () => filter(btn.dataset.degree)));
  page.querySelector('.alumni-search').hidden = false;
  page.querySelector('.alumni-filter').hidden = false;
  function revealAnchor() {
    const id = location.hash.slice(1);
    if (!groups.some(({section}) => section.id === id)) return;
    input.value = '';
    filter('all');
    document.getElementById(id).scrollIntoView();
  }
  window.addEventListener('hashchange', revealAnchor);
  if (input.value) filter('all');
  revealAnchor();
})();

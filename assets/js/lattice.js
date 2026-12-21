(() => {
  'use strict';
  const root = document.getElementById('lattice');
  if (!root) return;
  const svg = root.querySelector('svg');
  const layer = svg.querySelector('.lattice-atoms');
  const bonds = svg.querySelector('.lattice-bonds');
  const neighbors = svg.querySelector('.lattice-neighbors');
  const focus = svg.querySelector('.lattice-focus');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const palette = {C: ['#a4a9af','#58626e'], B: ['#d5a28f','#a55a41'], N: ['#8ca9c8','#446e9c']};
  const sites = new Map(), links = [];
  let selected, drag, frame, lastTime, moving = false, inView = true;

  // Join two honeycombs at an armchair interface, using a common schematic
  // bond length. Integer vertex keys let adjacent rings share atoms and bonds.
  const length = 37.5, angle = -.13;
  function site(i,j) {
    const key = i + ',' + j;
    if (sites.has(key)) return sites.get(key);
    const symbol = i < 0 ? 'C' : ((j+30)%3 === 1 ? 'B' : 'N');
    const x = i*Math.sqrt(3)*length/2, y = j*length/2;
    const node = document.createElementNS(svg.namespaceURI,'circle');
    node.setAttribute('r', '4.35');
    node.setAttribute('fill', palette[symbol][0]);
    layer.appendChild(node);
    const atom = {
      node, symbol, edges: [],
      x: x*Math.cos(angle)-y*Math.sin(angle), y: x*Math.sin(angle)+y*Math.cos(angle),
      dx:0, dy:0, vx:0, vy:0
    };
    sites.set(key,atom);
    return atom;
  }
  const rings = [[-1,1,3],[-4,-2,0,2,4],[-5,-3,-1,1,3,5],[-4,-2,0,2,4],[-3,-1,1]];
  const corners = [[0,-2],[1,-1],[1,1],[0,2],[-1,1],[-1,-1]];
  rings.forEach((row,r) => row.forEach(q => {
    const ring = corners.map(([i,j]) => site(q+i,3*(r-2)+j));
    ring.forEach((a,k) => {
      const b = ring[(k+1)%6];
      if (a.edges.includes(b)) return;
      a.edges.push(b);
      b.edges.push(a);
      links.push([a,b]);
    });
  }));
  const atoms = Array.from(sites.values());
  const center = atoms.reduce((a,b) => Math.hypot(a.x,a.y)<Math.hypot(b.x,b.y) ? a : b);

  center.node.classList.add('lattice-center');

  // Local bond extension and shear propagate a pull. Weak restoring forces
  // return the free edges to their starting positions after release.
  function step() {
    for (const a of atoms) {
      a.fx = -22*a.dx - 6.8*a.vx;
      a.fy = -22*a.dy - 6.8*a.vy;
    }
    for (const [a,b] of links) {
      const u = b.dx-a.dx, v = b.dy-a.dy, x = b.x-a.x+u, y = b.y-a.y+v;
      const extension = 410*(1-length/Math.max(.5,Math.hypot(x,y)));
      const fx = x*extension + 330*u + 1.9*(b.vx-a.vx);
      const fy = y*extension + 330*v + 1.9*(b.vy-a.vy);
      a.fx += fx;
      a.fy += fy;
      b.fx -= fx;
      b.fy -= fy;
    }
    let peak = 0;
    for (const a of atoms) {
      if (a === drag?.atom) continue;
      a.vx += a.fx/120;
      a.vy += a.fy/120;
      a.dx += a.vx/120;
      a.dy += a.vy/120;
      peak = Math.max(peak,Math.abs(a.vx),Math.abs(a.vy),Math.abs(a.dx),Math.abs(a.dy));
    }
    if (!drag && peak < .06) settle();
  }

  function settle() {
    moving = false;
    for (const a of atoms) a.dx = a.dy = a.vx = a.vy = 0;
  }

  function render(time) {
    const t = time*.001;
    for (const a of atoms) {
      // A low-amplitude travelling wave keeps the sheet alive at rest.
      const wx = reduced.matches ? 0 : 3.2*Math.sin(.82*t+a.y*.014)+1.4*Math.cos(1.3*t+a.x*.023);
      const wy = reduced.matches ? 0 : 3.6*Math.cos(.72*t+a.x*.013)+1.5*Math.sin(1.1*t+a.y*.02);
      a.px = a.x + a.dx + wx;
      a.py = a.y + a.dy + wy;
      a.node.setAttribute('cx',a.px.toFixed(2));
      a.node.setAttribute('cy',a.py.toFixed(2));
    }
    const segment = (a,b) => 'M'+a.px.toFixed(2)+' '+a.py.toFixed(2)+'L'+b.px.toFixed(2)+' '+b.py.toFixed(2);
    bonds.setAttribute('d',links.map(([a,b]) => segment(a,b)).join(''));
    if (selected) {
      const a = selected;
      focus.setAttribute('transform','translate('+a.px+' '+a.py+')');
      neighbors.setAttribute('d',a.edges.map(b => segment(a,b)).join(''));
    }
  }
  function wake() {
    if (!frame && inView && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (!inView || document.hidden) { lastTime = 0; return; }
    // Render ambient motion at 24 fps and direct interactions at display rate.
    if (!moving && !selected && lastTime && now-lastTime < 40) { wake(); return; }
    if (moving) {
      const dt = lastTime ? Math.min((now-lastTime)/1000,.05) : 1/60;
      const count = Math.round(dt*120);
      for (let k=0; k<count && moving; k++) step();
      lastTime = now-(dt-count/120)*1000;
    } else lastTime = now;
    render(now);
    if (moving || !reduced.matches) wake();
  }
  function highlight(a) {
    if (selected === a) return;
    selected = a;
    focus.style.visibility = a ? 'visible' : 'hidden';
    if (a) {
      focus.setAttribute('fill',palette[a.symbol][1]);
      focus.querySelector('text').textContent = a.symbol;
      neighbors.style.stroke = palette[a.symbol][0];
    } else neighbors.setAttribute('d','');
    render(performance.now());
  }
  function pluck(a,dx=280,dy=-420) {
    if (reduced.matches) return;
    a.vx = dx; a.vy = dy;
    moving = true;
    wake();
  }
  function release() {
    if (!drag) return;
    const {atom,id} = drag;
    drag = null;
    if (atom.node.hasPointerCapture(id)) atom.node.releasePointerCapture(id);
    highlight(null);
    if (reduced.matches) settle();
    wake();
  }
  for (const a of atoms) {
    const node = a.node;
    node.addEventListener('pointerenter',() => { if (!drag) highlight(a); });
    node.addEventListener('pointerleave',() => { if (!drag && selected === a) highlight(null); });
    node.addEventListener('pointerdown',e => {
      if (drag || !e.isPrimary || e.button !== 0) return;
      node.setPointerCapture(e.pointerId);
      highlight(a);
      a.vx = a.vy = 0;
      drag = {atom:a, id:e.pointerId, x:e.clientX, y:e.clientY, dx:a.dx, dy:a.dy};
    });
    node.addEventListener('pointermove',e => {
      if (drag?.id !== e.pointerId) return;
      const rect = svg.getBoundingClientRect();
      const unit = 448/rect.width;
      const x = e.clientX-drag.x, y = e.clientY-drag.y;
      if (Math.hypot(x,y) > 3) drag.moved = true;
      // Let pulls extend into the whitespace around the sheet, without
      // letting a pointer outside the page stretch the document horizontally.
      const cap = (v,lo,hi) => Math.max(lo,Math.min(v,hi));
      a.dx = cap(drag.dx+x*unit, -360-a.x, Math.min(290,(innerWidth-rect.left-16)*unit-224)-a.x);
      a.dy = cap(drag.dy+y*unit, -240-a.y, 240-a.y);
      moving = true;
      wake();
    });
    node.addEventListener('pointerup',e => {
      if (drag?.id !== e.pointerId) return;
      const tap = !drag.moved;
      release();
      if (tap) pluck(a);
    });
    for (const type of ['pointercancel','lostpointercapture']) {
      node.addEventListener(type,e => { if (drag?.id === e.pointerId) release(); });
    }
  }
  svg.addEventListener('keydown',e => {
    if (drag || e.altKey || e.ctrlKey || e.metaKey) return;
    const directions = {ArrowLeft:[-640,0],ArrowRight:[640,0],ArrowUp:[0,-640],ArrowDown:[0,640],' ':[240,-510]};
    if (!Object.prototype.hasOwnProperty.call(directions,e.key)) return;
    e.preventDefault();
    pluck(center,...directions[e.key]);
  });
  const pause = () => { release(); highlight(null); lastTime = 0; };
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',() => document.hidden ? pause() : wake());
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) wake();
    else pause();
  }).observe(svg);
  reduced.addEventListener?.('change',wake);
  root.parentElement.classList.add('has-lattice');
  render(performance.now());
  root.hidden = false;
  wake();
})();

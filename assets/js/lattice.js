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
  const palette = {C: ['#637d8b','#314c5e'], B: ['#ce915f','#a76335'], N: ['#2858a1','#1f305e']};
  const clamp = (x,lo,hi) => Math.min(hi,Math.max(lo,x));
  const atoms = [], links = [];
  let selected, drag, frame, lastTime, center, width, height;
  let moving = false, inView = true;

  // Fit a single layer to the space around the name. A narrow, curved chain
  // opens out into a wider flake. The two sublattices share the same bonds.
  function build() {
    const w = Math.round(root.clientWidth), h = Math.round(root.clientHeight);
    if (!w || !h || (w === width && h === height)) return;
    if (drag) release();
    highlight(null);
    moving = false;
    width = w;
    height = h;
    const compact = h < 155;
    const target = compact ? clamp(width/15,15,20) : clamp(width/34,19,24);
    const cols = Math.max(3, 1 + Math.round(((width-32)/target - 2)/1.5));
    const side = (width-32)/(2+1.5*(cols-1));
    const half = Math.sqrt(3)/2;
    const sites = new Map();
    const corners = [[-2,0],[-1,-1],[1,-1],[2,0],[1,1],[-1,1]];
    const ease = t => { const x = clamp(t,0,1); return x*x*(3-2*x); };
    const bell = (u,mid,radius) => Math.exp(-(((u-mid)/radius)**2));
    const label = root.parentElement.querySelector('.page__title');
    const shoulder = clamp((label.offsetWidth-46)/width,.23,.42);
    const spread = u => ease((u-shoulder)/.31);
    function position(i,j) {
      const u = (i+2)/(4+3*(cols-1));
      const phase = 2*Math.PI*u;
      const x = 16 + (i+2)*side/2 + side*.11*Math.sin(j*.56+phase*1.6);
      const spine = compact ? height*.44 + 9*Math.sin(phase*1.37-.92)
        : 35 + 5*Math.sin(phase*1.67-.2) + spread(u)*(68+10*Math.sin(phase*1.88+.24));
      const scale = compact ? .89 : .79 + .17*spread(u);
      const y = spine + side*((j-.5)*half*scale+.075*Math.sin(phase*4+j*.54));
      return {x,y,u};
    }
    function site(i,j) {
      const key = i+','+j;
      if (sites.has(key)) return sites.get(key);
      const {x,y,u} = position(i,j);
      const symbol = u < .56 ? 'C' : ((i+30)%3 === 1 ? 'B' : 'N');
      const radius = compact ? 2.75 : 3.65;
      const node = document.createElementNS(svg.namespaceURI,'circle');
      const fade = compact ? .52+.43*ease(u*1.9) : .22+.8*ease(u*1.6);
      const weight = clamp(fade*(1.1-.12*Math.abs(j-.5))*(1-.53*ease((u-.89)/.11)),.18,1);
      node.setAttribute('r', String(radius*(.6+.47*weight)));
      node.setAttribute('fill',palette[symbol][0]);
      node.setAttribute('fill-opacity',weight.toFixed(2));
      const atom = {node,symbol,edges:[],x,y,dx:0,dy:0,vx:0,vy:0};
      sites.set(key,atom);
      return atom;
    }
    function ring(col,row) {
      const hex = corners.map(([i,j]) => site(col*3+i,row+j));
      hex.forEach((a,k) => {
        const b = hex[(k+1)%6];
        if (a.edges.includes(b)) return;
        a.edges.push(b);
        b.edges.push(a);
        links.push([a,b,Math.hypot(a.x-b.x,a.y-b.y)]);
      });
    }
    links.length = 0;
    for (let i=0; i<cols; i++) {
      const u = i/(cols-1);
      const depth = compact ? .8 + (height/98)*1.65*bell(u,.66,.29) :
        .93 + 1.73*bell(u,.495,.089) + 3.88*bell(u,.713,.118) + 1.97*bell(u,.894,.08);
      const axis = .5 + (compact ? .27 : .78)*Math.sin(u*21+.65);
      for (let j=i%2-4; j<=5; j+=2) {
        if (j === i%2) {
          ring(i,j);
        } else if (Math.abs(j-axis)<depth && (compact || u>shoulder+.07)) {
          // Keep the entire cell in view, including the free edge.
          if (corners.every(([di,dj]) => {
            const {y} = position(i*3+di,j+dj);
            return y>=8 && y<=height-8;
          })) ring(i,j);
        }
      }
    }
    atoms.length = 0;
    atoms.push(...sites.values());
    svg.setAttribute('viewBox','0 0 '+width+' '+height);
    layer.replaceChildren(...atoms.map(a=>a.node));
    const distance = a => Math.hypot(a.x-width/2,a.y-height/2);
    center = atoms.reduce((a,b) => distance(a)<distance(b) ? a : b);
    center.node.classList.add('lattice-center');
    atoms.forEach(bindAtom);
    render(performance.now());
    wake();
  }

  // Local bond extension and shear propagate a pull. Weak restoring forces
  // return the free edges to their starting positions after release.
  function step() {
    for (const a of atoms) {
      a.fx = -22*a.dx - 6.8*a.vx;
      a.fy = -22*a.dy - 6.8*a.vy;
    }
    for (const [a,b,length] of links) {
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
      const wx = reduced.matches ? 0 : 1.65*Math.sin(t*.68+a.y*.018+a.x*.014)+.65*Math.cos(t*1.1+a.x*.033);
      const wy = reduced.matches ? 0 : 2.7*Math.cos(t*.73-a.x*.016)+.72*Math.sin(t*1.1+a.y*.02+a.x*.028);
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
  function bindAtom(a) {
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
      const unit = width/rect.width;
      const x = e.clientX-drag.x, y = e.clientY-drag.y;
      if (Math.hypot(x,y) > 3) drag.moved = true;
      // Keep direct manipulation inside the title area, clear of the text.
      a.dx = clamp(drag.dx+x*unit,14-a.x,width-14-a.x);
      a.dy = clamp(drag.dy+y*unit,14-a.y,height-14-a.y);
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
  // Keep the sticky sidebar identity available after scrolling past the heading.
  const sidebar = document.querySelector('#main .sidebar');
  if (sidebar && 'IntersectionObserver' in window) {
    sidebar.classList.add('with-hero');
    new IntersectionObserver(([entry]) => {
      sidebar.classList.toggle('with-hero',entry.isIntersecting);
    }, {rootMargin:'-70px 0px 0px'}).observe(root.parentElement.querySelector('.yx-role'));
  }
  root.hidden = false;
  build();
  if ('ResizeObserver' in window) new ResizeObserver(build).observe(root);
  else window.addEventListener('resize',build);
})();

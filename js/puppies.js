/* Two interactive pixel poodles (grey teddy) — theme A */
(function () {
  if (document.getElementById('pixel-pups')) return;
  var PAL = { k:'#5B5B5B', g:'#949494', l:'#C9C7C2', e:'#2E2E2E' };

  // 16x16 pixel grids: sit / lie / walk
  var POSES = {
    sit: [
      '...kkkkkkkkkk...',
      '..kggkgkgkgggk..',
      '.kggggggggggggk.',
      '.kgllggggggllgk.',
      'kkkllggggggllkkk',
      'kkgllggggggllgkk',
      'kkgllgegggegllgk',
      'kkgllggggggllgkk',
      'kkgllgggegglgkk.',
      '.kggllggggllggk.',
      '.kkggllllllggkk.',
      '..kggggggggggk..',
      '..kgglgggglggk..',
      '..kgllllllllgk..',
      '..kggggggggggk..',
      '...kkggggggkk...'
    ],
    lie: [
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '....kkkkkkkkkk..',
      '...kggkgkgkgggk.',
      '..kggllggggllggk',
      '..kkgllgegggeggk',
      '..kkgllgggegglgk',
      '.kgggggggggggggg',
      'kggllggggggllggk',
      '.kkkkkkkkkkkkkk.',
      '................'
    ],
    walk: [
      '...kkkkkkkkkk...',
      '..kggkgkgkgggk..',
      '.kggggggggggggk.',
      '.kgllggggggllgk.',
      'kkkllggggggllkkk',
      'kkgllgegggegllgk',
      'kkgllggggggllgkk',
      '.kggllggggllggk.',
      '..kggggggggggk..',
      '..kgglgggglggk..',
      '...kggllllggk...',
      '...kggggggggk...',
      '...kgk....kgk...',
      '...kgk....kgk...',
      '..kkk......kkk..',
      '................'
    ]
  };
  function toSvg(rows) {
    var r = '';
    for (var y = 0; y < rows.length; y++) {
      var row = rows[y], x = 0;
      while (x < row.length) {
        var c = row[x];
        if (PAL[c]) {
          var run = 1;
          while (x + run < row.length && row[x + run] === c) run++;
          r += '<rect x="' + x + '" y="' + y + '" width="' + run + '" height="1" fill="' + PAL[c] + '"/>';
          x += run;
        } else x++;
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">' + r + '</svg>';
  }
  var SVG = { sit:toSvg(POSES.sit), lie:toSvg(POSES.lie), walk:toSvg(POSES.walk) };

  var wrap = document.createElement('div');
  wrap.id = 'pixel-pups';
  document.body.appendChild(wrap);

  var KEY = 'pixel-pups-pos-v1';
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function rand(a, b) { return a + Math.random() * (b - a); }

  function makePup(cfg) {
    var el = document.createElement('div');
    el.className = 'pixel-puppy';
    el.style.width = cfg.size + 'px';
    el.style.height = cfg.size + 'px';
    el.title = '拖我试试 🐩';
    el.innerHTML = '<div class="flip">' + SVG.sit + '</div>';
    wrap.appendChild(el);
    var flip = el.firstChild;

    var st = {
      x: cfg.x, y: cfg.y, pose: 'sit', dir: 1,
      dragging: false, moving: false, timer: null
    };
    function apply() {
      el.style.left = st.x + 'px';
      el.style.top = st.y + 'px';
    }
    function setPose(p) {
      st.pose = p;
      flip.innerHTML = SVG[p];
      el.classList.toggle('walk', p === 'walk');
    }
    function setDir(d) {
      st.dir = d;
      el.style.setProperty('--dir', d);
    }
    function save() {
      saved[cfg.id] = { x: Math.round(st.x), y: Math.round(st.y) };
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    }
    function bounds() {
      return { maxX: window.innerWidth - cfg.size - 4, maxY: window.innerHeight - cfg.size - 4 };
    }
    function decide() {
      if (st.dragging) { schedule(); return; }
      var r = Math.random();
      if (r < 0.45) {
        // walk a short random distance
        var b = bounds();
        var d = Math.random() < 0.5 ? -1 : 1;
        var nx = clamp(st.x + d * rand(28, 90), 4, b.maxX);
        var ny = clamp(st.y + rand(-26, 26), 4, b.maxY);
        if (Math.abs(nx - st.x) < 6) { d = -d; nx = clamp(st.x + d * rand(28, 90), 4, b.maxX); }
        setDir(d);
        setPose('walk');
        st.moving = true;
        st.x = nx; st.y = ny;
        apply();
        setTimeout(function () {
          st.moving = false;
          setPose(Math.random() < 0.5 ? 'sit' : 'lie');
          save();
        }, 950);
      } else if (r < 0.75) {
        setPose('sit');
      } else {
        setPose('lie');
      }
      schedule();
    }
    function schedule() {
      clearTimeout(st.timer);
      st.timer = setTimeout(decide, rand(2200, 5200));
    }

    // drag via pointer events
    var offX = 0, offY = 0;
    el.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      st.dragging = true;
      clearTimeout(st.timer);
      el.classList.add('dragging');
      el.classList.remove('walk');
      var rect = el.getBoundingClientRect();
      offX = e.clientX - rect.left;
      offY = e.clientY - rect.top;
      if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', function (e) {
      if (!st.dragging) return;
      var b = bounds();
      st.x = clamp(e.clientX - offX, 0, b.maxX);
      st.y = clamp(e.clientY - offY, 0, b.maxY);
      apply();
    });
    function endDrag() {
      if (!st.dragging) return;
      st.dragging = false;
      el.classList.remove('dragging');
      save();
      schedule();
    }
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);

    // keep inside viewport on resize
    window.addEventListener('resize', function () {
      var b = bounds();
      st.x = clamp(st.x, 0, b.maxX);
      st.y = clamp(st.y, 0, b.maxY);
      apply();
    });

    // init position (saved or default bottom-left)
    var p = saved[cfg.id];
    var b = bounds();
    st.x = p ? clamp(p.x, 0, b.maxX) : cfg.x;
    st.y = p ? clamp(p.y, 0, b.maxY) : cfg.y;
    apply();
    setDir(1);
    schedule();
    return el;
  }

  var big = 88, small = 60;
  makePup({ id:'big', size:big, x:12, y:window.innerHeight - big - 10 });
  makePup({ id:'small', size:small, x:12 + big + 4, y:window.innerHeight - small - 8 });
})();

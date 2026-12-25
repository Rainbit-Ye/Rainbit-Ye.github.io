/* Two interactive pixel poodles (grey teddy, side profile) — theme A */
(function () {
  if (document.getElementById('pixel-pups')) return;
  var SVG = {
    sit: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 18" shape-rendering="crispEdges"><rect x="6" y="1" width="4" height="1" fill="#5B5B5B"/><rect x="4" y="2" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="2" width="4" height="1" fill="#949494"/><rect x="10" y="2" width="2" height="1" fill="#5B5B5B"/><rect x="17" y="2" width="2" height="1" fill="#5B5B5B"/><rect x="3" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="3" width="8" height="1" fill="#949494"/><rect x="12" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="16" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="17" y="3" width="2" height="1" fill="#949494"/><rect x="19" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="3" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="4" width="1" height="1" fill="#949494"/><rect x="5" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="4" width="7" height="1" fill="#949494"/><rect x="13" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="15" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="16" y="4" width="2" height="1" fill="#949494"/><rect x="18" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="2" y="5" width="3" height="1" fill="#5B5B5B"/><rect x="5" y="5" width="1" height="1" fill="#949494"/><rect x="6" y="5" width="1" height="1" fill="#2E2E2E"/><rect x="7" y="5" width="10" height="1" fill="#949494"/><rect x="17" y="5" width="1" height="1" fill="#5B5B5B"/><rect x="1" y="6" width="1" height="1" fill="#5B5B5B"/><rect x="2" y="6" width="2" height="1" fill="#C9C7C2"/><rect x="4" y="6" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="6" width="10" height="1" fill="#949494"/><rect x="16" y="6" width="1" height="1" fill="#5B5B5B"/><rect x="1" y="7" width="1" height="1" fill="#2E2E2E"/><rect x="2" y="7" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="7" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="7" width="10" height="1" fill="#949494"/><rect x="16" y="7" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="8" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="8" width="10" height="1" fill="#949494"/><rect x="16" y="8" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="9" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="9" width="11" height="1" fill="#949494"/><rect x="17" y="9" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="10" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="10" width="3" height="1" fill="#949494"/><rect x="9" y="10" width="2" height="1" fill="#C9C7C2"/><rect x="11" y="10" width="2" height="1" fill="#949494"/><rect x="13" y="10" width="1" height="1" fill="#C9C7C2"/><rect x="14" y="10" width="3" height="1" fill="#949494"/><rect x="17" y="10" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="11" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="11" width="12" height="1" fill="#949494"/><rect x="18" y="11" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="12" width="2" height="1" fill="#949494"/><rect x="8" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="12" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="13" y="12" width="5" height="1" fill="#949494"/><rect x="18" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="13" width="2" height="1" fill="#949494"/><rect x="8" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="12" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="13" y="13" width="5" height="1" fill="#949494"/><rect x="18" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="14" width="3" height="1" fill="#5B5B5B"/><rect x="13" y="14" width="5" height="1" fill="#5B5B5B"/></svg>',
    lie: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 18" shape-rendering="crispEdges"><rect x="6" y="3" width="4" height="1" fill="#5B5B5B"/><rect x="4" y="4" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="4" width="4" height="1" fill="#949494"/><rect x="10" y="4" width="2" height="1" fill="#5B5B5B"/><rect x="17" y="4" width="2" height="1" fill="#5B5B5B"/><rect x="3" y="5" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="5" width="8" height="1" fill="#949494"/><rect x="12" y="5" width="1" height="1" fill="#5B5B5B"/><rect x="16" y="5" width="1" height="1" fill="#5B5B5B"/><rect x="17" y="5" width="2" height="1" fill="#949494"/><rect x="19" y="5" width="1" height="1" fill="#5B5B5B"/><rect x="2" y="6" width="3" height="1" fill="#5B5B5B"/><rect x="5" y="6" width="1" height="1" fill="#949494"/><rect x="6" y="6" width="1" height="1" fill="#2E2E2E"/><rect x="7" y="6" width="11" height="1" fill="#949494"/><rect x="18" y="6" width="1" height="1" fill="#5B5B5B"/><rect x="1" y="7" width="1" height="1" fill="#5B5B5B"/><rect x="2" y="7" width="2" height="1" fill="#C9C7C2"/><rect x="4" y="7" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="7" width="12" height="1" fill="#949494"/><rect x="18" y="7" width="1" height="1" fill="#5B5B5B"/><rect x="1" y="8" width="1" height="1" fill="#2E2E2E"/><rect x="2" y="8" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="8" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="8" width="12" height="1" fill="#949494"/><rect x="18" y="8" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="9" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="9" width="13" height="1" fill="#949494"/><rect x="19" y="9" width="1" height="1" fill="#5B5B5B"/><rect x="3" y="10" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="10" width="16" height="1" fill="#949494"/><rect x="20" y="10" width="1" height="1" fill="#5B5B5B"/><rect x="2" y="11" width="1" height="1" fill="#5B5B5B"/><rect x="3" y="11" width="4" height="1" fill="#949494"/><rect x="7" y="11" width="2" height="1" fill="#C9C7C2"/><rect x="9" y="11" width="4" height="1" fill="#949494"/><rect x="13" y="11" width="2" height="1" fill="#C9C7C2"/><rect x="15" y="11" width="6" height="1" fill="#949494"/><rect x="21" y="11" width="1" height="1" fill="#5B5B5B"/><rect x="1" y="12" width="20" height="1" fill="#5B5B5B"/></svg>',
    walk1: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 18" shape-rendering="crispEdges"><rect x="6" y="1" width="4" height="1" fill="#5B5B5B"/><rect x="4" y="2" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="2" width="4" height="1" fill="#949494"/><rect x="10" y="2" width="2" height="1" fill="#5B5B5B"/><rect x="17" y="2" width="2" height="1" fill="#5B5B5B"/><rect x="3" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="3" width="8" height="1" fill="#949494"/><rect x="12" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="16" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="17" y="3" width="2" height="1" fill="#949494"/><rect x="19" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="3" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="4" width="1" height="1" fill="#949494"/><rect x="5" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="4" width="7" height="1" fill="#949494"/><rect x="13" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="15" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="16" y="4" width="2" height="1" fill="#949494"/><rect x="18" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="2" y="5" width="3" height="1" fill="#5B5B5B"/><rect x="5" y="5" width="1" height="1" fill="#949494"/><rect x="6" y="5" width="1" height="1" fill="#2E2E2E"/><rect x="7" y="5" width="10" height="1" fill="#949494"/><rect x="17" y="5" width="1" height="1" fill="#5B5B5B"/><rect x="1" y="6" width="1" height="1" fill="#5B5B5B"/><rect x="2" y="6" width="2" height="1" fill="#C9C7C2"/><rect x="4" y="6" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="6" width="10" height="1" fill="#949494"/><rect x="16" y="6" width="1" height="1" fill="#5B5B5B"/><rect x="1" y="7" width="1" height="1" fill="#2E2E2E"/><rect x="2" y="7" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="7" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="7" width="10" height="1" fill="#949494"/><rect x="16" y="7" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="8" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="8" width="10" height="1" fill="#949494"/><rect x="16" y="8" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="9" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="9" width="11" height="1" fill="#949494"/><rect x="17" y="9" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="10" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="10" width="3" height="1" fill="#949494"/><rect x="9" y="10" width="2" height="1" fill="#C9C7C2"/><rect x="11" y="10" width="2" height="1" fill="#949494"/><rect x="13" y="10" width="1" height="1" fill="#C9C7C2"/><rect x="14" y="10" width="3" height="1" fill="#949494"/><rect x="17" y="10" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="11" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="11" width="13" height="1" fill="#949494"/><rect x="18" y="11" width="1" height="1" fill="#5B5B5B"/><rect x="3" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="12" width="2" height="1" fill="#949494"/><rect x="6" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="10" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="11" y="12" width="3" height="1" fill="#949494"/><rect x="16" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="17" y="12" width="2" height="1" fill="#949494"/><rect x="19" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="3" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="13" width="2" height="1" fill="#949494"/><rect x="6" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="10" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="11" y="13" width="3" height="1" fill="#949494"/><rect x="16" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="17" y="13" width="2" height="1" fill="#949494"/><rect x="19" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="3" y="14" width="3" height="1" fill="#5B5B5B"/><rect x="11" y="14" width="3" height="1" fill="#5B5B5B"/><rect x="17" y="14" width="3" height="1" fill="#5B5B5B"/></svg>',
    walk2: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 18" shape-rendering="crispEdges"><rect x="6" y="1" width="4" height="1" fill="#5B5B5B"/><rect x="4" y="2" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="2" width="4" height="1" fill="#949494"/><rect x="10" y="2" width="2" height="1" fill="#5B5B5B"/><rect x="17" y="2" width="2" height="1" fill="#5B5B5B"/><rect x="3" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="3" width="8" height="1" fill="#949494"/><rect x="12" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="16" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="17" y="3" width="2" height="1" fill="#949494"/><rect x="19" y="3" width="1" height="1" fill="#5B5B5B"/><rect x="3" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="4" width="1" height="1" fill="#949494"/><rect x="5" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="4" width="7" height="1" fill="#949494"/><rect x="13" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="15" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="16" y="4" width="2" height="1" fill="#949494"/><rect x="18" y="4" width="1" height="1" fill="#5B5B5B"/><rect x="2" y="5" width="3" height="1" fill="#5B5B5B"/><rect x="5" y="5" width="1" height="1" fill="#949494"/><rect x="6" y="5" width="1" height="1" fill="#2E2E2E"/><rect x="7" y="5" width="10" height="1" fill="#949494"/><rect x="17" y="5" width="1" height="1" fill="#5B5B5B"/><rect x="1" y="6" width="1" height="1" fill="#5B5B5B"/><rect x="2" y="6" width="2" height="1" fill="#C9C7C2"/><rect x="4" y="6" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="6" width="10" height="1" fill="#949494"/><rect x="16" y="6" width="1" height="1" fill="#5B5B5B"/><rect x="1" y="7" width="1" height="1" fill="#2E2E2E"/><rect x="2" y="7" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="7" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="7" width="10" height="1" fill="#949494"/><rect x="16" y="7" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="8" width="2" height="1" fill="#5B5B5B"/><rect x="6" y="8" width="10" height="1" fill="#949494"/><rect x="16" y="8" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="9" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="9" width="11" height="1" fill="#949494"/><rect x="17" y="9" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="10" width="1" height="1" fill="#5B5B5B"/><rect x="6" y="10" width="3" height="1" fill="#949494"/><rect x="9" y="10" width="2" height="1" fill="#C9C7C2"/><rect x="11" y="10" width="2" height="1" fill="#949494"/><rect x="13" y="10" width="1" height="1" fill="#C9C7C2"/><rect x="14" y="10" width="3" height="1" fill="#949494"/><rect x="17" y="10" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="11" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="11" width="13" height="1" fill="#949494"/><rect x="18" y="11" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="12" width="2" height="1" fill="#949494"/><rect x="7" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="11" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="12" y="12" width="2" height="1" fill="#949494"/><rect x="14" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="17" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="18" y="12" width="2" height="1" fill="#949494"/><rect x="20" y="12" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="5" y="13" width="2" height="1" fill="#949494"/><rect x="7" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="11" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="12" y="13" width="2" height="1" fill="#949494"/><rect x="14" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="17" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="18" y="13" width="2" height="1" fill="#949494"/><rect x="20" y="13" width="1" height="1" fill="#5B5B5B"/><rect x="4" y="14" width="3" height="1" fill="#5B5B5B"/><rect x="12" y="14" width="2" height="1" fill="#5B5B5B"/><rect x="18" y="14" width="3" height="1" fill="#5B5B5B"/></svg>',
  };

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
    el.style.height = Math.round(cfg.size * 18 / 22) + 'px';
    el.title = '拖我试试 🐩';
    el.innerHTML = '<div class="flip">' + SVG.sit + '</div>';
    wrap.appendChild(el);
    var flip = el.firstChild;

    var st = {
      x: cfg.x, y: cfg.y, pose: 'sit', dir: 1,
      dragging: false, stepTimer: null, walkFrames: null, timer: null
    };
    function apply() { el.style.left = st.x + 'px'; el.style.top = st.y + 'px'; }
    function setPose(p) {
      st.pose = p;
      flip.innerHTML = SVG[p];
      el.classList.toggle('walk', p === 'walk1' || p === 'walk2');
    }
    function setDir(d) { st.dir = d; el.style.setProperty('--dir', d); }
    function save() {
      saved[cfg.id] = { x: Math.round(st.x), y: Math.round(st.y) };
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    }
    function bounds() {
      return { maxX: window.innerWidth - cfg.size - 4, maxY: window.innerHeight - el.offsetHeight - 4 };
    }
    function stopWalk() {
      clearInterval(st.walkFrames); st.walkFrames = null;
    }
    function startWalk() {
      stopWalk();
      var f = 0;
      setPose('walk1');
        st.walkFrames = setInterval(function () {
          f = 1 - f;
          setPose(f ? 'walk2' : 'walk1');
        }, 180);
    }
    function decide() {
      if (st.dragging) { schedule(); return; }
      var r = Math.random();
      if (r < 0.42) {
        var b = bounds();
        var d = Math.random() < 0.5 ? -1 : 1;
        var nx = clamp(st.x + d * rand(22, 70), 4, b.maxX);
        if (Math.abs(nx - st.x) < 6) { d = -d; nx = clamp(st.x + d * rand(22, 70), 4, b.maxX); }
        setDir(-d);           // side-profile faces left at dir=1, moving right flips it
        startWalk();
        st.x = nx;            // walk stays on the same ground line (no vertical drift)
        apply();
        setTimeout(function () {
          stopWalk();
          setPose(Math.random() < 0.5 ? 'sit' : 'lie');
          save();
        }, 900);
      } else if (r < 0.72) {
        stopWalk(); setPose('sit');
      } else {
        stopWalk(); setPose('lie');
      }
      schedule();
    }
    function schedule() { clearTimeout(st.timer); st.timer = setTimeout(decide, rand(2400, 5200)); }

    var offX = 0, offY = 0;
    el.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      st.dragging = true;
      clearTimeout(st.timer); stopWalk();
      el.classList.add('dragging');
      var rect = el.getBoundingClientRect();
      offX = e.clientX - rect.left; offY = e.clientY - rect.top;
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
      setPose('sit');
      save();
      schedule();
    }
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', function () {
      var b = bounds();
      st.x = clamp(st.x, 0, b.maxX);
      st.y = clamp(st.y, 0, b.maxY);
      apply();
    });

    var p = saved[cfg.id];
    var b = bounds();
    st.x = p ? clamp(p.x, 0, b.maxX) : cfg.x;
    st.y = p ? clamp(p.y, 0, b.maxY) : cfg.y;
    apply();
    setDir(1);
    schedule();
  }

  // old small size becomes the big one; new small is smaller still
  var big = 60, small = 42;
  makePup({ id:'big', size:big, x:12, y:window.innerHeight - Math.round(big*18/22) - 10 });
  makePup({ id:'small', size:small, x:12 + big + 6, y:window.innerHeight - Math.round(small*18/22) - 8 });
})();

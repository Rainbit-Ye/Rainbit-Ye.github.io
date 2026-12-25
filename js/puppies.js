/* Two draggable grey teddies — theme A */
(function () {
  if (document.getElementById('pixel-pups')) return;

  var wrap = document.createElement('div');
  wrap.id = 'pixel-pups';
  document.body.appendChild(wrap);

  var KEY = 'pixel-pups-pos-v1';
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function height(size) { return Math.round(size * 49 / 60); }

  function makePup(cfg) {
    var el = document.createElement('div');
    el.className = 'pixel-puppy';
    el.style.width = cfg.size + 'px';
    el.style.height = height(cfg.size) + 'px';
    el.title = '拖我试试 🐩';
    var sprite = document.createElement('div');
    sprite.className = 'flip';
    el.appendChild(sprite);
    wrap.appendChild(el);

    var st = { x: cfg.x, y: cfg.y, dragging: false, walkFrames: null, walkEnd: null, timer: null };
    function apply() { el.style.left = st.x + 'px'; el.style.top = st.y + 'px'; }
    function setPose(p) { el.dataset.pose = p; }
    function setDir(d) { el.style.setProperty('--dir', d); }
    function save() {
      saved[cfg.id] = { x: Math.round(st.x), y: Math.round(st.y) };
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    }
    function bounds() {
      return { maxX: window.innerWidth - cfg.size - 4, maxY: window.innerHeight - el.offsetHeight - 4 };
    }
    function stopWalk() {
      clearTimeout(st.walkEnd);
      clearInterval(st.walkFrames);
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
      if (st.dragging) return;
      var r = Math.random();
      if (r < 0.42) {
        var b = bounds();
        var d = Math.random() < 0.5 ? -1 : 1;
        var nx = clamp(st.x + d * rand(22, 70), 4, b.maxX);
        if (Math.abs(nx - st.x) < 6) { d = -d; nx = clamp(st.x + d * rand(22, 70), 4, b.maxX); }
        setDir(-d);
        startWalk();
        st.x = nx;
        apply();
        st.walkEnd = setTimeout(function () {
          stopWalk();
          setPose(Math.random() < 0.5 ? 'sit' : 'lie');
          save();
        }, 900);
      } else {
        stopWalk();
        setPose(r < 0.72 ? 'sit' : 'lie');
      }
      schedule();
    }
    function schedule() { clearTimeout(st.timer); st.timer = setTimeout(decide, rand(2400, 5200)); }

    var offX = 0, offY = 0;
    el.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      var rect = el.getBoundingClientRect();
      st.dragging = true;
      clearTimeout(st.timer); stopWalk();
      el.classList.add('dragging');
      st.x = rect.left; st.y = rect.top;
      apply();
      setPose('sit');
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

    var p = saved[cfg.id] || cfg;
    var b = bounds();
    st.x = clamp(p.x, 0, b.maxX);
    st.y = clamp(p.y, 0, b.maxY);
    setPose('sit');
    apply();
    setDir(1);
    schedule();
  }

  var big = 60, small = 42;
  makePup({ id:'big', size:big, x:12, y:window.innerHeight - height(big) - 10 });
  makePup({ id:'small', size:small, x:12 + big + 6, y:window.innerHeight - height(small) - 8 });
})();

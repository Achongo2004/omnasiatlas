// OmnasiAtlas highlighter: highlights are saved only in this browser.
(function () {
  var key = 'oa-highlights:' + location.pathname.split('/').pop();
  var colours = { yellow: '#ffe45c', green: '#9be37a', blue: '#8fd3ff', pink: '#ffa8c8', orange: '#ffbd66', purple: '#d3b3ff', red: '#ff9b8f', teal: '#7fe3d4' };
  var saved = [], chosen = null;
  try { saved = JSON.parse(localStorage.getItem(key)) || []; } catch (e) {}
  function store() { try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {} }

  // All readable text on the page, in order (diagrams and the toolbar are skipped).
  function nodes() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, out = [];
    while ((n = w.nextNode()))
      if (!n.parentElement.closest('script,style,svg,#oa-bar')) out.push(n);
    return out;
  }
  function fullText() { return nodes().map(function (n) { return n.data; }).join(''); }

  // Colour the characters from start to end.
  function paint(h) {
    var pos = 0;
    nodes().forEach(function (n) {
      var len = n.data.length, a = Math.max(h.start - pos, 0), b = Math.min(h.end - pos, len);
      pos += len;
      if (a >= b || !n.data.slice(a, b).trim()) return;
      var part = a ? n.splitText(a) : n;
      if (b - a < part.data.length) part.splitText(b - a);
      var m = document.createElement('mark');
      m.style.background = colours[h.colour];
      m.dataset.id = h.id;
      part.parentNode.insertBefore(m, part);
      m.appendChild(part);
    });
  }
  function unpaint(id) {
    document.querySelectorAll('mark[data-id="' + id + '"]').forEach(function (m) {
      var p = m.parentNode;
      while (m.firstChild) p.insertBefore(m.firstChild, m);
      p.removeChild(m); p.normalize();
    });
  }

  var bar = document.createElement('div');
  bar.id = 'oa-bar';
  bar.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);display:none;flex-wrap:wrap;justify-content:center;width:max-content;max-width:94vw;box-sizing:border-box;gap:8px;background:#222;padding:10px 12px;border-radius:30px;z-index:99;white-space:nowrap';
  function button(label, bg, action) {
    var b = document.createElement('button');
    b.setAttribute('aria-label', label);
    b.textContent = bg ? '' : label;
    b.style.cssText = 'border:0;border-radius:20px;height:32px;min-width:32px;padding:0 ' + (bg ? '0' : '14px') + ';background:' + (bg || '#fff') + ';color:#000';
    b.onpointerdown = function (e) { e.preventDefault(); };
    b.onclick = action;
    bar.appendChild(b);
    return b;
  }
  function hide() { bar.style.display = 'none'; chosen = null; }
  var swatches = Object.keys(colours).map(function (c) {
    return button('Highlight ' + c, colours[c], function () {
      if (!chosen || chosen.id) return;
      var h = { id: String(Date.now()), start: chosen.start, end: chosen.end, text: chosen.text, colour: c };
      saved.push(h); store(); paint(h);
      getSelection().removeAllRanges(); hide();
    });
  });
  var remove = button('Remove', null, function () {
    if (!chosen || !chosen.id) return;
    unpaint(chosen.id);
    saved = saved.filter(function (h) { return h.id !== chosen.id; });
    store(); hide();
  });
  function show(removing) {
    bar.style.display = 'flex';
    swatches.forEach(function (s) { s.style.display = removing ? 'none' : ''; });
    remove.style.display = removing ? '' : 'none';
  }

  // Position of a selection edge, counted in characters from the top of the page.
  function offset(node, at) {
    var edge = document.createRange(), pos = 0;
    edge.setStart(node, at);
    nodes().forEach(function (n) {
      if (edge.comparePoint(n, n.data.length) <= 0) pos += n.data.length;
      else if (n === node) pos += at;
    });
    return pos;
  }
  document.addEventListener('selectionchange', function () {
    var s = getSelection();
    if (s.isCollapsed) { if (chosen && !chosen.id) hide(); return; }
    if (!document.body.contains(s.anchorNode)) return;
    var r = s.getRangeAt(0), start = offset(r.startContainer, r.startOffset), end = offset(r.endContainer, r.endOffset);
    if (end <= start) return;
    chosen = { start: start, end: end, text: fullText().slice(start, end) };
    show(false);
  });
  document.addEventListener('click', function (e) {
    if (bar.contains(e.target) || !getSelection().isCollapsed) return;
    var m = e.target.closest('mark[data-id]');
    if (m) { chosen = { id: m.dataset.id }; show(true); } else hide();
  });

  document.body.appendChild(bar);
  // Restore. If the notes were edited, look for the same words again.
  saved.forEach(function (h) {
    var t = fullText();
    if (t.slice(h.start, h.end) !== h.text) {
      var i = t.indexOf(h.text);
      if (i < 0) return;
      h.end = i + h.text.length; h.start = i;
    }
    paint(h);
  });
})();

// Jump to one passage: page.html#find=some words  (used by the quiz "Read the notes" links)
window.addEventListener('load', () => {
  const m = location.hash.match(/^#find=(.+)$/);
  if (!m) return;
  const want = decodeURIComponent(m[1]).toLowerCase();
  const hit = [...document.querySelectorAll('li,p,tr,.card')].find(e => e.textContent.toLowerCase().includes(want));
  if (!hit) return;
  hit.style.outline = '4px solid #3f5a1d';
  hit.style.background = '#fff3a8';
  setTimeout(() => hit.scrollIntoView({ block: 'center' }), 100);
});

// OmnasiAtlas "Ask AI": writes a ready-made question to paste into a free AI chat. No key, no cost.
(function () {
  function make(tag, css, text) {
    var el = document.createElement(tag);
    if (css) el.style.cssText = css;
    if (text) el.textContent = text;
    return el;
  }
  var btn = 'border:0;border-radius:20px;padding:10px 14px;font-size:.95rem;';
  var field = 'display:block;width:100%;box-sizing:border-box;margin:4px 0 10px;padding:10px;font-size:1rem;border:1px solid #777;border-radius:8px';
  var tab = make('button', btn + 'position:fixed;right:6px;top:calc(55% + 54px);width:44px;height:44px;padding:0;border-radius:50%;font-size:1.15rem;opacity:.85;color:#fff;z-index:98;background:#3f5a1d', '❓');
  tab.setAttribute('aria-label', 'Ask AI');
  tab.title = 'Ask AI';
  var panel = make('div', 'position:fixed;top:0;right:0;bottom:0;width:min(320px,88vw);box-sizing:border-box;padding:16px;overflow-y:auto;background:#f4f5e2;color:#000;box-shadow:-4px 0 12px rgba(0,0,0,.3);display:none;z-index:101;font-family:Arial,sans-serif;line-height:1.5');
  panel.id = 'oa-ask';
  var close = make('button', btn + 'float:right;background:#D5D8A8', 'Close');
  var text = make('textarea', field), own = make('textarea', field);
  text.rows = 4; own.rows = 3;
  text.placeholder = 'Select words in the lesson, or type the topic';
  own.placeholder = 'e.g. Why does CO2 build up?';
  var copy = make('button', btn + 'background:#3f5a1d;color:#fff', 'Copy my question');
  var note = make('p', 'margin:8px 0');
  var ready = make('textarea', field + ';display:none');
  ready.rows = 8; ready.readOnly = true;
  [close, make('h3', 'margin:4px 0 8px', 'Ask AI'),
   make('label', '', 'The part I do not understand'), text,
   make('label', '', 'My question (optional)'), own, copy, note, ready,
   make('p', 'margin:12px 0 4px', 'Then open an AI chat and paste:')
  ].forEach(function (el) { panel.appendChild(el); });
  [['Claude', 'https://claude.ai/new'], ['ChatGPT', 'https://chatgpt.com/'], ['Gemini', 'https://gemini.google.com/app']].forEach(function (a) {
    var l = make('a', 'display:block;padding:8px 0;color:#000', 'Open ' + a[0]);
    l.href = a[1]; l.target = '_blank'; l.rel = 'noopener';
    panel.appendChild(l);
  });
  panel.appendChild(make('p', 'font-size:.85rem;color:#444', 'AI can be wrong. Check answers against your lesson, Ross and Wilson or your tutor. Never type patient details.'));

  function question() {
    var q = 'I am a nursing student in Kenya, reading a lesson on "' + document.title.split('|')[0].trim() + '".\n' +
      'This is the part I do not understand: "' + text.value.trim() + '"\n';
    if (own.value.trim()) q += 'My question: ' + own.value.trim() + '\n';
    return q + 'Please explain it in simple words with one clinical example. Then ask me one question to check that I understood.';
  }
  copy.onclick = function () {
    if (!text.value.trim() && !own.value.trim()) { note.textContent = 'Type or select something first.'; return; }
    ready.value = question();
    ready.style.display = 'block';
    function done() { note.textContent = 'Copied. Now open a chat below and paste.'; }
    function byHand() {
      ready.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      if (ok) done(); else note.textContent = 'Press and hold the text below to copy it.';
    }
    if (navigator.clipboard) navigator.clipboard.writeText(ready.value).then(done, byHand); else byHand();
  };
  var picked = '';
  tab.onpointerdown = function (e) { e.preventDefault(); picked = String(getSelection()).trim(); };
  tab.onclick = function () {
    if (picked) { text.value = picked; own.value = ''; ready.style.display = 'none'; note.textContent = ''; }
    picked = '';
    getSelection().removeAllRanges();
    panel.style.display = 'block';
  };
  close.onclick = function () { panel.style.display = 'none'; };
  // Outside <body>, so the highlighter leaves it alone.
  document.documentElement.appendChild(tab);
  document.documentElement.appendChild(panel);
})();

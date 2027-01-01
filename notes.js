// OmnasiAtlas "New words" side box. Words are saved only in this browser, shared by all lessons.
(function () {
  var key = 'oa-words', words = [];
  try { words = JSON.parse(localStorage.getItem(key)) || []; } catch (e) {}
  function store() { try { localStorage.setItem(key, JSON.stringify(words)); return true; } catch (e) { return false; } }
  function make(tag, css, text) {
    var el = document.createElement(tag);
    if (css) el.style.cssText = css;
    if (text) el.textContent = text;
    return el;
  }
  var btn = 'border:0;border-radius:20px;padding:10px 14px;font-size:.95rem;';
  var tab = make('button', btn + 'position:fixed;right:6px;top:55%;width:44px;height:44px;padding:0;border-radius:50%;font-size:1.15rem;opacity:.85;color:#fff;z-index:98;background:#222');
  var panel = make('div', 'position:fixed;top:0;right:0;bottom:0;width:min(320px,88vw);box-sizing:border-box;padding:16px;overflow-y:auto;background:#f4f5e2;color:#000;box-shadow:-4px 0 12px rgba(0,0,0,.3);display:none;z-index:100;font-family:Arial,sans-serif;line-height:1.5');
  panel.id = 'oa-notes';
  var close = make('button', btn + 'float:right;background:#D5D8A8', 'Close');
  var field = 'display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:10px;font-size:1rem;border:1px solid #777;border-radius:8px';
  var word = make('input', field), meaning = make('textarea', field), note = make('p', 'color:#a00;margin:6px 0');
  word.placeholder = 'New word';
  meaning.placeholder = 'What it means, in your own words';
  meaning.rows = 3;
  var save = make('button', btn + 'background:#3f5a1d;color:#fff', 'Save word');
  var list = make('div');
  var share = make('button', btn + 'background:#D5D8A8;margin:0 0 10px', 'Share or copy my list');
  var hint = make('p', 'font-size:.85rem;color:#444;margin:0 0 8px', 'Saved on this phone or computer only. Share the list to keep a copy.');
  var copyBox = make('textarea', field + ';display:none');
  copyBox.rows = 6; copyBox.readOnly = true;
  share.onclick = function () {
    if (!words.length) { note.textContent = 'No words saved yet.'; return; }
    var text = 'My new words (OmnasiAtlas)\n\n' + words.map(function (w) { return w.word + (w.meaning ? ': ' + w.meaning : ''); }).join('\n');
    function byHand() { copyBox.value = text; copyBox.style.display = 'block'; copyBox.select(); note.textContent = 'Press and hold the text to copy it.'; }
    if (navigator.share) navigator.share({ text: text }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { note.textContent = 'List copied.'; }, byHand);
    else byHand();
  };
  // Used by the dictionary box (dict.js).
  window.oaAddWord = function (w, m) {
    try { words = JSON.parse(localStorage.getItem(key)) || words; } catch (e) {}
    if (words.some(function (x) { return x.word.toLowerCase() === w.toLowerCase(); })) return 'Already saved ✓';
    words.push({ id: String(Date.now()), word: w, meaning: m, from: document.title.split('|')[0].trim() });
    var ok = store(); draw();
    return ok ? 'Saved ✓' : 'Could not save';
  };
  [close, make('h3', 'margin:4px 0 8px', 'My new words'), hint, share, copyBox, word, meaning, save, note, list].forEach(function (el) { panel.appendChild(el); });

  function draw() {
    tab.textContent = '📝';
    tab.setAttribute('aria-label', 'New words (' + words.length + ')');
    tab.title = 'New words';
    if (words.length) tab.appendChild(make('span', 'position:absolute;top:-4px;right:-2px;background:#D5D8A8;color:#000;border-radius:10px;padding:0 5px;font-size:.7rem', String(words.length)));
    list.textContent = '';
    words.slice().reverse().forEach(function (w) {
      var box = make('div', 'border-top:1px solid #999;padding:8px 0;overflow-wrap:break-word');
      box.appendChild(make('b', '', w.word));
      if (w.meaning) box.appendChild(make('div', '', w.meaning));
      box.appendChild(make('small', 'color:#555;display:block', 'From: ' + w.from));
      var del = make('button', 'border:0;background:none;text-decoration:underline;padding:4px 0', 'Delete');
      del.onclick = function () {
        if (!confirm('Delete "' + w.word + '"?')) return;
        words = words.filter(function (x) { return x.id !== w.id; }); store(); draw();
      };
      box.appendChild(del);
      list.appendChild(box);
    });
  }
  // If a word is selected on the page, it is filled in for you.
  var picked = '';
  tab.onpointerdown = function (e) { e.preventDefault(); picked = String(getSelection()).trim(); };
  tab.onclick = function () {
    if (picked && picked.length <= 60) word.value = picked;
    picked = '';
    getSelection().removeAllRanges();
    panel.style.display = 'block'; tab.style.display = 'none';
  };
  close.onclick = function () { panel.style.display = 'none'; tab.style.display = ''; };
  save.onclick = function () {
    if (!word.value.trim()) { note.textContent = 'Type the word first.'; return; }
    words.push({ id: String(Date.now()), word: word.value.trim(), meaning: meaning.value.trim(), from: document.title.split('|')[0].trim() });
    note.textContent = store() ? '' : 'This browser would not save the word.';
    word.value = meaning.value = '';
    draw();
  };
  // Outside <body>, so the highlighter leaves it alone.
  document.documentElement.appendChild(tab);
  document.documentElement.appendChild(panel);
  draw();
  var dict = document.createElement('script');
  dict.src = 'dict.js';
  document.body.appendChild(dict);
})();
// Also load the Flag box and the Listen button on every lesson page.
['flag.js', 'listen.js'].forEach(function (src) {
  var s = document.createElement('script');
  s.src = src;
  document.body.appendChild(s);
});

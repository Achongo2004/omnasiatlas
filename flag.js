// OmnasiAtlas "Flag" box: note anything questionable while reading. Each flag is kept in this browser and sent to the review sheet.
(function () {
  var key = 'oa-flags', flags = [];
  function load() { try { flags = JSON.parse(localStorage.getItem(key)) || []; } catch (e) {} }
  function store() { try { localStorage.setItem(key, JSON.stringify(flags)); return true; } catch (e) { return false; } }
  function make(tag, css, text) {
    var el = document.createElement(tag);
    if (css) el.style.cssText = css;
    if (text) el.textContent = text;
    return el;
  }
  var sheet = 'https://script.google.com/macros/s/AKfycbwjxj6vyVPZE68O3wd42eOWF1gekmXgciVjwkfVh5cGBlvSRFIy18D2K1_-yT52OAw/exec', sending = {};
  function who() { try { return localStorage.getItem('oa-flag-name') || ''; } catch (e) { return ''; } }
  // Send every flag that has not reached the sheet yet. Anything that fails is tried again next time.
  function post() {
    load();
    flags.filter(function (f) { return !f.sent && !sending[f.id]; }).forEach(function (f) {
      sending[f.id] = true;
      fetch(sheet, { method: 'POST', keepalive: true, body: new URLSearchParams({ name: who(), page: f.page, title: f.title, quote: f.quote, note: f.note }) })
        .then(function (res) {
          if (!res.ok) throw new Error(res.status);
          return res.text();
        })
        .then(function (reply) {
          // The script answers "ok" only when the row is really in the sheet.
          if (reply.trim() !== 'ok') throw new Error('not saved');
          load(); flags.forEach(function (x) { if (x.id === f.id) x.sent = true; }); store(); draw();
          msg.textContent = 'Sent to the review sheet ✓';
        })
        .catch(function () { msg.textContent = 'Saved here. Not sent yet; it will try again when you are online.'; })
        .then(function () { delete sending[f.id]; });
    });
  }
  var page = location.pathname.split('/').pop() || 'index.html';
  var title = document.title.split('|')[0].trim();
  var btn = 'border:0;border-radius:20px;padding:10px 14px;font-size:.95rem;';
  var field = 'display:block;width:100%;box-sizing:border-box;margin:4px 0 10px;padding:10px;font-size:1rem;border:1px solid #777;border-radius:8px';
  var tab = make('button', btn + 'position:fixed;right:6px;top:calc(55% - 54px);width:44px;height:44px;padding:0;border-radius:50%;font-size:1.15rem;opacity:.85;color:#fff;z-index:98;background:#8a2b1d');
  tab.id = 'oa-flag-tab';
  var panel = make('div', 'position:fixed;top:0;right:0;bottom:0;width:min(320px,88vw);box-sizing:border-box;padding:16px;overflow-y:auto;background:#f4f5e2;color:#000;box-shadow:-4px 0 12px rgba(0,0,0,.3);display:none;z-index:102;font-family:Arial,sans-serif;line-height:1.5');
  panel.id = 'oa-flag';
  var close = make('button', btn + 'float:right;background:#D5D8A8', 'Close');
  var quote = make('textarea', field), note = make('textarea', field);
  quote.rows = 2; note.rows = 4;
  quote.placeholder = 'Select words on the page first, or type them';
  note.placeholder = 'What is unclear or looks wrong?';
  var name = make('input', field);
  name.placeholder = 'Your first name';
  name.value = who();
  name.onchange = function () { try { localStorage.setItem('oa-flag-name', name.value.trim()); } catch (e) {} };
  var save = make('button', btn + 'background:#3f5a1d;color:#fff', 'Save flag');
  var msg = make('p', 'color:#8a2b1d;margin:6px 0');
  var send = make('button', btn + 'background:#D5D8A8;margin:0 0 6px', 'Share or copy all flags');
  var copyBox = make('textarea', field + ';display:none');
  copyBox.rows = 8; copyBox.readOnly = true;
  var list = make('div');
  var clear = make('button', btn + 'background:#fff;color:#8a2b1d;border:1px solid #8a2b1d;margin:8px 0', 'Clear all flags');
  [close, make('h3', 'margin:4px 0 8px', '🚩 Flag'),
   make('label', '', 'The part (optional)'), quote, make('label', '', 'My question or comment'), note, make('label', '', 'Your name (optional)'), name, save, msg,
   make('h4', 'margin:14px 0 6px', 'All my flags'), send, copyBox,
   make('p', 'font-size:.85rem;color:#444;margin:0', 'Flags go to the OmnasiAtlas review sheet. Do not type patient details.'), clear, list
  ].forEach(function (el) { panel.appendChild(el); });

  function draw() {
    tab.textContent = '🚩';
    tab.title = 'Flag';
    tab.setAttribute('aria-label', 'Flag (' + flags.length + ')');
    if (flags.length) tab.appendChild(make('span', 'position:absolute;top:-4px;right:-2px;background:#D5D8A8;color:#000;border-radius:10px;padding:0 5px;font-size:.7rem', String(flags.length)));
    list.textContent = '';
    clear.style.display = flags.length ? '' : 'none';
    flags.slice().reverse().forEach(function (f) {
      var box = make('div', 'border-top:1px solid #999;padding:8px 0;overflow-wrap:break-word');
      var link = make('a', 'color:#000;font-weight:bold', f.title);
      link.href = f.page;
      box.appendChild(link);
      if (f.quote) box.appendChild(make('div', 'font-style:italic', '“' + f.quote + '”'));
      box.appendChild(make('div', '', f.note));
      box.appendChild(make('small', 'color:#555;display:block', f.sent ? 'Sent ✓' : 'Waiting to send'));
      var del = make('button', 'border:0;background:none;text-decoration:underline;padding:4px 0', 'Delete');
      del.onclick = function () {
        if (!confirm('Delete this flag from this device? A sent flag stays in the sheet.')) return;
        load(); flags = flags.filter(function (x) { return x.id !== f.id; }); store(); draw();
      };
      box.appendChild(del);
      list.appendChild(box);
    });
  }
  function asText() {
    return 'My OmnasiAtlas flags\n\n' + flags.map(function (f, i) {
      return (i + 1) + '. ' + f.title + ' (' + f.page + ')' + (f.quote ? '\n   Part: "' + f.quote + '"' : '') + '\n   Flag: ' + f.note;
    }).join('\n\n');
  }
  save.onclick = function () {
    if (!note.value.trim()) { msg.textContent = 'Write your question first.'; return; }
    load();
    flags.push({ id: String(Date.now()), page: page, title: title, quote: quote.value.trim(), note: note.value.trim() });
    var ok = store();
    msg.textContent = ok ? 'Saved. Sending…' : 'This browser would not save it. Use Send or copy now.';
    if (ok) quote.value = note.value = '';
    draw();
    if (ok) post();
  };
  send.onclick = function () {
    load(); draw();
    if (!flags.length) { msg.textContent = 'No flags yet.'; return; }
    var text = asText();
    function byHand() { copyBox.value = text; copyBox.style.display = 'block'; copyBox.select(); msg.textContent = 'Press and hold the text to copy it.'; }
    if (navigator.share) navigator.share({ text: text }).catch(function (e) { if (e.name !== 'AbortError') byHand(); });
    else if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { msg.textContent = 'Flags copied.'; }, byHand);
    else byHand();
  };
  clear.onclick = function () {
    load();
    var waiting = flags.filter(function (f) { return !f.sent; }).length;
    var ask = 'Clear all ' + flags.length + ' flags from this device? Sent flags stay in the sheet.';
    if (waiting) ask += ' ' + waiting + ' not sent yet will be lost.';
    if (!confirm(ask)) return;
    flags = []; store(); draw(); copyBox.style.display = 'none'; msg.textContent = 'All flags cleared from this device.';
  };
  var picked = '';
  tab.onpointerdown = function (e) { e.preventDefault(); picked = String(getSelection()).trim(); };
  tab.onclick = function () {
    if (picked) quote.value = picked.slice(0, 300);
    picked = '';
    getSelection().removeAllRanges();
    load(); draw(); msg.textContent = '';
    panel.style.display = 'block';
  };
  close.onclick = function () { panel.style.display = 'none'; };
  // Outside <body>, so the highlighter leaves it alone.
  document.documentElement.appendChild(tab);
  document.documentElement.appendChild(panel);
  load(); draw(); post();
  window.addEventListener('online', post);
})();

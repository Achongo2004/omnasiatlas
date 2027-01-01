// OmnasiAtlas "Listen": reads the lesson aloud with the voice built into the phone or computer.
(function () {
  function make(tag, css, text) {
    var el = document.createElement(tag);
    if (css) el.style.cssText = css;
    if (text) el.textContent = text;
    return el;
  }
  var synth = window.speechSynthesis;
  var pick = 'h1,h2,h3,h4,p,li,tr,div';
  var parts = [], at = 0, playing = false, run = 0;
  var btn = 'border:0;border-radius:20px;padding:10px 12px;font-size:.95rem;background:#D5D8A8;color:#000;';
  var tab = make('button', 'border:0;position:fixed;right:6px;top:calc(55% - 108px);width:44px;height:44px;padding:0;border-radius:50%;font-size:1.15rem;opacity:.85;color:#fff;z-index:98;background:#1d4f6e', '🔊');
  tab.id = 'oa-listen-tab';
  tab.title = 'Listen';
  tab.setAttribute('aria-label', 'Listen');
  var bar = make('div', 'position:fixed;left:0;right:0;bottom:0;display:none;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;padding:10px;background:#222;color:#fff;z-index:99;font-family:Arial,sans-serif');
  bar.id = 'oa-listen';
  var back = make('button', btn, '⏮ Back'), play = make('button', btn, '⏸ Pause'), next = make('button', btn, 'Next ⏭');
  var speed = make('select', btn), stop = make('button', btn, '✕ Stop');
  speed.setAttribute('aria-label', 'Reading speed');
  [['0.8', 'Slow'], ['1', 'Normal'], ['1.25', 'Faster'], ['1.5', 'Fast']].forEach(function (s) {
    var o = make('option', '', s[1]); o.value = s[0]; speed.appendChild(o);
  });
  try { speed.value = localStorage.getItem('oa-speed') || '1'; } catch (e) {}
  if (!speed.value) speed.value = '1';
  var msg = make('div', 'width:100%;text-align:center;font-size:.85rem');
  [back, play, next, speed, stop, msg].forEach(function (el) { bar.appendChild(el); });

  function collect() {
    return [].filter.call(document.body.querySelectorAll(pick), function (el) {
      var t = el.textContent.trim();
      return t && t.charAt(0) !== '←' && !el.querySelector(pick) && el.getClientRects().length;
    });
  }
  function words(el) {
    if (el.tagName !== 'TR') return el.innerText.replace(/\s*\n\s*/g, '. ');
    return [].map.call(el.cells, function (c) { return c.innerText.trim(); }).filter(Boolean).join('. ');
  }
  // Long passages are cut into sentences, because some phones stop midway through long ones.
  function sentences(text) {
    var out = [], cur = '';
    (text.match(/[^.!?;]+[.!?;]*\s*/g) || [text]).forEach(function (s) {
      if (cur && (cur + s).length > 180) { out.push(cur); cur = ''; }
      cur += s;
    });
    if (cur.trim()) out.push(cur);
    return out;
  }
  function mark(el) {
    parts.forEach(function (p) { p.style.outline = ''; });
    if (el) { el.style.outline = '3px solid #e0a100'; el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  }
  function halt() { run++; synth.cancel(); }
  function read() {
    halt();
    if (at >= parts.length) { quit(); return; }
    var mine = run, el = parts[at], list = sentences(words(el)), i = 0;
    playing = true; play.textContent = '⏸ Pause';
    mark(el);
    (function say() {
      if (mine !== run) return;
      if (i >= list.length) { at++; read(); return; }
      var u = new SpeechSynthesisUtterance(list[i++]);
      u.lang = 'en-GB';
      u.rate = Number(speed.value);
      u.onend = say;
      u.onerror = function (e) {
        if (mine !== run) return;
        pause(); msg.textContent = 'The voice stopped (' + (e.error || 'error') + '). Press Play, or try Chrome.';
      };
      synth.speak(u);
    })();
  }
  function pause() { halt(); playing = false; play.textContent = '▶ Play'; }
  function quit() { pause(); mark(null); bar.style.display = 'none'; tab.style.display = ''; document.documentElement.style.paddingBottom = ''; }

  tab.onclick = function () {
    bar.style.display = 'flex'; tab.style.display = 'none';
    document.documentElement.style.paddingBottom = '130px';
    if (!synth) { msg.textContent = 'This browser cannot read aloud. Open the page in Chrome.'; return; }
    msg.textContent = 'Tap any line to read from there.';
    parts = collect();
    // Start with the first passage on the screen.
    at = 0;
    while (at < parts.length - 1 && parts[at].getBoundingClientRect().top < 0) at++;
    read();
  };
  play.onclick = function () { if (!synth) return; msg.textContent = ''; if (playing) pause(); else read(); };
  next.onclick = function () { if (!synth) return; at = Math.min(at + 1, parts.length - 1); read(); };
  back.onclick = function () { if (!synth) return; at = Math.max(at - 1, 0); read(); };
  stop.onclick = function () { if (synth) quit(); else { bar.style.display = 'none'; tab.style.display = ''; } };
  speed.onchange = function () {
    try { localStorage.setItem('oa-speed', speed.value); } catch (e) {}
    if (playing) read();
  };
  document.body.addEventListener('click', function (e) {
    if (bar.style.display === 'none' || !synth || e.target.closest('a,button,input,textarea,select') || String(getSelection())) return;
    var el = e.target.closest(pick), i = parts.indexOf(el);
    if (i >= 0) { at = i; read(); }
  });
  window.addEventListener('pagehide', function () { if (synth) synth.cancel(); });
  document.documentElement.appendChild(tab);
  document.documentElement.appendChild(bar);
})();

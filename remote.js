// Copyright (c) 2026 Balázs Róth. Minden jog fenntartva. All rights reserved.
/*
  Holo Asztal távirányító: ezt a fájlt kell betölteni a diákat mutató oldalon.

  Beillesztés (például a rothbalazs.hu oldalba):
    <script src="https://balazsroth.github.io/holo-asztal/remote.js" defer></script>

  Használat:
    HoloRemote.start()   megjelenít egy kódot a jobb alsó sarokban, és várja a Holo Asztalt
    HoloRemote.stop()    bontja a kapcsolatot és eltünteti a kódot
    Shift + H            bármikor ki-be kapcsolja (ha nincs bekötve a start())

  Amit a Holo Asztal küld, azt billentyűleütésként adja tovább a lapnak:
    next  -> ArrowRight     prev  -> ArrowLeft     first -> Home     last -> End
  Ha a diák nem a nyilakra reagálnak, iratkozz fel közvetlenül:
    window.addEventListener('holo-remote', e => { if (e.detail.cmd === 'next') kovetkezoDia() })
*/
(function () {
  if (window.HoloRemote) return;
  var SB_URL = 'https://tuqrsvcduyeeuxhqrgcs.supabase.co';
  var SB_KEY = 'sb_publishable_2skOUSLCLPyEQ7V-neEgqg_0wVJJIi3';
  var LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
  var KEYS = { next: 'ArrowRight', prev: 'ArrowLeft', first: 'Home', last: 'End' };
  var client = null, channel = null, badge = null, code = null, connected = false;

  function loadLib() {
    return new Promise(function (res, rej) {
      if (window.supabase && window.supabase.createClient) return res();
      var s = document.createElement('script');
      s.src = LIB; s.onload = function () { res(); }; s.onerror = function () { rej(new Error('A Supabase k\u00f6nyvt\u00e1r nem t\u00f6lt\u0151d\u00f6tt be')); };
      document.head.appendChild(s);
    });
  }
  function newCode() {
    try { var c = sessionStorage.getItem('holo-remote-code'); if (c) return c; } catch (e) {}
    var n = String(Math.floor(10000 + Math.random() * 90000));
    try { sessionStorage.setItem('holo-remote-code', n); } catch (e) {}
    return n;
  }
  function draw(state) {
    if (!badge) {
      badge = document.createElement('div');
      badge.setAttribute('role', 'status');
      badge.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:2147483647;font:600 14px/1.3 system-ui,sans-serif;' +
        'padding:10px 14px;border-radius:12px;background:rgba(2,8,14,.88);color:#e8fdff;border:1px solid #41f0ff;' +
        'box-shadow:0 0 18px rgba(65,240,255,.35);pointer-events:none;transition:opacity .3s';
      document.body.appendChild(badge);
    }
    badge.textContent = state === 'on' ? 'Holo Asztal: kapcsol\u00f3dva' : state === 'err' ? 'Holo Asztal: nincs kapcsolat' : 'Holo Asztal k\u00f3d: ' + code;
    badge.style.borderColor = state === 'on' ? '#9dff6a' : state === 'err' ? '#ff6b6b' : '#41f0ff';
    badge.style.opacity = state === 'on' ? '.55' : '1';
  }
  function fire(cmd) {
    window.dispatchEvent(new CustomEvent('holo-remote', { detail: { cmd: cmd } }));
    var key = KEYS[cmd];
    if (!key) return;
    var target = document.activeElement && document.activeElement !== document.body ? document.activeElement : document;
    ['keydown', 'keyup'].forEach(function (type) {
      target.dispatchEvent(new KeyboardEvent(type, { key: key, code: key, bubbles: true, cancelable: true }));
    });
  }
  function reply(ev, payload) {
    if (channel) channel.send({ type: 'broadcast', event: ev, payload: payload || {} });
  }
  async function start() {
    if (channel) return code;
    code = newCode(); draw('wait');
    try {
      await loadLib();
      client = client || window.supabase.createClient(SB_URL, SB_KEY);
      channel = client.channel('holo-slides-' + code, { config: { broadcast: { self: false } } });
      channel
        .on('broadcast', { event: 'cmd' }, function (m) {
          var cmd = m.payload && m.payload.c;
          if (cmd === 'ping') { connected = true; draw('on'); reply('pong', { title: document.title }); return; }
          if (cmd === 'bye') { connected = false; draw('wait'); return; }
          fire(cmd);
          reply('ack', { c: cmd });
        })
        .subscribe(function (status) {
          if (status === 'SUBSCRIBED') { draw(connected ? 'on' : 'wait'); reply('pong', { title: document.title }); }
          else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') draw('err');
        });
    } catch (e) { console.error(e); draw('err'); }
    return code;
  }
  function stop() {
    if (channel) { reply('pong', { closed: true }); client.removeChannel(channel); }
    channel = null; connected = false;
    if (badge) { badge.remove(); badge = null; }
  }
  window.HoloRemote = { start: start, stop: stop, get code() { return code; } };
  document.addEventListener('keydown', function (e) {
    if (e.shiftKey && (e.key === 'H' || e.key === 'h') && !/^(INPUT|TEXTAREA)$/.test((e.target && e.target.tagName) || '') && !(e.target && e.target.isContentEditable)) {
      channel ? stop() : start();
    }
  });
})();

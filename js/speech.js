/* Voice layer.
   Published as a Claude artifact: uses the platform's `dictation`, `tts` and `sample` capabilities.
   Opened locally (file:// or a local server): uses the browser's Web Speech API
   (SpeechRecognition works in Chrome and Edge; speechSynthesis almost everywhere). */
window.Speech = (() => {
  const host = typeof window.claude?.use === 'function';
  const NativeSR = !host && (window.SpeechRecognition || window.webkitSpeechRecognition);
  const subs = new Set();
  const changed = () => subs.forEach(f => { try { f(); } catch (e) { console.error(e); } });

  let tts = null, dict = null, ask = null;
  let cur = null, rec = null, denied = false;

  if (host) {
    window.claude.use('tts').then(t => { tts = t; changed(); }, () => {});
    window.claude.use('dictation').then(d => {
      dict = d;
      if (d) {
        d.onPartial(({ text }) => cur?.partial?.(text));
        d.onFinal(({ text }) => cur?.final?.(text));
        d.onState(({ state, reason }) => {
          if (state === 'idle') { const h = cur; cur = null; h?.end?.(reason); }
          else cur?.state?.(state);
        });
      }
      changed();
    }, () => {});
    window.claude.use('sample').then(s => { ask = s; changed(); }, () => {});
  }

  /* ---- speaking ---- */
  let voice = null, voicePl = null;
  const pick = () => {
    const all = speechSynthesis.getVoices();
    const vs = all.filter(v => /^en[-_]/i.test(v.lang));
    voice = vs.find(v => /natural/i.test(v.name) && /GB/i.test(v.lang))
      || vs.find(v => /natural/i.test(v.name))
      || vs.find(v => /google uk english/i.test(v.name))
      || vs.find(v => /GB/i.test(v.lang))
      || vs.find(v => /US/i.test(v.lang)) || vs[0] || null;
    const pl = all.filter(v => /^pl/i.test(v.lang));
    voicePl = pl.find(v => /natural/i.test(v.name)) || pl.find(v => /google/i.test(v.name)) || pl[0] || null;
    changed();
  };
  if ('speechSynthesis' in window) { pick(); speechSynthesis.onvoiceschanged = pick; }

  function nativeSpeak(parts, slow, lang) {
    if (!('speechSynthesis' in window)) return Promise.resolve();
    speechSynthesis.cancel();
    const v = lang === 'pl' ? voicePl : voice;
    return new Promise(res => {
      let i = 0;
      const next = () => {
        if (i >= parts.length) return res();
        const u = new SpeechSynthesisUtterance(parts[i++]);
        if (v) u.voice = v;
        u.lang = v?.lang || (lang === 'pl' ? 'pl-PL' : 'en-GB');
        u.rate = slow ? 0.72 : 0.95;
        u.onend = next; u.onerror = () => res();
        speechSynthesis.speak(u);
      };
      next();
    });
  }

  function speak(text, { slow = false, lang = 'en' } = {}) {
    const parts = (Array.isArray(text) ? text : [text]).filter(Boolean);
    if (tts) {
      return tts.speak(parts.map(t => ({ text: t, language: lang, rate: slow ? 0.72 : 1 })))
        .catch(e => {
          if (e?.code === 'not_granted') { tts = null; changed(); return nativeSpeak(parts, slow, lang); }
          if (e?.code === 'busy') return;
        });
    }
    return nativeSpeak(parts, slow, lang);
  }
  function stopSpeaking() {
    try { tts?.stop(); } catch (e) {}
    try { speechSynthesis.cancel(); } catch (e) {}
  }

  /* ---- listening ---- */
  // Call straight from a click handler. h: {partial, final, end, error, long}
  function listen(h) {
    if (cur) { const old = cur; cur = null; old.end?.('replaced'); }
    if (dict && !denied) {
      cur = h;
      dict.start().catch(e => {
        if (e?.code === 'not_granted') { denied = true; changed(); }
        if (cur === h) { cur = null; h.error?.(e?.code || 'error'); h.end?.('error'); }
      });
      return true;
    }
    if (NativeSR && !denied) {
      const r = new NativeSR();
      r.lang = h.lang || 'en-GB'; r.interimResults = true; r.continuous = !!h.long; r.maxAlternatives = 1;
      r.onresult = e => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const x = e.results[i];
          if (x.isFinal) h.final?.(x[0].transcript); else interim += x[0].transcript;
        }
        h.partial?.(interim);
      };
      r.onerror = e => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { denied = true; changed(); }
        h.error?.(e.error);
      };
      r.onend = () => { if (cur === h) { cur = null; rec = null; h.end?.('stopped'); } };
      cur = h; rec = r;
      try { r.start(); } catch (err) { cur = null; rec = null; h.end?.('error'); return false; }
      return true;
    }
    return false;
  }
  function stopListening() {
    if (!cur) return;
    if (dict && !rec) dict.stop().catch(() => {});
    if (rec) { try { rec.stop(); } catch (e) {} }
  }
  function stopAll() {
    stopSpeaking();
    if (cur) { const h = cur; stopListening(); cur = null; h.end?.('left'); }
  }

  return {
    speak, stopSpeaking, listen, stopListening, stopAll,
    canListen: () => !denied && (!!dict || !!NativeSR),
    canSpeak: () => !!tts || 'speechSynthesis' in window,
    listening: () => !!cur,
    ask: () => ask,
    mode: () => host ? (dict ? 'Claude dictation' : 'not available here') : (NativeSR ? 'browser speech recognition' : 'not supported in this browser'),
    voiceName: () => tts ? 'Claude voice' : (voice ? voice.name : 'browser voice'),
    hasPolishVoice: () => !!tts || !!voicePl,
    host,
    onChange: f => subs.add(f)
  };
})();

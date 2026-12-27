/* --- ZVUKY (Web Audio API) --- */
let AC = null;
function beep(freq = 780, dur = 0.12, type = 'sine') {
  if (!cfg.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.11, AC.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + dur);
    o.connect(g).connect(AC.destination);
    o.start(); o.stop(AC.currentTime + dur);
  } catch (e) {}
}
function chime() { beep(880, 0.1); setTimeout(() => beep(1320, 0.18), 70); }

let msgTimer = null;
function say(text) {
  const el = $('msg');
  el.textContent = text; el.hidden = false;
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

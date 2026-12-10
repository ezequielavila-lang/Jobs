(() => {
  const SOUND_KEY = 'chill-zone-pop-sound';
  const toggle = document.getElementById('gameSound');
  let soundOn = true;
  let audio = null;

  try {
    soundOn = localStorage.getItem(SOUND_KEY) !== 'off';
  } catch {}

  function paintToggle() {
    if (!toggle) return;
    toggle.setAttribute('aria-pressed', String(soundOn));
    toggle.textContent = soundOn ? '🔊 Pop sound on' : '🔇 Pop sound off';
  }

  function playPop() {
    if (!soundOn) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;

    try {
      audio ||= new Audio();
      if (audio.state === 'suspended') audio.resume().catch(() => {});
      const now = audio.currentTime;

      const body = audio.createOscillator();
      const bodyGain = audio.createGain();
      body.type = 'sine';
      body.frequency.setValueAtTime(480, now);
      body.frequency.exponentialRampToValueAtTime(155, now + 0.115);
      bodyGain.gain.setValueAtTime(0.0001, now);
      bodyGain.gain.exponentialRampToValueAtTime(0.14, now + 0.008);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      body.connect(bodyGain).connect(audio.destination);
      body.start(now);
      body.stop(now + 0.14);

      const sparkle = audio.createOscillator();
      const sparkleGain = audio.createGain();
      sparkle.type = 'triangle';
      sparkle.frequency.setValueAtTime(920, now);
      sparkle.frequency.exponentialRampToValueAtTime(360, now + 0.065);
      sparkleGain.gain.setValueAtTime(0.0001, now);
      sparkleGain.gain.exponentialRampToValueAtTime(0.035, now + 0.004);
      sparkleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
      sparkle.connect(sparkleGain).connect(audio.destination);
      sparkle.start(now);
      sparkle.stop(now + 0.08);
    } catch {
      // If Web Audio is unavailable, the game still works silently.
    }
  }

  toggle?.addEventListener('click', () => {
    soundOn = !soundOn;
    try { localStorage.setItem(SOUND_KEY, soundOn ? 'on' : 'off'); } catch {}
    paintToggle();
  });

  document.addEventListener('click', event => {
    const bubble = event.target.closest?.('.game-bubble');
    const pauseButton = document.getElementById('gamePause');
    if (bubble && pauseButton && !pauseButton.disabled && pauseButton.textContent.trim() === 'Pause') playPop();
  });

  paintToggle();
})();
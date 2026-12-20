// About page: plays the 4 'Small details' steps one after another like short videos.
// To use a real video later, put a <video autoplay muted loop playsinline> in place of an <img> inside .sd-clip.
(() => {
  const player = document.querySelector('.sd-player');
  if (!player) return;
  const clips = [...player.querySelectorAll('.sd-clip')];
  const bars = [...player.querySelectorAll('.sd-bars span')];
  const steps = [...document.querySelectorAll('.sd-step')];
  const cap = player.querySelector('.sd-caption');
  const toggle = player.querySelector('.sd-toggle');
  const DURATION = 7000;
  let current = 0, timer = null, started = 0, remaining = DURATION, paused = false;

  const show = (i) => {
    current = (i + clips.length) % clips.length;
    clips.forEach((c, n) => {
      c.classList.toggle('is-active', n === current);
      const img = c.querySelector('img'); img.style.animation = 'none'; img.offsetHeight; img.style.animation = '';
    });
    bars.forEach((b, n) => {
      b.className = n < current ? 'done' : '';
      const fill = b.querySelector('i'); fill.style.animation = 'none'; fill.offsetHeight; fill.style.animation = '';
    });
    bars[current].className = 'run';
    steps.forEach((s, n) => s.classList.toggle('is-active', n === current));
    const s = steps[current];
    cap.querySelector('.num').textContent = s.querySelector('.num').textContent;
    cap.querySelector('.sd-cap-title').textContent = s.querySelector('h3').textContent;
    const p = cap.querySelector('p'); p.textContent = s.querySelector('p').textContent;
    p.style.animation = 'none'; p.offsetHeight; p.style.animation = '';
    remaining = DURATION;
    schedule();
  };
  const schedule = () => {
    clearTimeout(timer);
    if (paused) return;
    started = Date.now();
    timer = setTimeout(() => show(current + 1), remaining);
  };
  const setPaused = (value) => {
    paused = value;
    player.classList.toggle('paused', paused);
    toggle.textContent = paused ? '▶' : '❚❚';
    toggle.setAttribute('aria-label', paused ? 'Play' : 'Pause');
    if (paused) { clearTimeout(timer); remaining -= Date.now() - started; } else schedule();
  };

  steps.forEach((s, n) => s.addEventListener('click', () => { if (n === current) setPaused(!paused); else { setPaused(false); show(n); } }));
  toggle.addEventListener('click', () => setPaused(!paused));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) paused = true;
  show(0);
})();

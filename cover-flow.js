(() => {
  const hero = document.querySelector('#cover-hero');
  const canvas = hero.querySelector('.cover-flow canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const palette = ['#84f5eb', '#79b4ff', '#9cf0c6', '#f2d07b', '#d1f4ff'];
  const repaintInterval = 1000 / 30;
  let particles = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let lastPaint = 0;
  let elapsed = 0;
  let progress = 0;
  let impulse = 0;
  let drift = 0;
  let visible = true;

  function createParticles() {
    const density = Math.min(450, Math.max(60, Math.round(width * height / 3800)));
    const columns = Math.ceil(Math.sqrt(density * width / height));
    const rows = Math.ceil(density / columns);
    let seed = 723;

    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    const field = [];
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        field.push({
          x: (column + random()) / columns,
          y: (row + random()) / rows,
          radius: 0.6 + random() ** 1.45 * 1.2,
          opacity: 0.12 + random() ** 2 * 0.51,
          phase: random() * 2 * Math.PI,
          speed: 0.3 + random() * 0.45,
          depth: 0.25 + random() * 0.75,
          color: palette[Math.floor(random() * palette.length)],
        });
      }
    }
    return field;
  }

  function render() {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);
    const energy = Math.abs(impulse);
    const scale = width < 600 ? 0.8 : 1;
    const release = Math.max(0, Math.min(1, (progress - 0.89) / 0.11));
    const pull = (0.12 * energy * (1 - release) - 0.11 * release) * scale;
    const twist = drift * 0.13 * scale;

    for (const dot of particles) {
      const phase = elapsed * dot.speed + dot.phase;
      const motion = (3.2 + 17 * energy) * dot.depth * scale;
      const across = (dot.x - 0.5) * width;
      const down = (dot.y - 0.5) * height;
      const x = width * 0.5 + across * (1 - pull) - down * twist * dot.depth + Math.cos(phase) * motion;
      const y = height * 0.5 + down * (1 - pull) + across * twist * dot.depth + Math.sin(phase * 1.13) * motion;
      context.beginPath();
      context.arc(x, y, dot.radius * (1 + 0.17 * energy), 0, 2 * Math.PI);
      context.fillStyle = dot.color;
      context.globalAlpha = Math.min(0.85, dot.opacity * (0.91 + Math.sin(phase) * 0.09 + 0.33 * energy));
      context.fill();
    }
    context.globalAlpha = 1;
  }

  function animate(now) {
    if (!lastPaint || now - lastPaint >= repaintInterval) {
      const delta = lastPaint ? Math.min((now - lastPaint) / 1000, 0.067) : 0;
      elapsed += delta * (1 + Math.abs(impulse) * 3.4);
      drift += (impulse - drift) * (1 - Math.exp(-delta * 7));
      impulse *= Math.exp(-delta * 3.5);
      lastPaint = now;
      render();
    }
    frame = requestAnimationFrame(animate);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    lastPaint = 0;
    if (reducedMotion.matches) {
      elapsed = 0;
      impulse = 0;
      drift = 0;
      render();
    } else if (visible && !document.hidden) {
      frame = requestAnimationFrame(animate);
    }
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    width = bounds.width;
    height = bounds.height;
    const dpr = Math.min(devicePixelRatio || 1, 1.25);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = createParticles();
    render();
  }

  hero.addEventListener('cover-progress', event => {
    const delta = event.detail - progress;
    progress = event.detail;
    if (reducedMotion.matches || Math.abs(delta) < 0.0001) return;
    impulse = Math.max(-1, Math.min(1, impulse + delta * 9));
  });
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }).observe(canvas);
  document.addEventListener('visibilitychange', syncMotion);
  reducedMotion.addEventListener('change', syncMotion);
  resize();
  syncMotion();
})();

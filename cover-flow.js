(() => {
  const canvas = document.querySelector('.cover-flow canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const ribbons = [
    { center: 0.52, slope: -0.23, amplitude: 0.092, width: 0.078, phase: 0.3, speed: 0.65, color: '81, 240, 231' },
    { center: 0.62, slope: 0.13, amplitude: 0.125, width: 0.094, phase: 2.4, speed: -0.55, color: '86, 163, 255' },
    { center: 0.72, slope: -0.11, amplitude: 0.072, width: 0.065, phase: 4.2, speed: 0.81, color: '85, 223, 181' },
  ];
  const sampleCount = 84;
  const strandCount = 10;
  let width = 0;
  let height = 0;
  let frame = 0;
  let time = 0;
  let lastPaint = 0;
  let visible = true;
  let edgeMask;

  function trace(ribbon, strand, backwards = false) {
    const phase = time * ribbon.speed + ribbon.phase;
    for (let i = 0; i <= sampleCount; i++) {
      const fraction = (backwards ? sampleCount - i : i) / sampleCount;
      const x = width * fraction;
      const bend = Math.sin(fraction * 7.5 + phase);
      const curl = Math.sin(fraction * 13.2 - phase * 0.7 + strand * 1.5);
      const spread = 0.6 + 0.4 * Math.sin(fraction * Math.PI);
      const y = height * (ribbon.center + (fraction - 0.5) * ribbon.slope +
        ribbon.amplitude * (bend + 0.22 * curl) + strand * ribbon.width * spread);
      if (i === 0 && !backwards) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
  }

  function render() {
    context.clearRect(0, 0, width, height);
    for (const ribbon of ribbons) {
      context.beginPath();
      trace(ribbon, -0.5);
      trace(ribbon, 0.5, true);
      context.closePath();
      context.fillStyle = 'rgba(' + ribbon.color + ', 0.075)';
      context.fill();

      for (let i = 0; i < strandCount; i++) {
        const strand = i / (strandCount - 1) - 0.5;
        const edge = i === 0 || i === strandCount - 1;
        context.beginPath();
        trace(ribbon, strand);
        context.lineWidth = edge ? 1.55 : 0.65;
        context.strokeStyle = 'rgba(' + ribbon.color + (edge ? ', 0.56)' : ', 0.26)');
        context.stroke();
      }
    }
    context.globalCompositeOperation = 'destination-in';
    context.fillStyle = edgeMask;
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = 'source-over';
  }

  function animate(now) {
    if (!lastPaint || now - lastPaint >= 30) {
      if (lastPaint) time += Math.min((now - lastPaint) / 1000, 0.06);
      lastPaint = now;
      render();
    }
    frame = requestAnimationFrame(animate);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    lastPaint = 0;
    if (visible && !document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(animate);
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    if (!width || !height) return;
    const dpr = Math.min(devicePixelRatio || 1, 1.25);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    edgeMask = context.createLinearGradient(0, 0, width, 0);
    edgeMask.addColorStop(0, 'transparent');
    edgeMask.addColorStop(0.16, '#0005');
    edgeMask.addColorStop(0.38, '#000d');
    edgeMask.addColorStop(0.61, '#000e');
    edgeMask.addColorStop(0.84, '#0005');
    edgeMask.addColorStop(1, 'transparent');
    render();
  }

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

(() => {
  const hero = document.querySelector('#cover-hero');
  const canvas = hero.querySelector('.cover-flow canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  const ribbons = [
    { center: 0.23, slope: 0.12, amplitude: 0.087, width: 0.059, phase: 1.4, travel: -4.1, color: '103, 177, 255' },
    { center: 0.38, slope: -0.16, amplitude: 0.102, width: 0.073, phase: 3.6, travel: 4.8, color: '103, 234, 221' },
    { center: 0.52, slope: -0.23, amplitude: 0.092, width: 0.078, phase: 0.3, travel: 5.8, color: '83, 243, 230' },
    { center: 0.62, slope: 0.13, amplitude: 0.125, width: 0.094, phase: 2.4, travel: -4.5, color: '95, 169, 255' },
    { center: 0.81, slope: -0.11, amplitude: 0.084, width: 0.065, phase: 4.2, travel: 6.2, color: '99, 233, 186' },
  ];
  let width = 0;
  let height = 0;
  let progress = 0;
  let paints = [];

  function render() {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);
    const columns = Math.max(26, Math.round(width / 15));
    const rows = width < 600 ? 4 : 6;

    for (let index = 0; index < ribbons.length; index++) {
      const ribbon = ribbons[index];
      const phase = progress * ribbon.travel + ribbon.phase;
      context.beginPath();

      for (let row = 0; row < rows; row++) {
        const strand = row / (rows - 1) - 0.5;
        for (let column = 0; column < columns; column++) {
          const fraction = (column + 0.35 * (row % 2)) / columns;
          const x = width * fraction;
          const bend = Math.sin(fraction * 7.5 + phase);
          const curl = Math.sin(fraction * 13.2 - phase * 0.7 + strand * 1.5);
          const spread = 0.6 + 0.4 * Math.sin(fraction * Math.PI);
          const y = height * (ribbon.center + (fraction - 0.5) * ribbon.slope +
            ribbon.amplitude * (bend + 0.22 * curl) + strand * ribbon.width * spread);
          const glow = 0.5 + 0.5 * Math.cos(fraction * 16 - phase * 1.4 + row * 0.36);
          const radius = 0.72 + glow * 1.02;
          context.moveTo(x + radius, y);
          context.arc(x, y, radius, 0, 2 * Math.PI);
        }
      }
      context.fillStyle = paints[index];
      context.fill();
    }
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
    paints = ribbons.map(({ color }) => {
      const paint = context.createLinearGradient(0, 0, width, 0);
      paint.addColorStop(0, 'transparent');
      paint.addColorStop(0.19, 'rgba(' + color + ', 0.39)');
      paint.addColorStop(0.43, 'rgba(' + color + ', 0.81)');
      paint.addColorStop(0.64, 'rgba(' + color + ', 0.75)');
      paint.addColorStop(0.83, 'rgba(' + color + ', 0.35)');
      paint.addColorStop(1, 'transparent');
      return paint;
    });
    render();
  }

  hero.addEventListener('cover-progress', event => {
    const next = Math.round(event.detail * 1000) / 1000;
    if (next === progress) return;
    progress = next;
    render();
  });
  new ResizeObserver(resize).observe(canvas);
  resize();
})();

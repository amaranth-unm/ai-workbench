// Both census views use the same checked transcription as the tutorial.
// Leave the map link available until the CSV is ready.
(async () => {
  const dashboard = document.querySelector('.census-dashboard');
  const slider = document.getElementById('census-year');
  const cities = new Map();
  let maximum = 0;
  try {
    const response = await fetch(dashboard.dataset.source);
    if (!response.ok) return;
    const lines = (await response.text()).trim().split(/\r?\n/);
    // The first columns are plain city name, year and a quoted population
    // with a thousands separator. Ignore the later change and citation fields.
    for (const line of lines.slice(1)) {
      const fields = line.match(/^([^,]+),(\d{4}),("[\d,]+"|\d+),/);
      if (!fields) return;
      const [, name, year, value] = fields;
      const population = Number(value.replace(/[",]/g, ''));
      if (!cities.has(name)) cities.set(name, new Map());
      cities.get(name).set(year, population);
      maximum = Math.max(maximum, population);
    }
    if (!maximum) return;
  } catch {
    return;
  }

  const canvas = dashboard.querySelector('.census-trend-plot');
  const context = canvas.getContext('2d');
  if (context) {
    const years = [...new Set([...cities.values()].flatMap(series => [...series.keys()]))].sort();
    const firstYear = Number(years[0]);
    const lastYear = Number(years.at(-1));
    const tick = 3000;
    const ceiling = Math.ceil(maximum / tick) * tick;
    const styles = getComputedStyle(canvas);
    const gridColor = styles.getPropertyValue('--rule').trim();
    const textColor = styles.getPropertyValue('--muted').trim();
    const emphasis = styles.getPropertyValue('--focus').trim();

    function drawTrends() {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const scale = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);

      const left = 42;
      const right = width - 84;
      const top = 14;
      const bottom = height - 25;
      const plotX = year => left + ((year - firstYear) / (lastYear - firstYear)) * (right - left);
      const plotY = population => bottom - (population / ceiling) * (bottom - top);
      context.font = '11px ' + styles.fontFamily;
      context.textBaseline = 'middle';

      context.textAlign = 'right';
      for (let value = 0; value <= ceiling; value += tick) {
        const y = plotY(value);
        context.strokeStyle = gridColor;
        context.beginPath();
        context.moveTo(left, y);
        context.lineTo(right, y);
        context.stroke();
        context.fillStyle = textColor;
        context.fillText(value.toLocaleString('en-US'), left - 7, y);
      }

      const labelYears = (right - left) / (years.length - 1) < 32
        ? [years[0], years[Math.floor(years.length / 2)], years.at(-1)]
        : years;
      context.textAlign = 'center';
      for (const year of labelYears) {
        context.fillText(year, plotX(year), bottom + 15);
      }

      const endpoints = [];
      for (const [city, series] of cities) {
        const color = city === 'Santa Fe' ? emphasis : textColor;
        const points = years.filter(year => series.has(year)).map(year => ({
          year,
          x: plotX(year),
          y: plotY(series.get(year)),
        }));
        context.strokeStyle = color;
        context.fillStyle = color;
        context.lineWidth = city === 'Santa Fe' ? 2.75 : 1.5;
        context.beginPath();
        for (const [index, point] of points.entries()) {
          const previous = points[index - 1];
          if (previous && years.indexOf(point.year) - years.indexOf(previous.year) === 1) {
            context.lineTo(point.x, point.y);
          } else {
            context.moveTo(point.x, point.y);
          }
        }
        context.stroke();
        for (const point of points) {
          context.beginPath();
          context.arc(point.x, point.y, city === 'Santa Fe' ? 3 : 2.25, 0, 2 * Math.PI);
          context.fill();
        }
        endpoints.push({ city, color, ...points.at(-1) });
      }

      context.textAlign = 'left';
      context.lineWidth = 1;
      let labelY = top - 16;
      for (const endpoint of endpoints.sort((a, b) => a.y - b.y)) {
        labelY = Math.max(endpoint.y, labelY + 15);
        context.strokeStyle = endpoint.color;
        context.beginPath();
        context.moveTo(endpoint.x + 4, endpoint.y);
        context.lineTo(right + 8, labelY);
        context.stroke();
        context.fillStyle = endpoint.color;
        context.font = (endpoint.city === 'Santa Fe' ? '700 11px ' : '11px ') + styles.fontFamily;
        context.fillText(endpoint.city, right + 11, labelY);
      }
    }

    canvas.hidden = false;
    drawTrends();
    new ResizeObserver(drawTrends).observe(canvas);
  }

  // The homepage example shows the chart alone, without the year controls.
  if (!slider) return;

  const rows = [];
  for (const [name, series] of cities) {
    const row = document.createElement('div');
    const city = document.createElement('span');
    city.textContent = name;
    const bar = document.createElement('meter');
    bar.setAttribute('aria-hidden', 'true');
    bar.max = maximum;
    const number = document.createElement('span');
    row.append(city, bar, number);
    document.getElementById('census-cities').append(row);
    rows.push({ series, bar, number });
  }
  function update() {
    document.getElementById('census-value').value = slider.value;
    let count = 0;
    for (const { series, bar, number } of rows) {
      const value = series.get(slider.value);
      if (value !== undefined) count++;
      bar.value = value ?? 0;
      number.textContent = value === undefined ? 'No figure' : value.toLocaleString('en-US');
    }
    document.getElementById('census-status').textContent =
      slider.value + ' · Figures for ' + count + ' of ' + cities.size + ' cities';
  }
  slider.addEventListener('input', update);
  update();
  document.getElementById('census-controls').hidden = false;
  document.getElementById('census-fallback').hidden = true;
})();

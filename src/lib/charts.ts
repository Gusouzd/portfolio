// Gráficos SVG minimalistas, sem dependências. Cores vêm de variáveis CSS (tema claro/escuro).

interface LineOptions {
  id: string; // id único do gradiente
  label: string; // descrição para leitores de tela
  step?: boolean; // degraus (ex: taxa de juros)
  w?: number;
  h?: number;
}

const PAD = 8;

export function lineChart(values: number[], { id, label, step = false, w = 320, h = 96 }: LineOptions): string {
  if (values.length < 2) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const y = (v: number) => {
    if (max === min) return h / 2;
    return PAD + (1 - (v - min) / span) * (h - PAD * 2);
  };
  const x = (i: number) => PAD + (i * (w - PAD * 2)) / (values.length - 1);

  let d = '';
  if (step) {
    let prev = values[0];
    d = `M${x(0).toFixed(1)},${y(prev).toFixed(1)}`;
    values.forEach((v, i) => {
      if (v !== prev) {
        d += ` H${x(i).toFixed(1)} V${y(v).toFixed(1)}`;
        prev = v;
      }
    });
    d += ` H${x(values.length - 1).toFixed(1)}`;
  } else {
    d = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  }
  const area = `${d} V${h} H${x(0).toFixed(1)} Z`;
  const lx = x(values.length - 1);
  const ly = y(values[values.length - 1]);

  return `<svg viewBox="0 0 ${w} ${h}" class="h-auto w-full" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:var(--color-cyan);stop-opacity:.35" />
      <stop offset="100%" style="stop-color:var(--color-cyan);stop-opacity:0" />
    </linearGradient>
  </defs>
  <path d="${area}" fill="url(#${id})" />
  <path d="${d}" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" style="stroke:var(--color-cyan)" />
  <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4" style="fill:var(--color-cyan)" />
  <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="8" style="fill:var(--color-cyan);opacity:.25" />
</svg>`;
}

interface BarOptions {
  label: string;
  w?: number;
  h?: number;
}

export function barChart(values: number[], { label, w = 320, h = 96 }: BarOptions): string {
  if (!values.length) return '';
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const span = max - min || 1;
  const innerH = h - PAD * 2;
  const zeroY = PAD + (max / span) * innerH;
  const slot = (w - PAD * 2) / values.length;
  const bw = slot * 0.66;

  const bars = values
    .map((v, i) => {
      const bx = PAD + i * slot + (slot - bw) / 2;
      const bh = Math.max(Math.abs(v / span) * innerH, 1.5);
      const by = v >= 0 ? zeroY - bh : zeroY;
      const isLast = i === values.length - 1;
      const color = v < 0 ? 'var(--color-violet)' : 'var(--color-cyan)';
      const opacity = isLast ? 1 : 0.5;
      return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" style="fill:${color};opacity:${opacity}" />`;
    })
    .join('');

  return `<svg viewBox="0 0 ${w} ${h}" class="h-auto w-full" role="img" aria-label="${label}">
  ${bars}
  <line x1="${PAD}" x2="${w - PAD}" y1="${zeroY.toFixed(1)}" y2="${zeroY.toFixed(1)}" stroke-width="1" style="stroke:var(--color-border)" />
</svg>`;
}

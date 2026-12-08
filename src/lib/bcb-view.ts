import { barChart, lineChart } from './charts';
import { useTranslations, locale } from '../i18n/utils';
import type { Lang } from '../i18n/ui';

export interface Point {
  d: string; // data ISO (AAAA-MM-DD)
  v: number;
}

export interface Snapshot {
  fetchedAt: string;
  selic: Point[];
  ipca: Point[];
  usd: Point[];
}

const parseDate = (iso: string) => new Date(`${iso}T12:00:00`);

export function buildModel(s: Snapshot) {
  const selicNow = s.selic[s.selic.length - 1];
  let sinceIdx = s.selic.length - 1;
  while (sinceIdx > 0 && s.selic[sinceIdx - 1].v === selicNow.v) sinceIdx--;

  const last12 = s.ipca.slice(-12);
  const acc12 = (last12.reduce((acc, p) => acc * (1 + p.v / 100), 1) - 1) * 100;

  const usdNow = s.usd[s.usd.length - 1];
  const usdStart = s.usd[0];

  return {
    selic: {
      now: selicNow.v,
      since: s.selic[sinceIdx].d,
      sinceIsFloor: sinceIdx === 0,
      series: s.selic.map((p) => p.v),
    },
    ipca: {
      acc12,
      lastMonth: last12[last12.length - 1],
      series: last12.map((p) => p.v),
    },
    usd: {
      now: usdNow.v,
      variation: ((usdNow.v - usdStart.v) / usdStart.v) * 100,
      series: s.usd.map((p) => p.v),
    },
  };
}

export function renderBcbHtml(snapshot: Snapshot, lang: Lang): string {
  const t = useTranslations(lang);
  const loc = locale(lang);
  const m = buildModel(snapshot);

  const num = (n: number, digits = 2) =>
    n.toLocaleString(loc, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const sign = (n: number) => (n > 0 ? '+' : '');
  const date = (iso: string) =>
    parseDate(iso).toLocaleDateString(loc, { day: '2-digit', month: 'short', year: 'numeric' });
  const month = (iso: string) => parseDate(iso).toLocaleDateString(loc, { month: 'short', year: 'numeric' });

  const card = (title: string, desc: string, big: string, unit: string, extra: string, chart: string, caption: string) => `
    <article class="glass flex flex-col rounded-2xl p-5">
      <p class="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan)]">${title}</p>
      <p class="mt-0.5 text-xs text-[var(--color-ink-muted)]">${desc}</p>
      <p class="mt-4 flex items-baseline gap-1.5 font-display text-4xl font-bold">${big}<span class="text-sm font-medium text-[var(--color-ink-muted)]">${unit}</span></p>
      <p class="mt-1 min-h-[2.5rem] text-xs text-[var(--color-ink-muted)]">${extra}</p>
      <div class="mt-3">${chart}</div>
      <p class="mt-1 text-[11px] text-[var(--color-ink-muted)]">${caption}</p>
    </article>`;

  const selicExtra = m.selic.sinceIsFloor
    ? `${t('dash.selic.sinceBefore')} ${date(m.selic.since)}`
    : `${t('dash.selic.since')} ${date(m.selic.since)}`;

  const usdUp = m.usd.variation >= 0;
  const usdExtra = `<span class="${usdUp ? 'text-[var(--color-violet)]' : 'text-[var(--color-cyan)]'} font-semibold">${usdUp ? '▲' : '▼'} ${sign(m.usd.variation)}${num(m.usd.variation)}%</span> ${t('dash.usd.var')}`;

  const ipcaExtra = `${t('dash.ipca.last')}: <span class="font-semibold text-[var(--color-ink)]">${sign(m.ipca.lastMonth.v)}${num(m.ipca.lastMonth.v)}%</span> (${month(m.ipca.lastMonth.d)})`;

  return [
    card(
      t('dash.selic'),
      t('dash.selic.desc'),
      num(m.selic.now),
      t('dash.selic.unit'),
      selicExtra,
      lineChart(m.selic.series, { id: 'g-selic', label: t('dash.selic'), step: true }),
      t('dash.selic.chart'),
    ),
    card(
      t('dash.ipca'),
      t('dash.ipca.desc'),
      `${num(m.ipca.acc12)}%`,
      '',
      ipcaExtra,
      barChart(m.ipca.series, { label: t('dash.ipca') }),
      t('dash.ipca.chart'),
    ),
    card(
      t('dash.usd'),
      t('dash.usd.desc'),
      `R$ ${num(m.usd.now, 4)}`,
      '',
      usdExtra,
      lineChart(m.usd.series, { id: 'g-usd', label: t('dash.usd') }),
      t('dash.usd.chart'),
    ),
  ].join('');
}

export function snapshotDateLabel(snapshot: Snapshot, lang: Lang): string {
  const last = snapshot.usd[snapshot.usd.length - 1];
  return parseDate(last.d).toLocaleDateString(locale(lang), { day: '2-digit', month: '2-digit', year: 'numeric' });
}

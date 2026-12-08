import type { Point, Snapshot } from './bcb-view';

const SERIES = {
  selic: { code: 432, days: 550, keep: 540 },
  ipca: { code: 433, days: 800, keep: 24 },
  usd: { code: 1, days: 110, keep: 60 },
} as const;

const toBr = (date: Date) =>
  `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
const toIso = (br: string) => br.split('/').reverse().join('-');

async function fetchSeries({ code, days, keep }: { code: number; days: number; keep: number }): Promise<Point[]> {
  const end = new Date();
  const start = new Date(Date.now() - days * 86400000);
  const url = `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${code}/dados?formato=json&dataInicial=${toBr(start)}&dataFinal=${toBr(end)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const rows: { data: string; valor: string }[] = await res.json();
  if (!Array.isArray(rows) || rows.length === 0) throw new Error('empty');
  return rows.slice(-keep).map((r) => ({ d: toIso(r.data), v: Number(r.valor) }));
}

export async function fetchLiveSnapshot(): Promise<Snapshot> {
  const [selic, ipca, usd] = await Promise.all([
    fetchSeries(SERIES.selic),
    fetchSeries(SERIES.ipca),
    fetchSeries(SERIES.usd),
  ]);
  return { fetchedAt: new Date().toISOString(), selic, ipca, usd };
}

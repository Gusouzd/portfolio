// Baixa os indicadores do Banco Central e salva em src/data/bcb-snapshot.json.
// Roda automaticamente antes de cada build. Se a API estiver fora do ar,
// o arquivo anterior é mantido e o build continua normalmente.
import { writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../src/data/bcb-snapshot.json', import.meta.url));

// days = janela de datas pedida à API (a API limita "ultimos/N", então usamos intervalo de datas)
const SERIES = {
  selic: { code: 432, days: 550, keep: 540 },
  ipca: { code: 433, days: 800, keep: 24 },
  usd: { code: 1, days: 110, keep: 60 },
};

const toIso = (br) => br.split('/').reverse().join('-');

const toBr = (date) =>
  `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;

async function fetchSeries({ code, days, keep }) {
  const end = new Date();
  const start = new Date(Date.now() - days * 86400000);
  const url = `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${code}/dados?formato=json&dataInicial=${toBr(start)}&dataFinal=${toBr(end)}`;
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      if (!Array.isArray(rows) || rows.length === 0) throw new Error('resposta vazia');
      return rows.slice(-keep).map((r) => ({ d: toIso(r.data), v: Number(r.valor) }));
    } catch (err) {
      lastError = err;
      await new Promise((r) => setTimeout(r, attempt * 1000));
    }
  }
  throw lastError;
}

try {
  const [selic, ipca, usd] = await Promise.all(Object.values(SERIES).map(fetchSeries));
  writeFileSync(OUT, JSON.stringify({ fetchedAt: new Date().toISOString(), selic, ipca, usd }));
  console.log(`[bcb] snapshot atualizado (${selic.length} / ${ipca.length} / ${usd.length} pontos)`);
} catch (err) {
  if (existsSync(OUT)) {
    console.warn(`[bcb] API indisponível (${err.message}); mantendo o snapshot anterior.`);
  } else {
    console.error(`[bcb] API indisponível e não há snapshot salvo: ${err.message}`);
    process.exit(1);
  }
}

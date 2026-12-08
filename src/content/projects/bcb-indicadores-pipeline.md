---
title:
  pt: "Pipeline de Indicadores do Banco Central"
  en: "Central Bank Indicators Pipeline"

summary:
  pt: "Pipeline ELT automatizado que atualiza diariamente SELIC, IPCA e câmbio direto da API do Banco Central."
  en: "Automated ELT pipeline that updates SELIC, IPCA and FX rates daily straight from the Central Bank API."

plain:
  pt: "Um robô que, todo dia útil de manhã, busca sozinho os juros (SELIC), a inflação (IPCA) e o dólar no Banco Central, organiza tudo num banco de dados e confere se os números fazem sentido. Quem precisa desses dados não faz mais nada à mão."
  en: "A bot that, every business morning, fetches interest rates (SELIC), inflation (IPCA) and the dollar from the Central Bank by itself, organizes everything in a database and checks that the numbers make sense. Whoever needs this data no longer does anything by hand."


problem:
  pt: "Empresas que importam, precificam produtos ou têm dívidas indexadas precisam acompanhar SELIC, IPCA e câmbio atualizados diariamente, mas coletar e organizar esses dados manualmente é lento e propenso a erro."
  en: "Companies that import goods, price products, or hold indexed debt need daily updated SELIC, IPCA and FX data, but collecting and organizing this manually is slow and error-prone."

solution:
  pt: "Pipeline ELT automatizado: extração da API SGS do Banco Central com Python, carga na camada raw do BigQuery (upsert) e modelagem em star schema (fato + dimensões) com dbt. Orquestrado via GitHub Actions, roda todo dia útil às 6h (horário de Brasília)."
  en: "Automated ELT pipeline: extraction from the Central Bank's SGS API with Python, load into BigQuery's raw layer (upsert), and star-schema modeling (fact + dimensions) with dbt. Orchestrated with GitHub Actions, running every business day at 6am (Brasília time)."

results:
  pt:
    - "Carga idempotente via MERGE incremental, sem duplicação de dados"
    - "19 testes de qualidade automatizados com dbt"
    - "Execução diária totalmente automatizada via GitHub Actions"
  en:
    - "Idempotent load via incremental MERGE, with no data duplication"
    - "19 automated data quality tests with dbt"
    - "Fully automated daily run via GitHub Actions"

metrics:
  - value: "19"
    label:
      pt: "testes de qualidade automáticos"
      en: "automated quality tests"
  - value: "6h"
    label:
      pt: "atualização todo dia útil"
      en: "refresh every business day"
  - value: "3"
    label:
      pt: "indicadores: SELIC, IPCA e dólar"
      en: "indicators: SELIC, IPCA and USD"

stack:
  - "Python"
  - "SQL"
  - "pandas"
  - "BigQuery"
  - "dbt Core"
  - "Star Schema"
  - "GitHub Actions"

repoUrl: "https://github.com/Gusouzd/bcb-indicadores-pipeline"

featured: true
order: 1
date: 2026-01-15

architectureNote:
  pt: "API do Banco Central → Python (extração) → BigQuery (camada raw) → dbt (star schema + testes) → GitHub Actions (todo dia útil, 6h)"
  en: "Central Bank API → Python (extraction) → BigQuery (raw layer) → dbt (star schema + tests) → GitHub Actions (every business day, 6am)"
---

---
title:
  pt: "Pipeline de Indicadores do Banco Central"
  en: "Central Bank Indicators Pipeline"

summary:
  pt: "Pipeline ELT automatizado que atualiza diariamente SELIC, IPCA e câmbio direto da API do Banco Central."
  en: "Automated ELT pipeline that updates SELIC, IPCA and FX rates daily straight from the Central Bank API."

coverImage: "/projects/bcb-indicadores-pipeline.png"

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

stack:
  - "Python"
  - "pandas"
  - "BigQuery"
  - "dbt Core"
  - "GitHub Actions"

repoUrl: "https://github.com/Gusouzd/bcb-indicadores-pipeline"

featured: true
order: 1
date: 2026-01-15

architectureNote:
  pt: "API SGS (Banco Central) → Extração Python → BigQuery (raw, upsert) → dbt (star schema) → GitHub Actions (agendamento diário)"
  en: "SGS API (Central Bank) → Python extraction → BigQuery (raw, upsert) → dbt (star schema) → GitHub Actions (daily schedule)"
---

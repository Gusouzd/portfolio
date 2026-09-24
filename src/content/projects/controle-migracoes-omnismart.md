---
title:
  pt: "Sistema de Controle de Migrações"
  en: "Migration Control System"

summary:
  pt: "Sistema interno construído na Omnismart para rastrear e medir a qualidade das migrações de clientes para o novo PABX."
  en: "Internal system built at Omnismart to track and measure the quality of customer migrations to the new PABX."

coverImage: "/projects/controle-migracoes-omnismart.png"

problem:
  pt: "A migração de centenas de clientes do PABX legado para a nova plataforma envolvia múltiplas etapas e responsáveis, sem visibilidade centralizada de progresso, gargalos ou qualidade das entregas."
  en: "Migrating hundreds of customers from the legacy PABX to the new platform involved multiple steps and owners, with no centralized visibility into progress, bottlenecks, or delivery quality."

solution:
  pt: "Sistema interno com PostgreSQL, Python e Streamlit para rastrear cada etapa da migração, medir métricas de qualidade e analisar gargalos por responsável. Os dados coletados alimentam dashboards em Power BI, transformando controle operacional em indicadores estratégicos."
  en: "Internal system built with PostgreSQL, Python and Streamlit to track every migration step, measure quality metrics, and analyze bottlenecks by owner. The collected data feeds Power BI dashboards, turning operational tracking into strategic indicators."

results:
  pt:
    - "Rastreamento centralizado de todas as etapas de migração"
    - "Identificação e eliminação de configurações obsoletas nos ambientes dos clientes"
    - "Indicadores estratégicos de acompanhamento via dashboards Power BI"
  en:
    - "Centralized tracking of every migration stage"
    - "Identification and removal of obsolete configurations in customer environments"
    - "Strategic tracking indicators via Power BI dashboards"

stack:
  - "PostgreSQL"
  - "Python"
  - "Streamlit"
  - "Power BI"

featured: true
order: 3
date: 2026-06-01

architectureNote:
  pt: "Etapas de migração → App Streamlit + PostgreSQL (registro e métricas) → Power BI (indicadores estratégicos)"
  en: "Migration steps → Streamlit app + PostgreSQL (tracking and metrics) → Power BI (strategic indicators)"
---

Projeto profissional interno da Omnismart, sem link público de repositório — apresentado aqui como estudo de caso.

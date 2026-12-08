---
title:
  pt: "Sistema de Controle de Migrações"
  en: "Migration Control System"

summary:
  pt: "Sistema interno construído na Omnismart para rastrear e medir a qualidade das migrações de clientes para o novo PABX."
  en: "Internal system built at Omnismart to track and measure the quality of customer migrations to the new PABX."


plain:
  pt: "Meu trabalho na Omnismart é levar clientes de um sistema telefônico antigo para um novo, sem a empresa deles parar. Criei um sistema para acompanhar cada migração passo a passo e painéis que mostram onde estão os gargalos e quem precisa de apoio."
  en: "My job at Omnismart is to move customers from an old phone system to a new one without their business stopping. I built a system to track every migration step by step, and dashboards that show where the bottlenecks are and who needs support."

problem:
  pt: "A migração de clientes do PABX legado para a nova plataforma envolvia múltiplas etapas e responsáveis, sem visibilidade centralizada de progresso, gargalos ou qualidade das entregas."
  en: "Migrating customers from the legacy PABX to the new platform involved multiple steps and owners, with no centralized visibility into progress, bottlenecks, or delivery quality."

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
  - "VoIP/PABX"

featured: true
order: 4
date: 2026-06-01

architectureNote:
  pt: "Etapas da migração → App Streamlit + PostgreSQL (registro e métricas) → Power BI (indicadores)"
  en: "Migration steps → Streamlit app + PostgreSQL (tracking and metrics) → Power BI (indicators)"
---

Projeto profissional interno da Omnismart, sem link público de repositório — apresentado aqui como estudo de caso.

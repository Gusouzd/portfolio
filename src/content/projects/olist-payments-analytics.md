---
title:
  pt: "Análise de Pagamentos Olist"
  en: "Olist Payments Analytics"

summary:
  pt: "Análise em camadas com dbt sobre ~100 mil pedidos do e-commerce brasileiro para entender meios de pagamento e parcelamento."
  en: "Layered dbt analysis over ~100k Brazilian e-commerce orders to understand payment methods and installments."


plain:
  pt: "Analisei cerca de 100 mil pedidos de uma loja online brasileira para responder: como as pessoas pagam (cartão, boleto, vale) e quanto parcelam? Os dados passam por etapas de limpeza e organização, todas testadas automaticamente, até virarem tabelas prontas para análise."
  en: "I analyzed about 100k orders from a Brazilian online store to answer: how do people pay (card, boleto, voucher) and how much do they split into installments? The data goes through cleaning and organizing steps, all automatically tested, until it becomes tables ready for analysis."

problem:
  pt: "Entender como consumidores brasileiros pagam em e-commerce — uso de cartão, boleto, voucher e parcelamento — é relevante para fintechs e empresas de benefícios que precisam desenhar produtos financeiros."
  en: "Understanding how Brazilian consumers pay in e-commerce — credit card, boleto, vouchers and installments — matters for fintechs and benefits companies designing financial products."

solution:
  pt: "Pipeline ELT sobre o dataset público Olist/Kaggle (2016–2018, ~100 mil pedidos). Extração com Python, carga no BigQuery e modelagem em camadas com dbt: 5 modelos de staging, 2 intermediate e 3 marts analíticos, com DAG documentado e linhagem completa."
  en: "ELT pipeline over the public Olist/Kaggle dataset (2016–2018, ~100k orders). Extraction with Python, load into BigQuery, and layered dbt modeling: 5 staging models, 2 intermediate and 3 analytical marts, with a documented DAG and full lineage."

results:
  pt:
    - "Cartão de crédito responde por mais de 70% do valor transacionado"
    - "Ticket médio no crédito de R$ 163,32 em 3,51 parcelas, contra R$ 142–145 à vista no boleto/débito"
    - "26 testes automatizados passando, com DAG documentado e linhagem"
  en:
    - "Credit card accounts for more than 70% of transacted value"
    - "Average credit ticket of R$ 163.32 over 3.51 installments, vs. R$ 142–145 upfront on boleto/debit"
    - "26 automated tests passing, with a documented DAG and lineage"

metrics:
  - value: "70%+"
    label:
      pt: "do valor pago no cartão de crédito"
      en: "of the value paid by credit card"
  - value: "R$ 163,32"
    label:
      pt: "ticket médio no crédito, em 3,51 parcelas"
      en: "average credit ticket, over 3.51 installments"
  - value: "26"
    label:
      pt: "testes automatizados passando"
      en: "automated tests passing"

stack:
  - "Python"
  - "SQL"
  - "pandas"
  - "BigQuery"
  - "dbt Core"

repoUrl: "https://github.com/Gusouzd/olist-payments-analytics"

featured: true
order: 2
date: 2025-11-10

architectureNote:
  pt: "9 tabelas do Kaggle → Python (carga) → BigQuery (raw) → dbt staging (5) → intermediate (2) → marts analíticos (3)"
  en: "9 Kaggle tables → Python (load) → BigQuery (raw) → dbt staging (5) → intermediate (2) → analytical marts (3)"
---

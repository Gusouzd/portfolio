---
title:
  pt: "Análise de Pagamentos Olist"
  en: "Olist Payments Analytics"

summary:
  pt: "Análise em camadas com dbt sobre ~100 mil pedidos do e-commerce brasileiro para entender meios de pagamento e parcelamento."
  en: "Layered dbt analysis over ~100k Brazilian e-commerce orders to understand payment methods and installments."

coverImage: "/projects/olist-payments-analytics.png"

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

stack:
  - "Python"
  - "pandas"
  - "BigQuery"
  - "dbt Core"

repoUrl: "https://github.com/Gusouzd/olist-payments-analytics"

featured: true
order: 2
date: 2025-11-10

architectureNote:
  pt: "Dataset Olist (Kaggle) → Extração Python → BigQuery → dbt staging (5) → intermediate (2) → marts analíticos (3)"
  en: "Olist dataset (Kaggle) → Python extraction → BigQuery → dbt staging (5) → intermediate (2) → analytical marts (3)"
---

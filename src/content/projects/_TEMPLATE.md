---
# ==========================================================================
# TEMPLATE DE PROJETO — copie este arquivo para criar um projeto novo.
# Nomeie o arquivo com um "slug" (nome de URL), ex: meu-projeto-legal.md
# O nome do arquivo (sem .md) se torna a URL: /projetos/meu-projeto-legal
#
# IMPORTANTE: arquivos que começam com "_" (como este) são ignorados pelo
# site — não aparecem como projeto publicado. Não renomeie a linha "title"
# para outra coisa, apenas troque os valores dentro das aspas.
#
# Todo campo tem versão "pt" (português) e "en" (inglês) lado a lado,
# para você não esquecer de traduzir. Se algum campo obrigatório faltar
# ou tiver o tipo errado, o site NÃO vai buildar — ele vai te mostrar
# uma mensagem de erro dizendo exatamente o que corrigir.
# ==========================================================================

title:
  pt: "Nome do projeto"
  en: "Project name"

# Resumo curto (1-2 frases) que aparece no card da lista de projetos.
summary:
  pt: "Resumo curto do que o projeto faz e por que importa."
  en: "Short summary of what the project does and why it matters."

# Caminho da imagem de capa dentro da pasta /public. Deixe em branco
# (ou remova a linha) se ainda não tiver uma imagem.
coverImage: "/projects/meu-projeto-capa.png"

# Qual problema esse projeto resolve? Pense do ponto de vista do usuário
# ou da empresa, não da tecnologia.
problem:
  pt: "Descreva o problema que motivou o projeto."
  en: "Describe the problem that motivated the project."

# Como você resolveu — a arquitetura/abordagem em poucas frases.
solution:
  pt: "Descreva a solução construída, incluindo as principais etapas."
  en: "Describe the solution you built, including the main steps."

# Lista de resultados/números concretos. Cada item é uma frase curta.
results:
  pt:
    - "Resultado 1 com número, ex: reduziu X em 30%"
    - "Resultado 2"
  en:
    - "Result 1 with a number, e.g. reduced X by 30%"
    - "Result 2"

# Lista de tecnologias usadas (aparecem como badges no card).
stack:
  - "Python"
  - "SQL"

# Links (remova a linha se não existir).
repoUrl: "https://github.com/Gusouzd/meu-projeto"
demoUrl: "https://meu-projeto-demo.vercel.app"

# "featured: true" faz o projeto aparecer em destaque na home.
# "order" define a ordem entre os projetos em destaque (menor = primeiro).
featured: false
order: 99

# Data de referência do projeto (formato AAAA-MM-DD).
date: 2026-01-01

# Texto curto que descreve o fluxo/arquitetura, usado para gerar o
# diagrama simples na página do projeto. Descreva as etapas separadas
# por "→", ex: "Fonte de dados → Extração Python → BigQuery → dbt → Dashboard"
architectureNote:
  pt: "Etapa 1 → Etapa 2 → Etapa 3"
  en: "Step 1 → Step 2 → Step 3"
---

Conteúdo livre em Markdown pode ir aqui embaixo (opcional), caso queira
detalhar mais o estudo de caso do que os campos acima permitem. Este
corpo do texto NÃO é traduzido automaticamente — se usá-lo, escreva
uma versão para a página em português e adapte manualmente a versão
em inglês depois, ou prefira usar apenas os campos estruturados acima.

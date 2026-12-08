---
title:
  pt: "Rotina de Engenharia de Dados"
  en: "Data Engineering Daily Routine"

summary:
  pt: "Simulação de um emprego de Engenheiro de Dados Júnior: configurei o Claude Code como meu gestor, que me passa demandas, cobra prazo e revisa meu código."
  en: "Simulation of a junior Data Engineer job: I set up Claude Code as my manager, who hands me tickets, enforces deadlines and reviews my code."

plain:
  pt: "Para treinar o dia a dia do trabalho de verdade, criei um 'gestor' virtual. Ele abre tickets com contexto de negócio, prazo e critérios de aceite, revisa o que eu entrego como num code review e registra tudo (1:1, decisões técnicas, incidentes). Meu papel é entregar com qualidade, explicar minhas decisões e corrigir o que ele aponta."
  en: "To practice the real day-to-day of the job, I created a virtual 'manager'. They open tickets with business context, deadlines and acceptance criteria, review my work like a code review, and log everything (1:1s, technical decisions, incidents). My role is to deliver with quality, explain my decisions and fix what they point out."

problem:
  pt: "Aprender engenharia de dados só com cursos não treina a parte do trabalho que não está no código: requisitos incompletos, prazos, revisão de código, documentação e comunicação com quem pede o dado. Eu queria praticar essa rotina antes de chegar ao primeiro emprego na área."
  en: "Learning data engineering from courses alone doesn't train the part of the job that isn't code: incomplete requirements, deadlines, code review, documentation and communication with whoever asks for the data. I wanted to practice that routine before landing my first job in the field."

solution:
  pt: "Criei um repositório em que o Claude Code assume a persona de Tech Lead de dados, com um time fictício (Ana, PM; Rafael, revisor; Equipe de Analytics). Cada demanda vira um ticket DE-00X com contexto, critério de aceite (Definition of Done) e prazo. A entrega vai para uma pasta própria com código, testes e README, e o gestor revisa em rodadas, apontando erros e riscos sem entregar a resposta pronta. Toda a memória fica em arquivos versionados: backlog, sprint, 1:1s, registros de decisão (ADRs), incidentes e glossário."
  en: "I built a repository where Claude Code takes the persona of a data Tech Lead, with a fictional team (Ana, PM; Rafael, reviewer; Analytics team). Each request becomes a DE-00X ticket with context, acceptance criteria (Definition of Done) and a deadline. The delivery goes into its own folder with code, tests and a README, and the manager reviews it in rounds, pointing out mistakes and risks without handing over the answer. All memory lives in versioned files: backlog, sprint, 1:1s, decision records (ADRs), incidents and glossary."

results:
  pt:
    - "DE-001 (feriados via BrasilAPI para o PostgreSQL): pipeline em módulos, carga idempotente com ON CONFLICT, retry com espera crescente e validação antes de gravar"
    - "42 registros carregados (14 feriados × 3 anos) e 4 testes automatizados com pytest cobrindo os casos de erro"
    - "2 rodadas de code review: corrigi 4 ajustes obrigatórios e 3 recomendados da 1ª rodada; a 2ª tem 2 pendências registradas"
    - "Estrutura de gestão (sprint, backlog, ADRs, 1:1s e postmortems) versionada no Git"
  en:
    - "DE-001 (holidays from BrasilAPI into PostgreSQL): modular pipeline, idempotent load with ON CONFLICT, retry with growing wait time and validation before writing"
    - "42 records loaded (14 holidays × 3 years) and 4 automated pytest tests covering the error cases"
    - "2 code review rounds: fixed 4 mandatory and 3 recommended items from round 1; round 2 has 2 pending items logged"
    - "Management structure (sprint, backlog, ADRs, 1:1s and postmortems) versioned in Git"

metrics:
  - value: "42"
    label:
      pt: "registros carregados e validados"
      en: "records loaded and validated"
  - value: "4"
    label:
      pt: "testes automatizados (pytest)"
      en: "automated tests (pytest)"
  - value: "2"
    label:
      pt: "rodadas de code review"
      en: "code review rounds"

status: "em-andamento"

stack:
  - "Python"
  - "SQL"
  - "PostgreSQL"
  - "SQLAlchemy"
  - "pandas"
  - "Docker"
  - "Git"
  - "pytest"
  - "Metodologias ágeis"

repoUrl: "https://github.com/Gusouzd/rotina-engenharia-dados"

featured: true
order: 3
date: 2026-11-16

architectureNote:
  pt: "Ticket DE-00X (contexto + prazo) → Entrega (código + testes + README) → Code review do gestor → Aprovação ou ajustes"
  en: "DE-00X ticket (context + deadline) → Delivery (code + tests + README) → Manager's code review → Approval or fixes"
---

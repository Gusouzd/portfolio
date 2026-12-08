# Gustavo Rafael — Portfólio

Site de portfólio pessoal de **Gustavo Rafael**, Analista de Migração &
Dados na Omnismart, rumo à Engenharia de Dados. Pensado para ser
**visual e fácil de entender**, inclusive por recrutadores não técnicos.

![Screenshot do site](docs/screenshot.png)

**🔗 Repositório:** https://github.com/Gusouzd/portfolio
**🔗 Site:** _[adicionar link após o deploy na Vercel]_
**🔗 LinkedIn:** https://www.linkedin.com/in/gustavorafael09/
**🔗 GitHub:** https://github.com/Gusouzd

## O que o site tem

- 👋 **Hero** com foto, frase de apresentação e contadores animados
- ⏱️ **"Em 30 segundos"**: resumo em linguagem simples, sem jargão
- 🚀 **Projetos** com explicação "em palavras simples", números de destaque,
  fluxo visual e filtro por tecnologia
- 📊 **Dados em ação**: painéis com gráficos reais
  - Indicadores do Banco Central (SELIC, IPCA, dólar) com atualização **ao vivo**
  - Pagamentos do Olist (meios de pagamento, parcelamento)
  - Quadro de tickets da Rotina de Engenharia de Dados
- 🧭 **Trajetória**: N1 → N2 → Migração → Engenharia de Dados
- 🧠 **Habilidades** agrupadas, marcando o que foi usado em projeto e o que foi estudado
- 🎓 **Formação** e certificados
- 🌗 Tema escuro (padrão) e claro · 🇧🇷 🇺🇸 PT e EN (`/` e `/en/`)
- ♿ Acessível (teclado, contraste AA, `prefers-reduced-motion`) · 🔎 SEO completo
  (sitemap, Open Graph, JSON-LD)

## Stack

- [Astro](https://astro.build) — site estático, rápido e com ótimo SEO
- [Tailwind CSS v4](https://tailwindcss.com) + TypeScript
- Content Collections (schema validado com [zod](https://zod.dev))
- Gráficos em SVG escritos à mão (sem biblioteca de gráficos)
- Deploy na [Vercel](https://vercel.com)

Sem backend nem banco de dados — tudo estático. Os indicadores do BCB são
baixados no build (`scripts/bcb-snapshot.mjs`) e atualizados no navegador.

## Rodando localmente

Pré-requisito: [Node.js](https://nodejs.org) 22 ou superior.

```bash
npm install
npm run dev
```

Acesse `http://localhost:4321`.

```bash
npm run build   # build de produção em /dist (atualiza o snapshot do BCB)
npm run preview # serve o build de produção localmente
```

## Estrutura do projeto

```
src/
├── content/projects/   # um arquivo .md por projeto
├── data/
│   ├── profile.json       # perfil, resumo, habilidades, experiência, formação
│   ├── dashboards.json    # números dos painéis (Olist, Rotina)
│   └── bcb-snapshot.json  # gerado no build (API do Banco Central)
├── lib/                # gráficos SVG e lógica dos indicadores do BCB
├── i18n/               # textos da interface (PT/EN)
├── components/         # Hero, Summary, Projects, Dashboards, Journey, Skills...
├── layouts/            # layout base (SEO, head, header, footer)
└── pages/              # / , /en/ , /projetos/[slug], /en/projetos/[slug]
scripts/                # bcb-snapshot.mjs (roda antes do build)
public/                 # CV, foto, certificados
```

## Editando o conteúdo

Feito para ser editado **sem programar**, direto pelo GitHub. Veja o guia
em [COMO-EDITAR.md](COMO-EDITAR.md).

## Deploy

Todo push na branch `main` gera um novo deploy na Vercel.

---

Feito com Astro + Tailwind CSS.

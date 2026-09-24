# Gustavo Rafael — Portfólio

Site de portfólio pessoal de **Gustavo Rafael**, Analista de Migração &
Dados na Omnismart, rumo à Engenharia de Dados.

![Screenshot do site](docs/screenshot.png)

**🔗 Repositório:** https://github.com/Gusouzd/portfolio
**🔗 Site:** _[adicionar link após o deploy na Vercel]_
**🔗 LinkedIn:** https://www.linkedin.com/in/gustavorafael09/
**🔗 GitHub:** https://github.com/Gusouzd

## Stack

- [Astro](https://astro.build) — site estático, rápido e com ótimo SEO
- [Tailwind CSS v4](https://tailwindcss.com) — estilização utilitária
- TypeScript
- Content Collections (schema validado com [zod](https://zod.dev))
- Deploy na [Vercel](https://vercel.com)

Sem backend, sem banco de dados, sem serviços pagos — tudo estático.

## Funcionalidades

- 🌗 Tema escuro (padrão) e claro
- 🇧🇷 🇺🇸 Português e inglês (`/` e `/en/`), com `hreflang` correto
- 📄 Conteúdo separado do código: projetos em Markdown, perfil em JSON
- ✅ Build falha com mensagem clara se um projeto tiver um campo obrigatório
  faltando
- 📊 Contadores animados calculados a partir do conteúdo
- 🔍 Filtro de projetos por tecnologia
- 🖼️ Página de estudo de caso por projeto, com diagrama de arquitetura
  gerado automaticamente a partir de um texto simples
- ♿ Acessível: navegação por teclado, contraste AA, respeita
  `prefers-reduced-motion`
- 🔎 SEO: sitemap, robots.txt, Open Graph, Twitter Card, JSON-LD `Person`

## Rodando localmente

Pré-requisito: [Node.js](https://nodejs.org) 22 ou superior.

```bash
npm install
npm run dev
```

Acesse `http://localhost:4321`.

```bash
npm run build   # build de produção em /dist
npm run preview # serve o build de produção localmente
```

## Estrutura do projeto

```
src/
├── content/projects/   # um arquivo .md por projeto (conteúdo editável)
├── data/profile.json   # perfil, experiência, formação, stack (PT/EN)
├── i18n/                # dicionário de textos da interface (PT/EN)
├── components/          # componentes Astro (Hero, Projects, Stack...)
├── layouts/              # layout base (SEO, head, header, footer)
└── pages/                # rotas: / , /en/ , /projetos/[slug], /en/projetos/[slug]
public/
├── cv/                  # currículo em PDF
├── profile/             # foto de perfil
├── certificados/        # certificados em PDF
└── projects/             # imagens de capa dos projetos
```

## Editando o conteúdo

Este projeto foi feito para ser editado **sem programar**, direto pelo
site do GitHub. Veja o guia completo em [COMO-EDITAR.md](COMO-EDITAR.md).

## Deploy

O deploy é automático: todo push na branch `main` gera um novo deploy na
Vercel.

---

Feito com Astro + Tailwind CSS.

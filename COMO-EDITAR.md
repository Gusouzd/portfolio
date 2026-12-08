# Como editar o site (sem programar)

Este guia explica, passo a passo, como atualizar o conteúdo do site **direto
pelo site do GitHub**, sem precisar instalar nada no seu computador. Toda vez
que você salvar uma alteração no GitHub, a Vercel publica a nova versão do
site automaticamente em 1–2 minutos.

## Antes de começar

1. Acesse o repositório em `https://github.com/Gusouzd/portfolio`.
2. Para editar qualquer arquivo, clique nele e depois no ícone de lápis
   (✏️ "Edit this file") no canto superior direito.
3. Depois de editar, role até o final da página, escreva uma frase curta
   descrevendo o que mudou (ex: "Atualiza bio") e clique em
   **"Commit changes..."** → **"Commit directly to the main branch"** →
   **"Commit changes"**.
4. Pronto — em 1 a 2 minutos o site publicado na Vercel já mostra a mudança.

---

## 1. Adicionar um projeto novo

1. Vá até a pasta `src/content/projects/`.
2. Abra o arquivo `_TEMPLATE.md` e copie todo o conteúdo dele.
3. Clique em **"Add file" → "Create new file"** dentro de
   `src/content/projects/`.
4. Dê um nome ao arquivo terminando em `.md`, sem espaços ou acentos,
   por exemplo: `analise-de-clientes.md`. Esse nome vira o endereço da
   página do projeto (`/projetos/analise-de-clientes`).
5. Cole o conteúdo do template e preencha cada campo (`title`, `summary`,
   `problem`, `solution`, `results`, `stack`, etc.) em português **e**
   em inglês.
6. Salve o arquivo (commit). Se algum campo obrigatório estiver faltando,
   o site vai falhar ao publicar e a Vercel vai te avisar por e-mail —
   nesse caso, volte no arquivo e complete o que faltou.

**Para remover um projeto**, basta apagar o arquivo `.md` correspondente
(clique no arquivo → ícone de lixeira → commit).

**Para destacar um projeto na home**, deixe `featured: true` e ajuste o
número em `order` (quanto menor, mais para o início aparece).

---

Campos novos de cada projeto (veja o `_TEMPLATE.md`):

- `plain`: explicação "em palavras simples" para quem não é técnico.
- `metrics`: até 4 números de destaque (`value` + `label`).
- `status`: `"concluido"` ou `"em-andamento"`.

---

## 2. Editar bio, experiência, habilidades e certificados

Tudo isso fica em um único arquivo: `src/data/profile.json`.

- **Frase de apresentação**: campo `"headline"` (aparece no topo da home).
- **"Em 30 segundos"**: campo `"summary"` (3 cartões com título e texto).
- **Objetivo**: campo `"goal"`.
- **Habilidades**: lista `"skills"`, dividida em grupos (modelagem,
  linguagens, pipelines, nuvem, BI, métodos). Cada item pode ter `level`
  (`advanced`, `strong` ou `basic`) e `aliases` (nomes alternativos usados
  nos projetos). O ponto preenchido no site indica "usei em um projeto"; o
  vazio, "estudei". Isso é calculado sozinho a partir da `stack` dos projetos.
- **Bio**: campo `"bio"` (tem `"pt"` e `"en"`).
- **Experiência**: lista `"experience"`. Cada item tem `company`, `role`,
  `period`, `location` e `highlights` (lista de frases). Para adicionar um
  cargo novo, copie um bloco `{ ... }` inteiro dentro dos colchetes `[ ]`
  e ajuste os textos.
- **Formação**: lista `"education"`, mesmo formato.
- **Certificados**: lista `"certificates"` (vazia por padrão: `[]`).
  Para adicionar um certificado:
  ```json
  {
    "title": { "pt": "Nome do certificado", "en": "Certificate name" },
    "url": "/certificados/nome-do-arquivo.pdf"
  }
  ```
  Lembre-se de colocar vírgula entre um item e outro dentro da lista.

⚠️ **Atenção ao formato**: este é um arquivo JSON. Preserve as aspas `"`,
vírgulas `,` e chaves `{ }` / colchetes `[ ]` exatamente como estão. Se o
site não publicar depois de uma edição aqui, é provável que falte ou
sobre uma vírgula — volte e confira.

---

## 2.1 Seção "Dados em ação" (painéis)

- Indicadores do Banco Central: atualizados sozinhos. A cada deploy o site
  busca os números na API do BCB (`src/data/bcb-snapshot.json`), e o
  navegador do visitante atualiza ao vivo. Não precisa editar nada.
- Painéis do Olist e da Rotina: números em `src/data/dashboards.json`.
  Atualize ali quando o projeto evoluir (ex: novo ticket concluído).

---

## 3. Trocar a foto, o CV e as imagens

1. Vá até a pasta `public/` no repositório.
2. Dentro dela:
   - `public/profile/foto.jpg` → sua foto de perfil (mantenha esse nome
     exato, ou troque a linha `"photo"` em `profile.json` se usar outro
     nome/extensão).
   - `public/cv/gustavo-rafael-cv.pdf` → seu currículo em PDF.
   - `public/certificados/` → PDFs dos certificados.
   - `public/projects/` → imagens de capa dos projetos (referenciadas no
     campo `coverImage` de cada projeto).
3. Para trocar um arquivo, clique nele → ícone de lápis não funciona para
   arquivos binários (imagens/PDF) — em vez disso, clique em
   **"Add file" → "Upload files"**, arraste o novo arquivo com o **mesmo
   nome** do antigo, e confirme o commit. Isso substitui o arquivo antigo.

---

## 4. Ver as alterações no ar

- Qualquer commit direto na branch `main` do GitHub dispara um deploy
  automático na Vercel.
- Acompanhe o status do deploy no painel da Vercel
  (`vercel.com` → seu projeto → aba "Deployments").
- Se o deploy aparecer com erro (❌), normalmente é porque algum arquivo
  de conteúdo (`.md` ou `.json`) tem um campo faltando ou um erro de
  formatação — clique no deploy com erro para ver a mensagem exata, ela
  diz qual arquivo e qual campo corrigir.

---

## Dúvidas comuns

**"Publiquei e o site não mudou."**
Espere 1–2 minutos e atualize a página com Ctrl+Shift+R (ou Cmd+Shift+R
no Mac) para forçar o navegador a buscar a versão nova.

**"Quebrei alguma coisa e não sei o que foi."**
No GitHub, vá em "Commits" (histórico) do repositório, encontre o commit
anterior ao problema e use a opção "Revert" — isso desfaz a alteração sem
apagar o histórico.

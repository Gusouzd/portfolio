import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Bloco de texto bilíngue: preencha "pt" e "en" sempre juntos.
const bilingual = z.object({
  pt: z.string().min(1, 'Texto em português é obrigatório'),
  en: z.string().min(1, 'Texto em inglês é obrigatório'),
});

const bilingualList = z.object({
  pt: z.array(z.string().min(1)).min(1, 'Lista em português precisa de ao menos 1 item'),
  en: z.array(z.string().min(1)).min(1, 'Lista em inglês precisa de ao menos 1 item'),
});

// Número em destaque (ex: "19" + "testes de qualidade")
const metric = z.object({
  value: z.string().min(1),
  label: bilingual,
});

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    // Identificação
    title: bilingual,
    summary: bilingual, // resumo curto (1-2 frases), usado nos cards
    plain: bilingual.optional(), // explicação sem jargão, para quem não é da área técnica
    coverImage: z.string().optional(), // opcional; sem imagem, o card mostra o fluxo do projeto

    // Estudo de caso
    problem: bilingual,
    solution: bilingual,
    results: bilingualList, // lista de resultados/números, um por item
    metrics: z.array(metric).max(4).default([]), // números grandes no card (máx. 4)

    // Metadados
    status: z.enum(['concluido', 'em-andamento']).default('concluido'),
    stack: z.array(z.string()).min(1, 'Informe ao menos uma tecnologia'),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    date: z.coerce.date(),
    architectureNote: bilingual.optional(), // etapas separadas por "→" (vira o fluxo do card)
  }),
});

export const collections = { projects };

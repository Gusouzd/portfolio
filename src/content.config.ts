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

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    // Identificação
    title: bilingual,
    summary: bilingual, // resumo curto (1-2 frases), usado nos cards
    coverImage: z.string().optional(), // caminho em /public, ex: /projects/bcb-cover.png

    // Estudo de caso
    problem: bilingual,
    solution: bilingual,
    results: bilingualList, // lista de resultados/números, um por item

    // Metadados
    stack: z.array(z.string()).min(1, 'Informe ao menos uma tecnologia'),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    date: z.coerce.date(),
    architectureNote: bilingual.optional(), // texto curto descrevendo o diagrama de arquitetura
  }),
});

export const collections = { projects };

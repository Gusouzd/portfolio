export const languages = {
  pt: 'Português',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'pt';

export const ui = {
  pt: {
    'nav.about': 'Sobre',
    'nav.projects': 'Projetos',
    'nav.experience': 'Experiência',
    'nav.stack': 'Stack',
    'nav.education': 'Formação',
    'nav.contact': 'Contato',

    'hero.cta.projects': 'Ver projetos',
    'hero.cta.cv': 'Baixar CV',

    'about.title': 'Sobre',
    'about.storyTitle': 'Da linha de frente aos dados',

    'stats.title': 'Números',
    'stats.projects': 'Projetos publicados',
    'stats.tests': 'Testes de dados automatizados',
    'stats.orders': 'Pedidos analisados',

    'projects.title': 'Projetos em destaque',
    'projects.filterAll': 'Todos',
    'projects.viewDetails': 'Ver detalhes',
    'projects.viewCode': 'GitHub',
    'projects.legacyTitle': 'Projetos anteriores',
    'projects.caseStudy': 'Estudo de caso interno',
    'projects.problem': 'Problema',
    'projects.solution': 'Solução',
    'projects.results': 'Resultados',
    'projects.architecture': 'Arquitetura',
    'projects.back': 'Voltar para projetos',

    'experience.title': 'Experiência',

    'stack.title': 'Stack',
    'stack.languages': 'Linguagens',
    'stack.dataCloud': 'Dados & Cloud',
    'stack.bi': 'BI',
    'stack.tools': 'Ferramentas',

    'education.title': 'Formação & Certificados',
    'education.certificates': 'Certificados',
    'education.noCertificates': 'Certificados serão adicionados em breve.',

    'contact.title': 'Contato',
    'contact.copyEmail': 'Copiar e-mail',
    'contact.copied': 'E-mail copiado!',
    'contact.cv': 'Baixar CV',

    'footer.rights': 'Todos os direitos reservados.',

    '404.title': 'Página não encontrada',
    '404.description': 'O endereço que você procurou não existe ou foi movido.',
    '404.back': 'Voltar para a página inicial',
  },
  en: {
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.stack': 'Stack',
    'nav.education': 'Education',
    'nav.contact': 'Contact',

    'hero.cta.projects': 'View projects',
    'hero.cta.cv': 'Download CV',

    'about.title': 'About',
    'about.storyTitle': 'From the front line to data',

    'stats.title': 'Numbers',
    'stats.projects': 'Published projects',
    'stats.tests': 'Automated data tests',
    'stats.orders': 'Orders analyzed',

    'projects.title': 'Featured Projects',
    'projects.filterAll': 'All',
    'projects.viewDetails': 'View details',
    'projects.viewCode': 'GitHub',
    'projects.legacyTitle': 'Earlier projects',
    'projects.caseStudy': 'Internal case study',
    'projects.problem': 'Problem',
    'projects.solution': 'Solution',
    'projects.results': 'Results',
    'projects.architecture': 'Architecture',
    'projects.back': 'Back to projects',

    'experience.title': 'Experience',

    'stack.title': 'Stack',
    'stack.languages': 'Languages',
    'stack.dataCloud': 'Data & Cloud',
    'stack.bi': 'BI',
    'stack.tools': 'Tools',

    'education.title': 'Education & Certificates',
    'education.certificates': 'Certificates',
    'education.noCertificates': 'Certificates will be added soon.',

    'contact.title': 'Contact',
    'contact.copyEmail': 'Copy email',
    'contact.copied': 'Email copied!',
    'contact.cv': 'Download CV',

    'footer.rights': 'All rights reserved.',

    '404.title': 'Page not found',
    '404.description': "The address you were looking for doesn't exist or was moved.",
    '404.back': 'Back to home',
  },
} as const;

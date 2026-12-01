import { CvData } from '@core/interfaces/portfolio.interfaces';

/** European Portuguese (pt-PT) CV. */
export const CV_DATA_PT: CvData = {
  capabilities: [
    {
      description:
        'Componentes reutilizáveis, estado previsível e HTML semântico e acessível. Levei para produção os quatro grandes e Web Components.',
      isHighlighted: true,
      subtitle: 'a framework que a equipa pedir',
      tags: [
        'TypeScript',
        'JavaScript',
        'Angular (Signals, zoneless)',
        'React (Zustand)',
        'Vue (Vuex, Pinia)',
        'Lit / Web Components',
        'Astro',
        'HTML5',
        'CSS3 / SCSS',
        'Tailwind CSS',
      ],
      title: 'Interfaces',
    },
    {
      description:
        'Arquitetura limpa e hexagonal, separação contentor/apresentação, microfrontends e design atómico.',
      subtitle: 'que aguente mudanças',
      tags: ['Clean Architecture', 'Microfrontends', 'Atomic design', 'SOLID'],
      title: 'Arquitetura',
    },
    {
      description:
        'Primeiro o teste que falha, depois o código. Linters próprios e revisão de cada alteração antes de produção.',
      subtitle: 'testes primeiro',
      tags: ['Vitest', 'TDD', 'ESLint', 'Code review'],
      title: 'Qualidade',
    },
    {
      description:
        'Carregamento diferido, SDKs fora das páginas públicas e Core Web Vitals revistos em cada entrega.',
      subtitle: 'medido, não suposto',
      tags: ['Lighthouse', 'Core Web Vitals', 'Lazy loading'],
      title: 'Desempenho',
    },
    {
      description:
        'APIs pequenas, bases de dados, funções serverless, CI e implementação. Mantenho o meu próprio homelab.',
      subtitle: 'de ponta a ponta',
      tags: [
        'Node.js',
        'Express',
        'Firebase',
        'MongoDB',
        'PostgreSQL',
        'GitHub Actions',
        'Docker',
        'Vercel',
        'Cloudflare',
        'Linux',
        'Git',
      ],
      title: 'Produção',
    },
    {
      description:
        'Trabalho com o stack Gentle AI e Organic-Driven Development (ODD): requisitos por escrito, testes antes do código e verificação humana de cada alteração. Escolho o modelo consoante a tarefa.',
      subtitle: 'com método',
      tags: [
        'Claude Code',
        'OpenAI',
        'Gemini',
        'Grok',
        'Servidores MCP',
        'Gentle AI',
        'Organic-Driven Development (ODD)',
        'Spec-Driven Development',
      ],
      title: 'IA aplicada',
    },
  ],
  contact: ['Badajoz, Espanha · remoto', '+34 637 128 809', 'antunez19@gmail.com'],
  downloads: [
    { href: '/assets/cv/cv-francisco-javier-antunez-pt.pdf', label: 'Descarregar PDF' },
    { href: '/assets/cv/cv-francisco-javier-antunez-ats-pt.pdf', label: 'Versão ATS' },
  ],
  education: [
    {
      detail: 'Universidade da Extremadura · em curso',
      title: 'Licenciatura em Engenharia de Telecomunicações (Telemática)',
    },
    { detail: 'KeepCoding', title: 'Bootcamp Full Stack Web Developer' },
  ],
  experience: [
    {
      bullets: [
        'Função transversal: apoio a várias equipas, incidentes críticos e visão global do produto.',
        'Angular moderno com Signals e standalone components, TypeScript e testes com Vitest.',
        'Desenvolvimento assistido por IA com Claude Code e MCP, segundo Spec-Driven Development.',
        'Arquitetura limpa, boas práticas e qualidade de código.',
      ],
      clientAndLocation: 'Cliente: Vitaly (saúde) · Remoto',
      commitLabel: 'feat(lead)',
      endDate: 'present',
      role: 'Senior Frontend Developer · Sngular',
      startDate: '03/2026',
    },
    {
      bullets: ['Desenvolvimento frontend com Angular e TypeScript.'],
      clientAndLocation: 'Cliente: Vitaly (saúde) · Remoto',
      commitLabel: 'feat',
      endDate: '02/2026',
      role: 'Frontend Developer · Sngular',
      startDate: '03/2025',
    },
    {
      bullets: [
        'Interfaces com Web Components (Lit), TypeScript e JavaScript.',
        'Componentes reutilizáveis integrados nas aplicações do banco.',
        'Equipas grandes, em conjunto com outras consultoras, com foco em código limpo e fácil de manter.',
      ],
      clientAndLocation: 'Cliente: BBVA (banca) · Remoto',
      commitLabel: 'feat(ui)',
      endDate: '02/2025',
      role: 'Frontend Developer · Sngular',
      startDate: '12/2022',
    },
    {
      bullets: [
        'Vue com Vuex e Pinia, APIs com Express (Node.js) e arquitetura de microfrontends.',
      ],
      clientAndLocation: 'Cliente: Navantia (naval) · Remoto',
      commitLabel: 'feat(arch)',
      endDate: '12/2022',
      role: 'Full Stack Developer · ViewNext',
      startDate: '12/2021',
    },
    {
      bullets: ['Vue e Vuex. Primeiro emprego como programador depois de deixar a indústria.'],
      clientAndLocation: 'Cliente: empresa elétrica dos EUA · Remoto',
      commitLabel: 'init',
      endDate: '12/2021',
      role: 'Junior Frontend Developer · Indra',
      startDate: '06/2021',
    },
    {
      bullets: [
        'PepsiCo · Operador de fábrica e eletromecânico · 11/2015 – 06/2021',
        'Agraz · Controlador de unidade industrial e responsável de grupo de trabalho · 06/2008 – 10/2015',
        'Telefónica (TalentumSchools) · Mentor em workshops de programação para crianças · 11/2013 – 04/2014',
        'Wayra / Onfan food · Bolsa Talentum em sistemas e AWS · 11/2013 – 02/2014',
      ],
      commitLabel: 'build',
      endDate: '06/2021',
      handwrittenNote:
        'Da fábrica trouxe uma regra: diagnosticar com provas antes de mexer em qualquer coisa.',
      isBeforeSoftware: true,
      role: 'Antes do código: indústria',
      startDate: '06/2008',
    },
  ],
  headlineMeta: 'Curriculum vitae · 5 anos em frontend · 13 na indústria',
  labels: {
    back: 'Voltar',
    linksPrefix: 'Ligações',
    metaDescription:
      'Currículo de Francisco Javier Antúnez Durán, Senior Frontend Developer: TypeScript, Angular, React, Vue e Lit, testes, desempenho e desenvolvimento assistido por IA. Descarregue em PDF.',
    pageTitle: 'Currículo · Francisco Javier Antúnez Durán — Senior Frontend Developer',
    portraitAlt: 'Retrato de Francisco Javier Antúnez',
    present: 'atualidade',
    sections: {
      capabilities: { note: 'Por competência, não por framework.', title: 'O que faço' },
      education: { title: 'Formação' },
      experience: { note: 'git log, o mais recente em cima.', title: 'Experiência' },
      languages: { title: 'Línguas' },
      profile: { title: 'Perfil' },
      testimonials: { note: 'Recomendações públicas no LinkedIn.', title: 'O que dizem' },
      work: {
        note: 'Código aberto e em produção. Pode ser verificado.',
        title: 'Trabalho público',
      },
      workStyle: { title: 'Como trabalho' },
    },
    technologiesPrefix: 'Tecnologias',
    updated: 'atualizado 11/2026',
  },
  languages: [
    { detail: 'nativo', title: 'Espanhol' },
    { detail: 'boa compreensão e expressão', title: 'Português' },
    { detail: 'leitura técnica', title: 'Inglês' },
  ],
  name: { family: 'Antúnez Durán', given: 'Francisco Javier' },
  portraitCaption: '13 anos na fábrica antes do primeiro commit',
  profile:
    'Programador frontend com mais de cinco anos em equipas de consultoria para saúde, banca, setor naval e energia. Entreguei produto com Angular, React, Vue e Lit e adapto-me ao stack de cada equipa. Trabalho com testes primeiro, arquitetura limpa e medição de desempenho. Uso agentes de IA (Claude Code, MCP) com método: requisitos por escrito, testes antes do código e revisão humana de cada alteração. Hoje tenho uma função transversal de apoio a várias equipas. Gosto de ensinar o que sei e de aprender com os outros.',
  profiles: [
    { displayText: 'github.com/anbreaker', href: 'https://github.com/anbreaker', label: 'GitHub' },
    {
      displayText: 'linkedin.com/in/francisco-javier-antunez-duran',
      href: 'https://www.linkedin.com/in/francisco-javier-antunez-duran/',
      label: 'LinkedIn',
    },
    { displayText: 'rootdevs.es', href: 'https://rootdevs.es', label: 'Web' },
  ],
  projects: [
    {
      description:
        'Site de um fotógrafo de Nova Iorque: galeria pública em três línguas e painel privado para publicar séries sem depender de ninguém. Tradução automática, carregamento de fotografias otimizado e formulário de contacto serverless.',
      isFeatured: true,
      kicker: 'Caso de estudo',
      links: [
        { href: 'https://framedbysanti.rootdevs.es', label: 'framedbysanti.rootdevs.es' },
        {
          href: 'https://github.com/anbreaker/framed-by-santi',
          label: 'github.com/anbreaker/framed-by-santi',
        },
        { href: 'https://rootdevs.es/blog/how-i-built-framed-by-santi', label: 'como o fiz' },
      ],
      stats: [
        { label: 'dias até produção', value: '3' },
        { label: 'testes em nove dias', value: '857' },
        { label: 'nas 4 categorias do Lighthouse', value: '100' },
        { label: 'pull requests revistos', value: '35' },
      ],
      tags: ['Angular', 'Signals', 'Firebase', 'Cloudinary', 'DeepL', 'Vercel', 'Vitest'],
      title: 'Framed by Santi',
    },
    {
      description:
        'E-commerce artesanal em produção com vendas reais. Arquitetura limpa por funcionalidades, catálogo multilingue e pagamentos com Stripe.',
      links: [
        {
          href: 'https://github.com/anbreaker/mimacrame-studio-2026',
          label: 'github.com/anbreaker/mimacrame-studio-2026',
        },
      ],
      tags: ['Angular', 'Firebase', 'Stripe', 'Transloco'],
      title: 'Mi Macramé Studio',
    },
    {
      description:
        'O meu portfólio e blog técnico sobre arquitetura, testes, desempenho e desenvolvimento com IA. Zoneless, View Transitions e linter rigoroso.',
      links: [
        { href: 'https://rootdevs.es', label: 'rootdevs.es' },
        {
          href: 'https://github.com/anbreaker/anbreaker-angular-portfolio',
          label: 'github.com/anbreaker/anbreaker-angular-portfolio',
        },
      ],
      tags: ['Angular', 'View Transitions', 'SCSS'],
      title: 'rootdevs.es',
    },
  ],
  role: 'Senior Frontend Developer',
  testimonials: [
    {
      author: 'Fran Méndez',
      quote: 'Sempre disposto a partilhar o seu conhecimento e a elevar o nível da equipa.',
      role: 'Criador do AsyncAPI',
    },
    {
      author: 'Barbaño González',
      quote:
        'Tem-me ensinado a programar com muita paciência, apresentando-me o mundo do open source.',
      role: 'Education Program Manager na Postman',
    },
    {
      author: 'Joaquín Engelmo',
      quote:
        'Aprende depressa e trabalha muito, sempre disposto a experimentar coisas novas sem medo.',
      role: 'DevRel na Criteo',
    },
  ],
  thesis: {
    emphasis: 'É o problema que escolhe a framework.',
    intro: 'Construo interfaces web rápidas, testadas e fáceis de manter.',
    outro: 'O método não muda.',
  },
  workStyle: [
    'Trabalho em equipa e apoio a várias equipas ao mesmo tempo.',
    'Formar e aprender: mentor na TalentumSchools e divulgação no blog.',
    'Incidentes críticos resolvidos com diagnóstico baseado em provas.',
  ],
};

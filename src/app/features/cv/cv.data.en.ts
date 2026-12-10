import { CvData } from '@core/interfaces/portfolio.interfaces';

/** English CV. There is no English PDF on purpose: the downloads point to the Spanish ones. */
export const CV_DATA_EN: CvData = {
  capabilities: [
    {
      description:
        'Reusable components, predictable state, and semantic, accessible HTML. I have shipped the big four and Web Components to production.',
      isHighlighted: true,
      subtitle: 'whatever framework the team needs',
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
        'Clean and hexagonal architecture, container/presentational split, microfrontends, and atomic design.',
      subtitle: 'built to survive change',
      tags: ['Clean Architecture', 'Microfrontends', 'Atomic design', 'SOLID'],
      title: 'Architecture',
    },
    {
      description:
        'Failing test first, then the code. Custom linters and a review of every change before production.',
      subtitle: 'tests first',
      tags: ['Vitest', 'TDD', 'ESLint', 'Code review'],
      title: 'Quality',
    },
    {
      description:
        'Lazy loading, SDKs kept off public pages, and Core Web Vitals checked on every release.',
      subtitle: 'measured, not assumed',
      tags: ['Lighthouse', 'Core Web Vitals', 'Lazy loading'],
      title: 'Performance',
    },
    {
      description:
        'Small APIs, databases, serverless functions, CI, and deployment. I run my own homelab.',
      subtitle: 'end to end',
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
      title: 'Production',
    },
    {
      description:
        'I work with the Gentle AI stack and Organic-Driven Development (ODD): written requirements, tests before code, and human review of every change. I pick the model for the task.',
      subtitle: 'with a method',
      tags: [
        'Claude Code',
        'OpenAI',
        'Gemini',
        'Grok',
        'MCP servers',
        'Gentle AI',
        'Organic-Driven Development (ODD)',
        'Spec-Driven Development',
      ],
      title: 'Applied AI',
    },
  ],
  contact: ['Badajoz, Spain · remote', '+34 637 128 809', 'antunez19@gmail.com'],
  downloads: [
    { href: '/assets/cv/cv-francisco-javier-antunez.pdf', label: 'Download PDF (Spanish)' },
    { href: '/assets/cv/cv-francisco-javier-antunez-ats.pdf', label: 'ATS version (Spanish)' },
  ],
  education: [
    {
      detail: 'University of Extremadura · in progress',
      title: 'Bachelor’s degree in Telecommunications Engineering (Telematics)',
    },
    { detail: 'KeepCoding', title: 'Full Stack Web Developer Bootcamp' },
  ],
  experience: [
    {
      bullets: [
        'Cross-team role: support for several teams, critical incidents, and a global view of the product.',
        'Modern Angular with Signals and standalone components, TypeScript, and testing with Vitest.',
        'AI-assisted development with Claude Code and MCP following Spec-Driven Development.',
        'Clean architecture, good practices, and code quality.',
      ],
      clientAndLocation: 'Client: Vitaly (healthcare) · Remote',
      commitLabel: 'feat(lead)',
      endDate: 'present',
      role: 'Senior Frontend Developer · Sngular',
      startDate: '03/2026',
    },
    {
      bullets: ['Frontend development with Angular and TypeScript.'],
      clientAndLocation: 'Client: Vitaly (healthcare) · Remote',
      commitLabel: 'feat',
      endDate: '02/2026',
      role: 'Frontend Developer · Sngular',
      startDate: '03/2025',
    },
    {
      bullets: [
        'Interfaces with Web Components (Lit), TypeScript, and JavaScript.',
        'Reusable components integrated into the bank’s applications.',
        'Large teams alongside other consultancies, focused on clean, maintainable code.',
      ],
      clientAndLocation: 'Client: BBVA (banking) · Remote',
      commitLabel: 'feat(ui)',
      endDate: '02/2025',
      role: 'Frontend Developer · Sngular',
      startDate: '12/2022',
    },
    {
      bullets: [
        'Vue with Vuex and Pinia, APIs with Express (Node.js), and a microfrontend architecture.',
      ],
      clientAndLocation: 'Client: Navantia (shipbuilding) · Remote',
      commitLabel: 'feat(arch)',
      endDate: '12/2022',
      role: 'Full Stack Developer · ViewNext',
      startDate: '12/2021',
    },
    {
      bullets: ['Vue and Vuex. First developer job after switching from industry.'],
      clientAndLocation: 'Client: US power utility · Remote',
      commitLabel: 'init',
      endDate: '12/2021',
      role: 'Junior Frontend Developer · Indra',
      startDate: '06/2021',
    },
    {
      bullets: [
        'PepsiCo · Plant operator and electromechanic · 11/2015 – 06/2021',
        'Agraz · Industrial plant controller and work group lead · 06/2008 – 10/2015',
        'Telefónica (TalentumSchools) · Mentor in coding workshops for children · 11/2013 – 04/2014',
        'Wayra / Onfan food · Talentum scholarship in systems and AWS · 11/2013 – 02/2014',
      ],
      commitLabel: 'build',
      endDate: '06/2021',
      handwrittenNote:
        'From the plant I brought one rule: diagnose with evidence before touching anything.',
      isBeforeSoftware: true,
      role: 'Before code: industry',
      startDate: '06/2008',
    },
  ],
  headlineMeta: 'Résumé · 5 years in frontend · 13 in industry',
  labels: {
    back: 'Back',
    linksPrefix: 'Links',
    metaDescription:
      'Resume of Francisco Javier Antúnez Durán, Senior Frontend Developer: TypeScript, Angular, React, Vue and Lit, testing, performance, and AI-assisted development. PDF download in Spanish.',
    pageTitle: 'Resume · Francisco Javier Antúnez Durán — Senior Frontend Developer',
    portraitAlt: 'Portrait of Francisco Javier Antúnez',
    present: 'present',
    sections: {
      capabilities: { note: 'By capability, not by framework.', title: 'What I do' },
      education: { title: 'Education' },
      experience: { note: 'git log, latest on top.', title: 'Experience' },
      languages: { title: 'Languages' },
      profile: { title: 'Profile' },
      testimonials: { note: 'Public recommendations on LinkedIn.', title: 'What people say' },
      work: { note: 'Open source and in production. You can check it.', title: 'Public work' },
      workStyle: { title: 'How I work' },
    },
    technologiesPrefix: 'Technologies',
    updated: 'updated 11/2026',
  },
  languages: [
    { detail: 'native', title: 'Spanish' },
    { detail: 'good understanding and speaking', title: 'Portuguese' },
    { detail: 'technical reading', title: 'English' },
  ],
  name: { family: 'Antúnez Durán', given: 'Francisco Javier' },
  portraitCaption: '13 years on the plant floor before the first commit',
  profile:
    'Frontend developer with more than five years in consulting teams for healthcare, banking, shipbuilding, and energy. I have shipped products with Angular, React, Vue, and Lit, and I adapt to each team’s stack. I work tests first, with clean architecture and measured performance. I use AI agents (Claude Code, MCP) with a method: written requirements, tests before code, and human review of every change. Today I hold a cross-team role supporting several teams. I enjoy teaching what I know and learning from others.',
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
        'Website for a New York photographer: a public gallery in three languages and a private panel to publish series without depending on anyone. Automatic translation, optimized photo uploads, and a serverless contact form.',
      isFeatured: true,
      kicker: 'Case study',
      links: [
        { href: 'https://framedbysanti.rootdevs.es', label: 'framedbysanti.rootdevs.es' },
        {
          href: 'https://github.com/anbreaker/framed-by-santi',
          label: 'github.com/anbreaker/framed-by-santi',
        },
        { href: 'https://rootdevs.es/blog/how-i-built-framed-by-santi', label: 'how I built it' },
      ],
      stats: [
        { label: 'days to production', value: '3' },
        { label: 'tests in nine days', value: '857' },
        { label: 'in all 4 Lighthouse categories', value: '100' },
        { label: 'reviewed pull requests', value: '35' },
      ],
      tags: ['Angular', 'Signals', 'Firebase', 'Cloudinary', 'DeepL', 'Vercel', 'Vitest'],
      title: 'Framed by Santi',
    },
    {
      description:
        'Handmade-goods e-commerce in production with real sales. Clean feature-based architecture, multilingual catalog, and Stripe payments.',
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
        'My portfolio and technical blog about architecture, testing, performance, and AI-assisted development. Zoneless, View Transitions, and a strict linter.',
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
      quote: 'Always willing to share his knowledge and raise the level of the team.',
      role: 'Creator of AsyncAPI',
    },
    {
      author: 'Barbaño González',
      quote:
        'He has been teaching me to code with a lot of patience, introducing me to the world of open source.',
      role: 'Education Program Manager at Postman',
    },
    {
      author: 'Joaquín Engelmo',
      quote: 'Learns fast and works hard, always willing to try new things without fear.',
      role: 'DevRel at Criteo',
    },
  ],
  thesis: {
    emphasis: 'The problem picks the framework.',
    intro: 'I build fast, tested, easy-to-maintain web interfaces.',
    outro: 'The method stays the same.',
  },
  workStyle: [
    'Teamwork and support for several teams at once.',
    'Teaching and learning: mentor at TalentumSchools and writing on the blog.',
    'Critical incidents solved with evidence-based diagnosis.',
  ],
};

import type {
  CvCapability,
  CvData,
  CvExperience,
  CvFactItem,
  CvLink,
  CvProject,
  CvTestimonial,
} from '../interfaces/portfolio.interfaces';

export const CV_MARKDOWN_PATH = 'cv.md';

export interface CvMarkdownOptions {
  cv: CvData;
  siteUrl: string;
}

/** A Markdown paragraph; `undefined` and empty blocks are skipped, so optional content needs no branching. */
type Block = string | undefined;

const blocks = (...items: Block[]): string => items.filter(Boolean).join('\n\n');

const list = (items: string[]): string => items.map((item) => `- ${item}`).join('\n');

const section = (title: string, ...body: Block[]): string => blocks(`## ${title}`, ...body);

const factLine =
  (separator: string) =>
  ({ detail, title }: CvFactItem): string =>
    detail ? `${title}${separator}${detail}` : title;

/** Builds /cv.md, the plain-text CV for AI agents that cannot run the /cv page. */
export function buildCvMarkdown({ cv, siteUrl }: CvMarkdownOptions): string {
  const { labels } = cv;
  const { sections } = labels;

  const absolute = (href: string): string => (href.startsWith('/') ? `${siteUrl}${href}` : href);
  const link = ({ displayText, href, label }: CvLink): string =>
    `[${displayText ?? label}](${absolute(href)})`;
  const tagLine = (tags: string[]): string => `${labels.technologiesPrefix}: ${tags.join(', ')}`;

  const header = (): string =>
    blocks(
      `# ${cv.name.given} ${cv.name.family}`,
      cv.role,
      cv.headlineMeta,
      `${cv.thesis.intro} **${cv.thesis.emphasis}** ${cv.thesis.outro}`,
      list([...cv.contact, ...cv.profiles.map((profile) => `${profile.label}: ${link(profile)}`)]),
      cv.downloads.map(link).join(' · ')
    );

  const projectBlock = (project: CvProject): string =>
    blocks(
      `### ${project.title}`,
      project.description,
      project.stats && list(project.stats.map(({ label, value }) => `${value} ${label}`)),
      tagLine(project.tags),
      `${labels.linksPrefix}: ${project.links.map(link).join(' · ')}`
    );

  const capabilityBlock = (capability: CvCapability): string =>
    blocks(
      `### ${capability.title} (${capability.subtitle})`,
      capability.description,
      tagLine(capability.tags)
    );

  const jobBlock = (job: CvExperience): string => {
    const endDate = job.endDate === 'present' ? labels.present : job.endDate;

    return blocks(
      `### ${job.role}`,
      [`${job.startDate} – ${endDate}`, job.clientAndLocation].filter(Boolean).join(' · '),
      list(job.bullets),
      job.handwrittenNote && `_${job.handwrittenNote}_`
    );
  };

  const quoteBlock = ({ author, quote, role }: CvTestimonial): string =>
    `> “${quote}” — ${author}, ${role}`;

  const document = blocks(
    header(),
    section(sections.profile.title, cv.profile),
    section(sections.work.title, ...cv.projects.map(projectBlock)),
    section(sections.capabilities.title, ...cv.capabilities.map(capabilityBlock)),
    section(sections.experience.title, ...cv.experience.map(jobBlock)),
    section(sections.testimonials.title, ...cv.testimonials.map(quoteBlock)),
    section(sections.education.title, list(cv.education.map(factLine(' · ')))),
    section(sections.languages.title, list(cv.languages.map(factLine(': ')))),
    section(sections.workStyle.title, list(cv.workStyle))
  );

  return `${document}\n`;
}

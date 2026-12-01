import { TestBed } from '@angular/core/testing';

import { CvData, SupportedLang } from '@core/interfaces/portfolio.interfaces';
import { BlogService } from '@core/services/blog.service';

import { CV_DATA, DEFAULT_CV_LANG } from './cv.data';

import { describe, expect, it } from 'vitest';

const BLOG_URL = 'https://rootdevs.es/blog/';
const MONTH_YEAR = /^(0[1-9]|1[0-2])\/\d{4}$/;
const LANGS = Object.keys(CV_DATA) as SupportedLang[];

const allLinks = (cv: CvData): string[] => [
  ...cv.profiles.map((link) => link.href),
  ...cv.projects.flatMap((project) => project.links.map((link) => link.href)),
];

describe('CV_DATA', () => {
  it('has a CV for every supported language and falls back to Spanish', () => {
    expect(LANGS.sort()).toEqual(['en', 'es', 'pt']);
    expect(DEFAULT_CV_LANG).toBe('es');
  });

  describe.each(LANGS)('%s', (lang) => {
    const cv = CV_DATA[lang];

    // ATS parsers expect MM/YYYY dates; "present" is the only open end allowed.
    it('dates every job as MM/YYYY', () => {
      for (const job of cv.experience) {
        expect(job.startDate, job.role).toMatch(MONTH_YEAR);
        expect(job.endDate === 'present' || MONTH_YEAR.test(job.endDate), job.role).toBe(true);
      }
    });

    it('lists the most recent job first', () => {
      const toKey = (date: string): string => `${date.slice(3)}${date.slice(0, 2)}`;
      const starts = cv.experience.map((job) => toKey(job.startDate));

      expect(starts).toEqual([...starts].sort().reverse());
    });

    // The PDFs are rendered from this page, so a site-relative link would point to wherever it was printed.
    it('only links to absolute https addresses, except the downloads', () => {
      const hrefs = allLinks(cv);

      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) {
        expect(href.startsWith('https://'), href).toBe(true);
      }
    });

    it('includes the GitHub profile', () => {
      expect(cv.profiles.map((link) => link.href)).toContain('https://github.com/anbreaker');
    });

    // A broken "how I built it" link would send a recruiter to the blog list instead of the case study.
    it('links project posts to registered posts', () => {
      const blog = TestBed.inject(BlogService);
      const postLinks = cv.projects
        .flatMap((project) => project.links)
        .filter((link) => link.href.startsWith(BLOG_URL));

      expect(postLinks.length).toBeGreaterThan(0);
      for (const link of postLinks) {
        expect(blog.getPostBySlug(link.href.replace(BLOG_URL, '')), link.href).toBeDefined();
      }
    });

    // Translations change words, never facts: a date or link that drifts in one language is a bug.
    it('keeps the same facts as the Spanish CV', () => {
      const es = CV_DATA.es;
      const facts = (data: CvData): unknown => ({
        contact: data.contact.slice(1),
        dates: data.experience.map((job) => [job.startDate, job.endDate]),
        links: allLinks(data),
        name: data.name,
        stats: data.projects.map((project) => project.stats?.map((stat) => stat.value)),
      });

      expect(facts(cv)).toEqual(facts(es));
    });

    it('only offers PDFs that exist in Spanish or Portuguese', () => {
      for (const link of cv.downloads) {
        expect(link.href).toMatch(/^\/assets\/cv\/cv-francisco-javier-antunez(-ats)?(-pt)?\.pdf$/);
      }
    });
  });

  // No English PDF: it would travel without the page and imply spoken English.
  it('offers the Spanish PDFs on the English CV, labelled as Spanish', () => {
    expect(CV_DATA.en.downloads.map((link) => link.href)).toEqual(
      CV_DATA.es.downloads.map((link) => link.href)
    );
    for (const link of CV_DATA.en.downloads) {
      expect(link.label).toContain('Spanish');
    }
  });

  it('offers the Portuguese PDFs on the Portuguese CV', () => {
    expect(CV_DATA.pt.downloads.map((link) => link.href)).toEqual([
      '/assets/cv/cv-francisco-javier-antunez-pt.pdf',
      '/assets/cv/cv-francisco-javier-antunez-ats-pt.pdf',
    ]);
  });
});

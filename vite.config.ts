import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import angular from '@analogjs/vite-plugin-angular';

import { Marked } from 'marked';
import { defineConfig, Plugin } from 'vite';

import { BLOG_POSTS } from './src/app/core/const/blog-posts';
import { buildCvMarkdown, CV_MARKDOWN_PATH } from './src/app/core/utils/cv-markdown';
import { buildLlmsTxt, LLMS_TXT_PATH } from './src/app/core/utils/llms-txt';
import { buildPostHtml, postHtmlPath } from './src/app/core/utils/post-html';
import { buildRssFeed, RSS_FEED_LANGS, rssFeedPath } from './src/app/core/utils/rss-feed';
import { buildSitemap, SITEMAP_PATH } from './src/app/core/utils/sitemap';
import { CV_DATA, DEFAULT_CV_LANG } from './src/app/features/cv/cv.data';
import { PROJECTS_DATA } from './src/app/features/projects/projects.data';

const environmentFileByMode: Record<string, string> = {
  demo: 'environment.demo.ts',
  dev: 'environment.dev.ts',
  development: 'environment.dev.ts',
  preproduction: 'environment.preproduction.ts',
  prod: 'environment.prod.ts',
  production: 'environment.prod.ts',
  test: 'environment.test.ts',
};

const SITE_URL = 'https://rootdevs.es';

/** Emits one RSS feed per language (dist/rss/<lang>.xml) from the blog posts and their translations. */
function rssFeeds(): Plugin {
  return {
    apply: 'build',
    name: 'rss-feeds',
    generateBundle() {
      const markdown = new Marked();

      for (const lang of RSS_FEED_LANGS) {
        const translations = JSON.parse(
          readFileSync(resolve(__dirname, `public/assets/i18n/${lang}.json`), 'utf8')
        ) as object;

        this.emitFile({
          fileName: rssFeedPath(lang),
          source: buildRssFeed({
            contentHtml: (post) =>
              markdown.parse(
                readFileSync(
                  resolve(__dirname, `public/assets/blog/${lang}/${post.slug}.md`),
                  'utf8'
                ),
                { async: false }
              ),
            imageLength: (path) => statSync(resolve(__dirname, 'public', `.${path}`)).size,
            lang,
            posts: BLOG_POSTS,
            siteUrl: SITE_URL,
            translations,
          }),
          type: 'asset',
        });
      }
    },
  };
}

/** Emits dist/llms.txt (https://llmstxt.org) listing the blog posts and main pages for AI agents. */
function llmsTxt(): Plugin {
  return {
    apply: 'build',
    name: 'llms-txt',
    generateBundle(): void {
      this.emitFile({
        fileName: LLMS_TXT_PATH,
        source: buildLlmsTxt({
          posts: BLOG_POSTS,
          siteUrl: SITE_URL,
          translations: JSON.parse(
            readFileSync(resolve(__dirname, 'public/assets/i18n/en.json'), 'utf8')
          ) as object,
        }),
        type: 'asset',
      });
    },
  };
}

/** Emits dist/cv.md, the plain-text CV that llms.txt links for AI agents. */
function cvMarkdown(): Plugin {
  return {
    apply: 'build',
    name: 'cv-markdown',
    generateBundle(): void {
      this.emitFile({
        fileName: CV_MARKDOWN_PATH,
        source: buildCvMarkdown({ cv: CV_DATA[DEFAULT_CV_LANG], siteUrl: SITE_URL }),
        type: 'asset',
      });
    },
  };
}

/** Emits dist/sitemap.xml, the sitemap robots.txt points to. */
function sitemap(): Plugin {
  return {
    apply: 'build',
    name: 'sitemap',
    generateBundle(): void {
      this.emitFile({
        fileName: SITEMAP_PATH,
        source: buildSitemap({
          posts: BLOG_POSTS,
          projectIds: PROJECTS_DATA.filter((project) => project.detail).map(
            (project) => project.id
          ),
          siteUrl: SITE_URL,
        }),
        type: 'asset',
      });
    },
  };
}

/**
 * Writes dist/blog/<slug>/index.html for every post: the built index.html with the post's
 * title, description, Open Graph and BlogPosting, for crawlers that do not run JavaScript.
 * Runs after the bundle is written so it starts from the final index.html.
 */
function postPages(): Plugin {
  return {
    apply: 'build',
    name: 'post-pages',
    writeBundle({ dir }): void {
      if (!dir) return;
      const indexHtml = readFileSync(resolve(dir, 'index.html'), 'utf8');
      const translations = JSON.parse(
        readFileSync(resolve(__dirname, 'public/assets/i18n/en.json'), 'utf8')
      ) as object;

      for (const post of BLOG_POSTS) {
        const file = resolve(dir, postHtmlPath(post));
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, buildPostHtml({ indexHtml, post, siteUrl: SITE_URL, translations }));
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const environmentFile = resolve(
    __dirname,
    'src/environments',
    environmentFileByMode[mode] ?? 'environment.ts'
  );

  return {
    envPrefix: 'NG_APP_',
    root: 'src',
    publicDir: '../public',

    build: {
      outDir: '../dist',
      emptyOutDir: true,
      rolldownOptions: {
        checks: {
          pluginTimings: false,
        },
      },
    },

    plugins: [
      angular({
        tsconfig: '../tsconfig.json',
      }),
      rssFeeds(),
      llmsTxt(),
      cvMarkdown(),
      sitemap(),
      postPages(),
    ],

    resolve: {
      alias: [
        { find: '../environments/environment', replacement: environmentFile },
        { find: '@environments/environment', replacement: environmentFile },
        { find: '@assets', replacement: '/assets' },
        { find: '@components', replacement: '/app/components' },
        { find: '@core', replacement: '/app/core' },
        { find: '@environments', replacement: '/environments' },
        { find: '@features', replacement: '/app/features' },
        { find: '@i18n', replacement: '/i18n' },
        { find: '@pages', replacement: '/app/pages' },
        { find: '@shared', replacement: '/app/shared' },
        { find: '@styles', replacement: '/styles' },
      ],
    },

    server: {
      port: 4200,
      open: true,
      hmr: true,
    },
  };
});

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://cleanmailapp.com';
const BLOG_CONTENT_DIRECTORY = './src/content/blog';
const FRONTMATTER_DATE_PATTERN = /^(updated|date):\s*"?(\d{4}-\d{2}-\d{2})"?\s*$/gm;
const FRONTMATTER_DRAFT_PATTERN = /^draft:\s*true\s*$/m;
const BUILT_SITE_DIRECTORY = fileURLToPath(new URL('./dist/', import.meta.url));
const PAGE_IMAGE_PATTERN = /(?:src|poster)="(\/[^"?#]+\.(?:webp|png|jpe?g))/g;
const SITEMAP_IMAGE_PREFIX = '/cleanmail-';

// ponytail: lastmod only where we know the real date (each post's own frontmatter), never a build-time stamp on every URL.
function readPostLastModified() {
  const lastModifiedByUrl = new Map();
  for (const fileName of readdirSync(BLOG_CONTENT_DIRECTORY).filter((name) => name.endsWith('.md'))) {
    const source = readFileSync(`${BLOG_CONTENT_DIRECTORY}/${fileName}`, 'utf8');
    if (FRONTMATTER_DRAFT_PATTERN.test(source)) continue;
    const dates = [...source.matchAll(FRONTMATTER_DATE_PATTERN)].map((match) => match[2]).sort();
    if (dates.length === 0) continue;
    lastModifiedByUrl.set(`${SITE_URL}/blog/${fileName.replace(/\.md$/, '')}`, dates[dates.length - 1]);
  }
  const newestPostDate = [...lastModifiedByUrl.values()].sort().at(-1);
  if (newestPostDate) lastModifiedByUrl.set(`${SITE_URL}/blog`, newestPostDate);
  return lastModifiedByUrl;
}

const postLastModifiedByUrl = readPostLastModified();

// Each page lists its own Cleanmail screenshots in the sitemap, read from the built page, so image search files them under the brand and the list can never drift from what the page shows.
function readPageImages(pageUrl) {
  const pagePath = new URL(pageUrl).pathname.replace(/\/$/, '') || '/index';
  const builtFile = `${BUILT_SITE_DIRECTORY}${pagePath.slice(1)}.html`;
  if (!existsSync(builtFile)) return [];
  const html = readFileSync(builtFile, 'utf8');
  const imagePaths = new Set([...html.matchAll(PAGE_IMAGE_PATTERN)].map((match) => match[1]).filter((path) => path.startsWith(SITEMAP_IMAGE_PREFIX)));
  return [...imagePaths].map((path) => ({ url: `${SITE_URL}${path}` }));
}

// https://astro.build/config
import aiAssets from './src/integrations/ai-assets.mjs';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [aiAssets(SITE_URL), sitemap({ filter: (page) => !/\/(coming-soon|checkout-success|checkout-cancel|portal-return|r|get|meta|(terms|privacy)\/\d{4}-\d{2}-\d{2}(-early)?)$/.test(page),
    serialize(item) {
      const lastModified = postLastModifiedByUrl.get(item.url.replace(/\/$/, ''));
      const images = readPageImages(item.url);
      return { ...item, ...(lastModified ? { lastmod: lastModified } : {}), ...(images.length ? { img: images } : {}) };
    } })],
});

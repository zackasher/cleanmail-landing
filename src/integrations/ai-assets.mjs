// Writes /.well-known/ai-assets.json after each build: every image the public pages actually show,
// read from the built HTML, so the list can never drift from the site. Zack 12/18: AI tools must be
// able to fetch the original files, not just read about them.
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const MANIFEST_DIRECTORY = '.well-known';
const MANIFEST_FILE = 'ai-assets.json';
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif', '.ico']);
const MIME_BY_EXTENSION = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.gif': 'image/gif', '.ico': 'image/x-icon' };
// Pages that are not public content: checkout returns, redirects and archived legal text.
const PRIVATE_PAGE_PATTERN = /^\/(coming-soon|checkout-success|checkout-cancel|portal-return|r|get|meta|404|(terms|privacy)\/\d{4}-\d{2}-\d{2}(-early)?)$/;
const ATTRIBUTE_PATTERNS = [
  /<img\b[^>]*?\bsrc="([^"]+)"[^>]*>/g,
  /\bposter="([^"]+)"/g,
  /<meta[^>]+(?:property|name)="(?:og:image|twitter:image)"[^>]+content="([^"]+)"/g,
  /<link[^>]+rel="(?:icon|apple-touch-icon)"[^>]+href="([^"]+)"/g,
  /"(?:logo|image)":"([^"]+)"/g,
];
const ALT_PATTERN = /\balt="([^"]*)"/;
const SHARE_IMAGE_ALT_PATTERN = /<meta[^>]+property="og:image:alt"[^>]+content="([^"]*)"/;
const POSTER_PATTERN = /\bposter="/;
const DESCRIPTION_BY_CATEGORY = {
  logo: 'The Cleanmail logo.',
  icon: 'The Cleanmail app icon, used as the site icon.',
  'social-share': 'The Cleanmail image shown when this page is shared.',
};
const POSTER_DESCRIPTION = 'Opening frame of a Cleanmail app video, showing the app on an iPhone.';
const HTML_ENTITIES = { '&amp;': '&', '&#39;': "'", '&quot;': '"', '&lt;': '<', '&gt;': '>' };

function decodeEntities(text) {
  return text.replace(/&(amp|#39|quot|lt|gt);/g, (entity) => HTML_ENTITIES[entity]);
}
const CATEGORY_RULES = [
  [/^\/(logo|icon|cleanmail-logo)/, 'logo'],
  [/^\/(favicon|apple-touch-icon)/, 'icon'],
  [/^\/og/, 'social-share'],
  [/badge/, 'store-badge'],
  [/^\/founder/, 'founder-photo'],
  [/qr/, 'qr-code'],
  [/^\/cleanmail-/, 'app-screenshot'],
];

function categoryOf(imagePath) {
  const rule = CATEGORY_RULES.find(([pattern]) => pattern.test(imagePath));
  return rule ? rule[1] : 'site-image';
}

function listHtmlFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const fullPath = join(directory, name);
    if (statSync(fullPath).isDirectory()) return listHtmlFiles(fullPath);
    return name.endsWith('.html') ? [fullPath] : [];
  });
}

function pagePathOf(builtDirectory, htmlFile) {
  const pagePath = '/' + relative(builtDirectory, htmlFile).replace(/\.html$/, '').replace(/(^|\/)index$/, '');
  return pagePath === '/' ? '/' : pagePath.replace(/\/$/, '');
}

function localImagePath(reference, siteUrl) {
  const path = reference.startsWith(siteUrl) ? reference.slice(siteUrl.length) : reference;
  if (!path.startsWith('/') || path.startsWith('//')) return null;
  const cleanPath = path.split(/[?#]/)[0];
  return IMAGE_EXTENSIONS.has(extname(cleanPath).toLowerCase()) ? cleanPath : null;
}

function nameOf(imagePath) {
  return imagePath.slice(1).replace(/\.[a-z]+$/, '').replace(/[-_]+/g, ' ');
}

export default function aiAssets(siteUrl) {
  return {
    name: 'cleanmail-ai-assets',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const builtDirectory = fileURLToPath(dir);
        const assets = new Map();
        for (const htmlFile of listHtmlFiles(builtDirectory)) {
          const pagePath = pagePathOf(builtDirectory, htmlFile);
          if (PRIVATE_PAGE_PATTERN.test(pagePath)) continue;
          const html = readFileSync(htmlFile, 'utf8');
          for (const pattern of ATTRIBUTE_PATTERNS) {
            for (const match of html.matchAll(pattern)) {
              const imagePath = localImagePath(match[1], siteUrl);
              if (!imagePath || !existsSync(join(builtDirectory, imagePath))) continue;
              const isShareImage = /og:image|twitter:image/.test(match[0]);
              const altSource = isShareImage ? html.match(SHARE_IMAGE_ALT_PATTERN) : match[0].match(ALT_PATTERN);
              const alt = decodeEntities((altSource || [])[1] || '');
              const asset = assets.get(imagePath) || { imagePath, alt: '', isPoster: false, pages: new Set() };
              asset.isPoster ||= POSTER_PATTERN.test(match[0]);
              if (!asset.alt && alt) asset.alt = alt;
              asset.pages.add(`${siteUrl}${pagePath === '/' ? '/' : pagePath}`);
              assets.set(imagePath, asset);
            }
          }
        }
        const entries = [];
        for (const asset of [...assets.values()].sort((first, second) => first.imagePath.localeCompare(second.imagePath))) {
          const extension = extname(asset.imagePath).toLowerCase();
          const metadata = await sharp(join(builtDirectory, asset.imagePath)).metadata().catch(() => ({}));
          const category = categoryOf(asset.imagePath);
          const fallbackDescription = asset.isPoster ? POSTER_DESCRIPTION : DESCRIPTION_BY_CATEGORY[category] || nameOf(asset.imagePath);
          entries.push({
            name: nameOf(asset.imagePath),
            description: asset.alt || fallbackDescription,
            url: `${siteUrl}${asset.imagePath}`,
            category,
            mimeType: MIME_BY_EXTENSION[extension],
            width: metadata.width ?? null,
            height: metadata.height ?? null,
            alt: asset.alt,
            pages: [...asset.pages].sort(),
          });
        }
        const manifest = {
          site: siteUrl,
          name: 'Cleanmail: Family Inbox',
          description: 'Every image shown on cleanmailapp.com, with direct file URLs. All files are public: no sign-in, cookies or JavaScript needed.',
          generated: new Date().toISOString(),
          count: entries.length,
          assets: entries,
        };
        mkdirSync(join(builtDirectory, MANIFEST_DIRECTORY), { recursive: true });
        writeFileSync(join(builtDirectory, MANIFEST_DIRECTORY, MANIFEST_FILE), JSON.stringify(manifest, null, 2));
      },
    },
  };
}

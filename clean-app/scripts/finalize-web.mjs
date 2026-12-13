import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist-web');
const DOMAIN = 'labs.lennouille.fr';

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('[finalize] dist-web/index.html introuvable. Lancez d\'abord vite build.');
  process.exit(1);
}

fs.writeFileSync(path.join(distDir, 'CNAME'), `${DOMAIN}\n`, 'utf8');
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');
fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: https://${DOMAIN}/sitemap.xml\n`,
  'utf8'
);

fs.writeFileSync(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://${DOMAIN}/</loc></url></urlset>\n`,
  'utf8'
);

console.log(`[finalize] CNAME (${DOMAIN}), .nojekyll et robots.txt écrits dans dist-web/.`);

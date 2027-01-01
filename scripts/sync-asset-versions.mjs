import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

export const ASSET_VERSION = '20270101.2';

const SKIP_DIRS = new Set(['dist', 'HOSTINGER-FINAL', 'node_modules', '.git', 'scratch', 'public']);

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walkHtml(path.join(dir, entry.name), out);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

function syncFile(filePath, replacer) {
  const original = fs.readFileSync(filePath, 'utf8');
  const updated = replacer(original);
  if (updated !== original) {
    fs.writeFileSync(filePath, updated, 'utf8');
    return true;
  }
  return false;
}

function run() {
  let changed = 0;

  // 1. Sync HTML references to /src/js/main.js and /src/styles/components.css
  const htmlFiles = walkHtml(ROOT);
  for (const file of htmlFiles) {
    const didChange = syncFile(file, (txt) => {
      let next = txt.replace(
        /(\/src\/js\/main\.js)(?:\?v=[^"'>\s]+)?/g,
        `$1?v=${ASSET_VERSION}`
      );
      next = next.replace(
        /(\/src\/styles\/components\.css)(?:\?v=[^"'>\s]+)?/g,
        `$1?v=${ASSET_VERSION}`
      );
      return next;
    });
    if (didChange) changed++;
  }

  // 2. Sync src/js/main.js module imports
  const mainJs = path.join(ROOT, 'src', 'js', 'main.js');
  if (fs.existsSync(mainJs)) {
    const didChange = syncFile(mainJs, (txt) =>
      txt.replace(/(\.\/[A-Za-z0-9_-]+\.js)(?:\?v=[^"'\s]+)?/g, `$1?v=${ASSET_VERSION}`)
    );
    if (didChange) changed++;
  }

  // 3. Sync src/js/i18n.js version constant and dictionary/whatsapp imports
  const i18nJs = path.join(ROOT, 'src', 'js', 'i18n.js');
  if (fs.existsSync(i18nJs)) {
    const didChange = syncFile(i18nJs, (txt) => {
      let next = txt.replace(
        /export const I18N_DICT_VERSION = '[^']+';/,
        `export const I18N_DICT_VERSION = '${ASSET_VERSION}';`
      );
      next = next.replace(
        /(\.\.\/i18n\/(?:pt|en|es)\.js)(?:\?v=[^"'\s]+)?/g,
        `$1?v=${ASSET_VERSION}`
      );
      next = next.replace(
        /(\.\/whatsapp\.js)(?:\?v=[^"'\s]+)?/g,
        `$1?v=${ASSET_VERSION}`
      );
      return next;
    });
    if (didChange) changed++;
  }

  console.log(`[sync-asset-versions] Standardized asset version ?v=${ASSET_VERSION} (${changed} file(s) updated across ${htmlFiles.length} HTML pages).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run();
}

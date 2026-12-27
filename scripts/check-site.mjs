// Run after building: node scripts/check-site.mjs [--base /lab/]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: { base: { type: 'string' }, dist: { type: 'string' } } });
const dist = values.dist ?? fileURLToPath(new URL('../dist/', import.meta.url));
if (!existsSync(join(dist, 'index.html'))) {
  console.error('未找到 ' + join(dist, 'index.html') + '，请先构建网站。');
  process.exit(1);
}

// Compare path spelling exactly, even on case-insensitive development machines.
const files = new Set(
  readdirSync(dist, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dist, join(entry.parentPath, entry.name)).split(sep).join('/')),
);
const pages = new Map();
const errors = [];
const origin = 'https://site.invalid';

// Read Astro's static markup only. Skip comments, embedded code and quoted '>' characters.
for (const file of files) {
  if (/^_astro\/.*\.(png|jpe?g)$/i.test(file)) {
    errors.push(`${file} 原图进入构建目录，请将未使用的图片移至 src/assets/originals/`);
  }
  if (!file.endsWith('.html')) continue;
  const html = readFileSync(join(dist, file), 'utf8').replace(
    /<!--[\s\S]*?-->|<(script|style|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,
    '',
  );
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  const ids = new Set();
  const links = [];
  let lang,
    h1 = 0;
  for (const [, tag, attributes] of html.matchAll(/<([a-z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/gi)) {
    const attrs = new Map();
    for (const [, name, dq, sq, bare] of attributes.matchAll(
      /([^\s"'=<>/]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+))/g,
    )) {
      attrs.set(name.toLowerCase(), (dq ?? sq ?? bare).replaceAll('&amp;', '&'));
    }

    const id = attrs.get('id');
    if (id !== undefined) {
      if (ids.has(id)) errors.push(`${file} 重复的 id="${id}"`);
      ids.add(id);
    }
    const name = tag.toLowerCase();
    if (name === 'html') lang = attrs.get('lang');
    if (name === 'h1') h1++;
    if (name === 'img' && attrs.has('srcset')) {
      for (const candidate of attrs.get('srcset').split(',')) {
        links.push({ attr: 'srcset', value: candidate.trim().split(/\s+/)[0] });
      }
    }
    if (name === 'img' || attrs.has('href')) {
      const attr = name === 'img' ? 'src' : 'href';
      const value = attrs.get(attr)?.trim();
      if (!value) errors.push(`${file} <${name}> 缺少有效的 ${attr}`);
      else links.push({ attr, value });
    }
  }
  if (!lang?.trim()) errors.push(`${file} 缺少 html lang`);
  if (h1 !== 1) errors.push(`${file} 应有 1 个 h1，实际有 ${h1} 个`);
  if (!/<title\b[^>]*>\s*[^<\s][^<]*<\/title>/i.test(head)) errors.push(`${file} 缺少有效的 title`);
  pages.set(file, { ids, links });
}

const icon = pages.get('index.html').links.find(({ value }) => /^\/.*\bfavicon\.svg(?:[?#]|$)/.test(value));
const base = values.base ?? icon?.value.split('favicon.svg')[0] ?? '/';
const prefix = new URL('/' + base.replace(/^\/+|\/+$/g, ''), origin).pathname.replace(/\/?$/, '/');

// Resolve links as the browser would, then map directory URLs to static index files.
let count = 0;
for (const [file, { links }] of pages) {
  const route = file
    .split('/')
    .map(encodeURIComponent)
    .join('/')
    .replace(/(^|\/)index\.html$/, '$1');
  const page = new URL(prefix + route, origin);
  for (const { attr, value } of links) {
    // A custom 404 may be served at arbitrary paths.
    if (file === '404.html' && !/^[/#]/.test(value)) continue;
    const label = `${file} ${attr}="${value}"`;
    try {
      const url = new URL(value, page);
      if (url.origin !== origin) continue;
      count++;
      if (url.pathname === prefix.slice(0, -1)) url.pathname = prefix;
      if (!url.pathname.startsWith(prefix)) {
        errors.push(`${label} 超出站点路径 ${prefix}`);
        continue;
      }
      const path = decodeURIComponent(url.pathname.slice(prefix.length));
      const target = files.has(path) ? path : path.replace(/\/?$/, '/index.html').replace(/^\//, '');
      if (!files.has(target) || (attr !== 'href' && pages.has(target))) {
        errors.push(`${label} 找不到有效的目标文件 ${url.pathname}`);
      } else if (
        url.hash &&
        pages.has(target) &&
        !pages.get(target).ids.has(decodeURIComponent(url.hash.slice(1)))
      ) {
        errors.push(`${label} 在 ${target} 中找不到锚点 ${url.hash}`);
      }
    } catch {
      errors.push(`${label} 地址或编码无效`);
    }
  }
}

if (errors.length) {
  console.error(`站点检查发现 ${errors.length} 个问题\n${errors.join('\n')}`);
  process.exitCode = 1;
} else {
  console.log(`站点检查通过，共 ${pages.size} 个页面，${count} 个站内链接和图片引用。`);
}

// GitHub Actions passes the actual Pages URL, including any custom domain.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = 'output/github-pages';
const dist = resolve(root, output);
const address = new URL(process.env.PAGES_URL || 'https://wcq0630.github.io/li-lab-website/');
const site = address.origin;
const base = address.pathname.replace(/\/?$/, '/');
const env = { ...process.env, SITE_URL: site, BASE_PATH: base };

function runNode(...args) {
  execFileSync(process.execPath, args, { cwd: root, env, stdio: 'inherit' });
}

runNode(process.env.npm_execpath, 'test');
runNode(process.env.npm_execpath, 'run', 'check');
runNode(process.env.npm_execpath, 'run', 'build', '--', '--outDir', output);
runNode('scripts/check-site.mjs', '--dist', dist, '--base', base);

const files = readdirSync(dist, { recursive: true, withFileTypes: true });
for (const file of files) {
  if (file.isDirectory()) continue;
  if (!file.isFile() || !/^(?:OFL\.txt|[\w.-]+\.(?:html|css|js|svg|webp|woff2|xml))$/.test(file.name)) {
    throw new Error('发现不在发布清单中的文件 ' + file.name);
  }
  if (/\.(?:css|html)$/.test(file.name)) {
    const source = readFileSync(join(file.parentPath, file.name), 'utf8');
    for (const [, path] of source.matchAll(/url\(\s*['"]?(\/[^)'"]+)/g)) {
      if (!path.startsWith(base)) throw new Error('样式资源未使用项目路径 ' + path);
    }
  }
}
const sitemap = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const pages = files.filter(file => file.name === 'index.html').length;
if (new Set(locations).size !== pages || locations.some(link => !link.startsWith(site + base))) {
  throw new Error('站点地图地址或页数异常');
}
console.log('Pages 构建已检查，站点地图共 ' + pages + ' 页。');

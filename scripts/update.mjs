// Publish normal site edits. Infrastructure changes can still use a regular git commit and push.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('../', import.meta.url));
const read = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const git = (...args) => execFileSync('git', args, { cwd, stdio: 'inherit' });

function update() {
  if (read('branch', '--show-current') !== 'main') {
    throw new Error('当前不是 main 分支，请检查分支后再发布。');
  }
  if (read('diff', '--cached', '--name-only') || read('ls-files', '-u')) {
    throw new Error('已有暂存内容或合并冲突，请先在 Git 中处理，以免误提交。');
  }

  // Ignore unrelated files on the desktop and local project archives.
  const paths = [
    ':(glob)src/**/*.astro', ':(glob)src/**/*.ts', ':(glob)src/**/*.css',
    ':(glob)src/data/*.json', ':(glob)src/assets/images/**/*.jpg',
    ':(glob)src/assets/images/**/*.jpeg', ':(glob)src/assets/images/**/*.png',
    ':(glob)src/assets/images/**/*.webp', ':(glob)src/assets/images/**/*.svg',
    'public/favicon.svg', 'public/fonts', 'astro.config.mjs', 'package.json',
    'package-lock.json', 'tsconfig.json', 'README.md',
  ];
  const changes = read('ls-files', '-z', '--deduplicate', '--modified', '--others', '--exclude-standard', '--', ...paths);
  if (changes) {
    console.log('正在同步以下网站文件');
    console.log(changes.split('\0').filter(Boolean).join('\n'));
    execFileSync('git', ['--literal-pathspecs', 'add', '-A', '--pathspec-from-file=-', '--pathspec-file-nul'], {
      cwd, input: changes, stdio: ['pipe', 'inherit', 'inherit'],
    });
    const title = process.argv.slice(2).join(' ').trim() || '更新课题组网站 ' + new Date().toLocaleDateString('sv-SE');
    git('commit', '-m', title);
  }
  // Also retries a previously committed update if the network was unavailable.
  git('push', 'origin', 'main');
  console.log('main 已同步到 GitHub。新提交会自动检查并发布，线上更新需要等部署完成。');
  const left = read('-c', 'core.quotePath=false', 'status', '--short');
  if (left) console.log('以下文件未自动发布，如需同步请通过 Git 单独提交。\n' + left);
}

try {
  update();
} catch (error) {
  console.error('未完成发布。' + error.message);
  process.exitCode = 1;
}

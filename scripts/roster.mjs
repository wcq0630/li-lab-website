import { readFileSync } from 'node:fs';
import { academicYear, chinaMonth, groups, masterStatus } from '../src/lib/roster.ts';

const month = process.argv[2] ?? chinaMonth();
if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error('请输入 YYYY-MM 格式的月份，例如 2027-09');
const students = JSON.parse(readFileSync(new URL('../src/data/masters.json', import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
const seen = new Set();
const roster = students.map(record => {
  if (!record.slug || seen.has(record.slug)) throw new Error('个人页网址重复或缺失 ' + record.zh);
  seen.add(record.slug);
  return { ...record, ...masterStatus(record, month) };
});
const start = academicYear(month);
console.log(`硕士名册预览　${month}　${start}–${start + 1} 学年`);
for (const group of groups) {
  const list = roster.filter(person => person.group === group.id);
  if (!list.length) continue;
  const names = list.map(p => p.zh + (p.graduated ? '（' + p.graduated + ' 届）' : ''));
  console.log(`${group.zh} ${list.length} 人　${names.join('、')}`);
}

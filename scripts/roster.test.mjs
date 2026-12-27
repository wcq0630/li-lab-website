import { test } from 'node:test';
import assert from 'node:assert/strict';
import { academicYear, chinaMonth, masterStatus, summary } from '../src/lib/roster.ts';

test('北京时间进入九月才升年级，元旦不变', () => {
  const before = chinaMonth(new Date('2026-08-31T15:59:59Z'));
  const after = chinaMonth(new Date('2026-08-31T16:00:00Z'));
  assert.equal(before, '2026-08');
  assert.equal(after, '2026-09');
  assert.equal(academicYear(before), 2025);
  assert.equal(academicYear(after), 2026);
  const student = { entryYear: 2025 };
  assert.equal(masterStatus(student, before).group, 'msc1');
  assert.equal(masterStatus(student, after).group, 'msc2');
  assert.equal(masterStatus(student, '2027-01').group, 'msc2');
  assert.equal(masterStatus(student, '2027-09').group, 'msc3');
});

test('毕业后立即归档，七八月不提前升级', () => {
  const before = chinaMonth(new Date('2027-06-30T15:59:59Z'));
  const after = chinaMonth(new Date('2027-06-30T16:00:00Z'));
  assert.equal(masterStatus({ entryYear: 2024 }, before).group, 'msc3');
  const alum = masterStatus({ entryYear: 2024 }, after);
  assert.equal(alum.group, 'alumni');
  assert.equal(alum.graduated, 2027);
  assert.match(alum.role.en, /Class of 2027/);
  assert.equal(masterStatus({ entryYear: 2025 }, after).group, 'msc2');
  assert.equal(masterStatus({ entryYear: 2027 }, '2027-08').group, 'incoming');
});

test('提前、延期、暂缓归档与异常日期', () => {
  assert.equal(masterStatus({ entryYear: 2025, graduation: '2027-03' }, '2027-03').group, 'alumni');
  const later = { entryYear: 2024, graduation: '2027-12' };
  assert.equal(masterStatus(later, '2027-09').group, 'extended');
  assert.equal(masterStatus(later, '2027-12').group, 'alumni');
  assert.equal(masterStatus({ entryYear: 2024, graduation: null }, '2030-03').group, 'extended');
  assert.throws(() => masterStatus({ entryYear: 2024, graduation: '2024-08' }, '2026-09'));
  assert.throws(() => masterStatus({ entryYear: 2024, graduation: '2027-13' }, '2026-09'));
  assert.throws(() => masterStatus({ entryYear: '2024' }, '2026-09'));
});

test('只将在读硕士计入统计', () => {
  const ids = ['faculty', 'phd', 'alumni', 'incoming', 'msc1', 'msc2', 'msc3', 'extended'];
  assert.match(summary(ids, '2026-10', 'zh'), /硕士研究生 4 人/);
  assert.match(summary(ids, '2026-10', 'en'), /4 master/);
});

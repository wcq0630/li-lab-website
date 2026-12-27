import type { Lang, Text } from './site';

export const groups = [
  { id: 'faculty', zh: '教师', en: 'Faculty' },
  { id: 'phd', zh: '博士研究生', en: 'PhD students' },
  { id: 'msc3', zh: '研三', en: 'MSc year 3' },
  { id: 'msc2', zh: '研二', en: 'MSc year 2' },
  { id: 'msc1', zh: '研一', en: 'MSc year 1' },
  { id: 'extended', zh: '其他在读硕士', en: 'Other MSc students' },
  { id: 'incoming', zh: '即将入学', en: 'Incoming students' },
  { id: 'alumni', zh: '已毕业', en: 'Alumni' },
] as const;

export type Group = (typeof groups)[number]['id'];
export type Study = {
  entryYear: number;
  // First month as an alumnus. Omit for the normal three-year programme.
  // null keeps the student enrolled until an individual date is known.
  graduation?: string | null;
};

export const calendar = { startMonth: 9, graduationMonth: 7, years: 3 };

function monthKey(year: number, month: number) {
  return year + '-' + String(month).padStart(2, '0');
}

// Use the campus calendar even when the server or reader is abroad.
export function chinaMonth(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit',
  }).formatToParts(now);
  const get = (part: string) => parts.find(p => p.type === part)!.value;
  return get('year') + '-' + get('month');
}

export function academicYear(month: string) {
  const [year, m] = month.split('-').map(Number);
  return m < calendar.startMonth ? year - 1 : year;
}

export function masterStatus(study: Study, month: string): { group: Group; role: Text; graduated?: number } {
  const { entryYear, graduation = monthKey(entryYear + calendar.years, calendar.graduationMonth) } = study;
  if (!Number.isInteger(entryYear) || entryYear < 1900 || entryYear > 9999 ||
    (graduation !== null && (!/^\d{4}-(0[1-9]|1[0-2])$/.test(graduation) ||
      graduation <= monthKey(entryYear, calendar.startMonth)))) {
    throw new Error('请检查硕士入学年份或毕业月份 ' + JSON.stringify(study));
  }
  if (graduation && month >= graduation) {
    const graduated = Number(graduation.slice(0, 4));
    return {
      group: 'alumni', graduated,
      role: { zh: graduated + ' 届硕士毕业生', en: 'MSc, Class of ' + graduated },
    };
  }
  const year = academicYear(month) - entryYear + 1;
  const group = year < 1 ? 'incoming' : year > 3 ? 'extended' : (['msc1', 'msc2', 'msc3'] as const)[year - 1];
  const label = groups.find(g => g.id === group)!;
  const suffix = group === 'extended' ? '' : ' · ' + label.zh;
  const en = year < 1 ? 'Incoming MSc student' : 'MSc student' + (year <= 3 ? ', year ' + year : '');
  return {
    group,
    role: { zh: entryYear + ' 级硕士研究生' + suffix, en: en + ' · ' + entryYear + ' cohort' },
  };
}

export function summary(ids: Group[], month: string, lang: Lang) {
  const start = academicYear(month);
  const faculty = ids.filter(g => g === 'faculty').length;
  const phd = ids.filter(g => g === 'phd').length;
  const msc = ids.filter(g => g.startsWith('msc') || g === 'extended').length;
  const year = start + '–' + (start + 1);
  return lang === 'zh'
    ? `${year} 学年\n教师 ${faculty} 人，博士研究生 ${phd} 人，硕士研究生 ${msc} 人。`
    : `${year} · ${faculty} faculty, ${phd} PhD students and ${msc} master’s students.`;
}

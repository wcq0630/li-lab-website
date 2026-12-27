import { bindFilters, groupFrom } from './filters';
import { followCalendar, studyStatus } from './roster-browser';
import { summary, type Group } from './roster';

const normalize = (value: string) => value.toLowerCase().replace(/[\s-]+/g, '');

export function setupDirectory() {
  const lang = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
  const bar = document.querySelector<HTMLElement>('.filter-bar')!;
  const buttons = [...bar.querySelectorAll('button')];
  const count = bar.querySelector('[role=status]')!;
  const search = bar.querySelector('input')!;
  const empty = document.querySelector<HTMLElement>('#empty')!;
  const sections = [...document.querySelectorAll<HTMLElement>('section[data-group]')];
  const directories = new Map(sections.map(s => [s.dataset.group, s.querySelector('.directory')!]));
  const people = Array.from(document.querySelectorAll<HTMLAnchorElement>('.person'), link => ({
    link, group: link.closest<HTMLElement>('section')!.dataset.group as Group,
    names: normalize(link.dataset.names!), years: '', graduated: 0,
  }));

  function render(query: URLSearchParams) {
    let group = groupFrom(query);
    if (!directories.has(group)) group = '';
    let q = query.get('q') ?? '';
    const matches = (p: typeof people[number]) => !q || p.names.includes(normalize(q)) || p.years.includes(normalize(q));

    // A bookmarked profile may have moved up a year since the link was saved.
    const target = people.find(p => '#' + p.link.id === location.hash);
    if (target && ((group && target.group !== group) || !matches(target))) {
      if (group) group = target.group;
      if (!matches(target)) q = '';
      query.delete('memberFilter');
      if (group) query.set('group', group);
      if (!q) query.delete('q');
      history.replaceState(null, '', '?' + query + location.hash);
      window.dispatchEvent(new Event('filterschange'));
    }

    if (search.value !== q) search.value = q;
    for (const button of buttons) {
      const selected = button.dataset.id === group;
      button.setAttribute('aria-pressed', String(selected));
      button.hidden = !selected && !!button.dataset.id && !directories.get(button.dataset.id)!.childElementCount;
    }
    const params = new URLSearchParams();
    if (group) params.set('group', group);
    if (q) params.set('q', q);
    let total = 0;
    for (const person of people) {
      person.link.hidden = !!(group && group !== person.group) || !matches(person);
      if (person.link.hidden) continue;
      person.link.search = params.toString();
      total++;
    }
    for (const section of sections) section.hidden = !section.querySelector('.person:not([hidden])');
    count.textContent = total + (lang === 'zh' ? ' 人' : total === 1 ? ' person' : ' people');
    empty.hidden = total > 0;
  }

  followCalendar(month => {
    for (const person of people) {
      if (!person.link.dataset.study) continue;
      const status = studyStatus(person.link, month);
      person.group = status.group;
      person.graduated = status.graduated ?? 0;
      person.years = status.entryYear + '级 ' + (status.graduated ? status.graduated + '届' : '');
      person.link.querySelector('.study-role')!.textContent = status.role[lang];
      const year = directories.get(person.group)!.parentElement!.querySelector('small');
      if (year) year.textContent = status.entryYear + (lang === 'zh' ? ' 级硕士研究生' : ' cohort');
    }
    // Move the existing anchors only when their placement has changed since the build.
    const sorted = people.slice().sort((a, b) => b.graduated - a.graduated);
    for (const [id, directory] of directories) {
      const links = sorted.filter(p => p.group === id).map(p => p.link);
      if (links.some((link, i) => directory.children[i] !== link)) directory.replaceChildren(...links);
    }
    document.querySelector('.summary')!.textContent = summary(people.map(p => p.group), month, lang);
    render(new URLSearchParams(location.search));
  });

  const update = bindFilters(render);
  window.addEventListener('hashchange', () => render(new URLSearchParams(location.search)));
  buttons.forEach(button => button.addEventListener('click', () => {
    update({ group: button.dataset.id!, memberFilter: '', from: '' });
  }));
  search.addEventListener('input', () => update({ q: search.value }, true));
  empty.querySelector('button')!.addEventListener('click', () => {
    update({ group: '', memberFilter: '', q: '', from: '' });
    search.focus();
  });
  bar.hidden = false;
}

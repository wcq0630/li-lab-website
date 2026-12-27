export type Lang = 'zh' | 'en';
export type Text = Record<Lang, string>;

export function languagePaths() {
  return (['zh', 'en'] as const).map((lang) => ({
    params: { lang: lang === 'zh' ? undefined : 'en' },
    props: { lang },
  }));
}

export const nav = {
  home: { zh: '首页', en: 'Home' },
  research: { zh: '研究方向', en: 'Research' },
  members: { zh: '团队成员', en: 'People' },
  publications: { zh: '发表论文', en: 'Publications' },
  life: { zh: '组内相册', en: 'Lab photos' },
  contact: { zh: '联系我们', en: 'Contact' },
};
export type Route = keyof typeof nav;
export const routes = Object.keys(nav) as Route[];
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function url(lang: Lang, route: Route = 'home', slug?: string) {
  const prefix = lang === 'zh' ? base : base + 'en/';
  return prefix + (route === 'home' ? '' : route + '/') + (slug ? slug + '/' : '');
}

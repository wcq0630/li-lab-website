// Read the same URL on initial load, on browser navigation and after a change.
// Use one history entry per search session instead of one per keystroke.
export function bindFilters(render: (query: URLSearchParams) => void) {
  let typing = false;
  function restore() {
    typing = false;
    render(new URLSearchParams(location.search));
  }
  window.addEventListener('popstate', restore);
  window.addEventListener('pageshow', restore);
  restore();

  return (filters: Record<string, string>, input = false) => {
    const url = new URL(location.href);
    url.hash = '';
    for (const [key, value] of Object.entries(filters)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) {
      if (input && typing) history.replaceState(null, '', url);
      else history.pushState(null, '', url);
      window.dispatchEvent(new Event('filterschange'));
    }
    typing = input;
    render(url.searchParams);
  };
}

const legacyGroups: Record<string, string> = {
  PI: 'faculty',
  博士研究生: 'phd',
  研三: 'msc3',
  研二: 'msc2',
  研一: 'msc1',
  已毕业: 'alumni',
};

export function groupFrom(query: URLSearchParams) {
  const legacy = query.get('memberFilter') || '';
  return query.get('group') ?? (Object.hasOwn(legacyGroups, legacy) ? legacyGroups[legacy] : '');
}

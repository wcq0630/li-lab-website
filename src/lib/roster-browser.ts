import { chinaMonth, masterStatus, type Study } from './roster';

export function studyStatus(element: HTMLElement, month: string) {
  const study: Study = JSON.parse(element.dataset.study!);
  return { ...masterStatus(study, month), entryYear: study.entryYear };
}

// Recheck after restoring a tab, and on pages left open across a change of month.
export function followCalendar(render: (month: string) => void) {
  let current = '';
  function refresh() {
    const month = chinaMonth();
    if (month === current) return;
    current = month;
    render(month);
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  window.setInterval(refresh, 60_000);
}

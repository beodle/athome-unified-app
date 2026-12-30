function calendarIsCompact() {
  return window.innerWidth <= 700; // ui/cal.css의 좁은 화면 기준과 같다
}
function calendarInitialView() {
  return calendarIsCompact() ? 'list' : 'grid';
}

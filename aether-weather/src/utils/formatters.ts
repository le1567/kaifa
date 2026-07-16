const WEEKDAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

export function formatDate(iso: string): string {
  const date = new Date(iso);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = WEEKDAYS[date.getDay()];
  return `${month}月${day}日 ${weekday}`;
}

export function formatDay(iso: string): string {
  const date = new Date(iso);
  return WEEKDAYS[date.getDay()];
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

export function formatHour(iso: string): string {
  return iso.slice(11, 16);
}

export function formatNumber(value: number, digits = 0): string {
  return value.toFixed(digits);
}

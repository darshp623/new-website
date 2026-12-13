/** Calendar dates, independent of browser timezone. Day is omitted when unknown. */
export interface EmploymentDate {
  year: number;
  month: number;
  day?: number;
}
export interface EmploymentPeriod {
  start: EmploymentDate;
  end: EmploymentDate | null;
  /** Retain documented durations when historical day precision is unavailable. */
  historicalMonths?: number;
}
const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
export function formatEmploymentDate(date: EmploymentDate): string {
  return `${months[date.month - 1]} ${date.year}`;
}
export function isActiveEmployment(period: EmploymentPeriod): boolean {
  return period.end === null;
}
export function completedMonths(
  start: EmploymentDate,
  end: EmploymentDate,
): number {
  let count = (end.year - start.year) * 12 + end.month - start.month;
  if (start.day !== undefined && end.day !== undefined) {
    // Month-end anniversaries clamp to the last day, including leap February.
    const anniversary = Math.min(
      start.day,
      new Date(Date.UTC(end.year, end.month, 0)).getUTCDate(),
    );
    if (end.day < anniversary) count--;
  }
  return Math.max(0, count);
}
export function formatDuration(count: number): string {
  if (count < 1) return "Less than 1 mo";
  const years = Math.floor(count / 12),
    remaining = count % 12;
  return [
    years ? `${years} ${years === 1 ? "yr" : "yrs"}` : "",
    remaining ? `${remaining} ${remaining === 1 ? "mo" : "mos"}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}
export function formatEmploymentPeriod(
  period: EmploymentPeriod,
  today: EmploymentDate | null,
): string {
  const range = `${formatEmploymentDate(period.start)} – ${period.end ? formatEmploymentDate(period.end) : "Present"}`;
  const end = period.end ?? today;
  if (!end) return range;
  const count =
    period.end && period.historicalMonths !== undefined
      ? period.historicalMonths
      : completedMonths(period.start, end);
  return `${range} · ${formatDuration(count)}`;
}

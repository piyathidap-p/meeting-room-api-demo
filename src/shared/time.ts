export interface TimeRange {
  start: Date;
  end: Date;
}

export function overlaps(a: TimeRange, b: TimeRange): boolean {
  return a.start < b.end && b.start < a.end;
}

export function durationMinutes(range: TimeRange): number {
  return (range.end.getTime() - range.start.getTime()) / 60_000;
}

export function parseDate(value: unknown, field: string): Date {
  const date = new Date(typeof value === "string" ? value : "");
  if (Number.isNaN(date.getTime())) {
    throw new RangeError(`${field} must be an ISO 8601 date`);
  }
  return date;
}

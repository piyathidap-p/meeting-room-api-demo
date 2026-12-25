let sequence = 100;

export function nextId(prefix: string): string {
  sequence += 1;
  return `${prefix}-${sequence}`;
}

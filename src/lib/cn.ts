type ClassValue = string | number | false | null | undefined | ClassValue[] | { [key: string]: boolean | undefined | null };
export function cn(...values: ClassValue[]): string {
  const out: string[] = [];
  const walk = (value: ClassValue): void => {
    if (!value) return;
    if (typeof value === 'string' || typeof value === 'number') out.push(String(value));
    else if (Array.isArray(value)) value.forEach(walk);
    else Object.entries(value).forEach(([key, enabled]) => { if (enabled) out.push(key); });
  };
  values.forEach(walk);
  return out.join(' ');
}

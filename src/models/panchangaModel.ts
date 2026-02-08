export interface PanchangaModel {
  date: string;
  ayana: string;
  rutu: string;
  masa: string;
  masaNiyamaka: string;
  paksha: string;
  tithi: string;
  vasara: string;
  nakshatra: string;
  yoga: string;
  karana: string;
  rahukala: string;
  yamaganda: string;
  festival: string;
}

export function panchangaFromJson(json: Record<string, unknown>): PanchangaModel {
  const dateStr = (json.date as string) || '';
  return {
    date: dateStr,
    ayana: (json.ayana as string) ?? '—',
    rutu: (json.rutu as string) ?? '—',
    masa: (json.masa as string) ?? '—',
    masaNiyamaka: (json.masaNiyamaka as string) ?? '—',
    paksha: (json.paksha as string) ?? '—',
    tithi: (json.tithi as string) ?? '—',
    vasara: (json.vasara as string) ?? '—',
    nakshatra: (json.nakshatra as string) ?? '—',
    yoga: (json.yoga as string) ?? '—',
    karana: (json.karana as string) ?? '—',
    rahukala: (json.rahukala as string) ?? '—',
    yamaganda: (json.yamaganda as string) ?? '—',
    festival: (json.festival as string) ?? '',
  };
}

export function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

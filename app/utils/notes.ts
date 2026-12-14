export function getNoteSlug(path: string): string {
  return path.replace(/^\/notes\//, '')
}

export function formatNoteDate(dateStr: string, locale: string): string {
  const parts = dateStr.split('-').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateStr
  }
  const [year, month, day] = parts
  const date = new Date(Date.UTC(year!, month! - 1, day!))
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-VE' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  }).format(date)
}

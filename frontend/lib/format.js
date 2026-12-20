const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

// 2026-12-03 -> "03.DEC.2026" (UTC, so server and client always agree)
export function formatDate(value) {
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  return String(d.getUTCDate()).padStart(2, '0') + '.' + MONTHS[d.getUTCMonth()] + '.' + d.getUTCFullYear()
}

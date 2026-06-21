/**
 * Convert an ISO date (YYYY-MM-DD) to the display format YYYY/MM/DD.
 * Falls back gracefully if the value is missing or unexpected.
 */
export function formatDate(iso) {
  if (!iso || typeof iso !== 'string') return ''
  const parts = iso.split('-')
  if (parts.length === 3) {
    return `${parts[0]}/${parts[1]}/${parts[2]}`
  }
  return iso.replaceAll('-', '/')
}

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/**
 * Format a number as USD currency with no decimal digits, en-US style.
 * e.g. 1234 -> "$1,234"
 */
export function formatProfit(value) {
  const num = Number(value)
  if (Number.isNaN(num)) return ''
  return usd.format(num)
}

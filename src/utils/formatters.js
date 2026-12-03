/**
 * Financial formatters for SpendWise AI
 */

export const formatCurrency = (amount, currency = 'USD', locale = 'en-US') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Format an amount in Indian Rupees (₹) using the en-IN numbering system.
 * Always places any sign before the ₹ symbol (e.g., -₹38,500, never ₹-38,500).
 *
 * @param {number|string} amount
 * @param {Object} [options]
 * @param {'auto'|'always'|'never'} [options.showSign='auto']
 * @returns {string}
 */
export const formatInrAmount = (amount, { showSign = 'auto' } = {}) => {
  const num = Number(amount)
  const safeNum = Number.isFinite(num) ? num : 0
  const formatted = Math.abs(safeNum).toLocaleString('en-IN')

  if (showSign === 'never') {
    return `₹${formatted}`
  }

  if (showSign === 'always') {
    if (safeNum > 0) return `+₹${formatted}`
    if (safeNum < 0) return `-₹${formatted}`
    return `₹${formatted}`
  }

  return safeNum < 0 ? `-₹${formatted}` : `₹${formatted}`
}

/**
 * Format a transaction amount for display without mutating underlying values:
 * - income: +₹5,000
 * - expense: ₹800 (no minus sign)
 *
 * @param {number|string} amount
 * @param {'income'|'expense'|string} type
 * @returns {string}
 */
export const formatTransactionAmount = (amount, type) => {
  const unsigned = formatInrAmount(amount, { showSign: 'never' })
  return type === 'income' ? `+${unsigned}` : unsigned
}

export const formatPercent = (value, decimals = 1) => {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`
}

export const formatDate = (date, options = { month: 'short', day: 'numeric', year: 'numeric' }) => {
  return new Intl.DateTimeFormat('en-US', options).format(new Date(date))
}

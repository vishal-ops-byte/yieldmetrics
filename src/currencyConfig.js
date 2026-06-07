/**
 * Currency Configuration for YieldMetrics
 * Supports displaying amounts in Indian Rupees (₹)
 */

export const CURRENCY = {
  symbol: '₹',
  code: 'INR',
  locale: 'en-IN',
}

/**
 * Format amount as Indian Rupees
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string (e.g., "₹1,000.00")
 */
export const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return '₹0.00'
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Format amount without currency symbol (just number with Indian locale)
 * @param {number} amount - Amount to format
 * @returns {string} Formatted number string
 */
export const formatAmount = (amount) => {
  if (!amount && amount !== 0) return '0.00'
  
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

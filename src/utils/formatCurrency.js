/**
 * Format a number as Nigerian Naira currency
 * @param {number} amount - The amount to format
 * @returns {string} - Formatted currency string
 */
export const formatNaira = (amount) => {
  if (typeof amount === 'string') {
    // Remove commas and convert to number
    amount = parseFloat(amount.replace(/,/g, ''))
  }
  
  return `₦${amount.toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`
}

/**
 * Parse a currency string to a number
 * @param {string|number} value - The value to parse
 * @returns {number} - Parsed number
 */
export const parsePrice = (value) => {
  if (typeof value === 'number') return value
  if (typeof value === 'string') {
    return parseFloat(value.replace(/[₦,]/g, ''))
  }
  return 0
}

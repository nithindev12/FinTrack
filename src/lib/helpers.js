export const CATEGORIES = [
  { icon: '🍽️', label: 'Food' },
  { icon: '🚗', label: 'Transport' },
  { icon: '🏠', label: 'Housing' },
  { icon: '💊', label: 'Health' },
  { icon: '🛍️', label: 'Shopping' },
  { icon: '🎮', label: 'Entertainment' },
  { icon: '📚', label: 'Education' },
  { icon: '💡', label: 'Utilities' },
  { icon: '✈️', label: 'Travel' },
  { icon: '📦', label: 'Other' },
]

export const CAT_COLORS = {
  Food: '#ff9500',
  Transport: '#007aff',
  Housing: '#34c759',
  Health: '#ff2d55',
  Shopping: '#af52de',
  Entertainment: '#5856d6',
  Education: '#00bcd4',
  Utilities: '#ffcc00',
  Travel: '#ff6b35',
  Other: '#8e8e93',
}

export function getCatMeta(label) {
  return CATEGORIES.find(c => c.label === label) || CATEGORIES[CATEGORIES.length - 1]
}

export function today() {
  return new Date().toISOString().split('T')[0]
}

export function fmtAmount(n) {
  return Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function fmtDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function monthKey(dateStr) {
  return dateStr?.slice(0, 7) ?? ''
}

export function currentMonthKey() {
  return today().slice(0, 7)
}

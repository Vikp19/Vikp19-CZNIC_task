export function useFormatDate() {
  function formatDate(isoString, fallback = '—') {
    if (!isoString) return fallback
    return new Date(isoString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    })
  }

  return { formatDate }
}

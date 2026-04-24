// Small, safe DOM helpers for graceful fallbacks
export function safeOpen(url, target = '_blank'){
  if (typeof window === 'undefined') return false
  try {
    const opened = window.open(url, target)
    if (!opened) {
      // popup blocked — navigate in same tab as a fallback
      window.location.href = url
      return false
    }
    return true
  } catch (e) {
    try { window.location.href = url } catch (_) {}
    return false
  }
}

export function safePrint(){
  if (typeof window === 'undefined') return false
  try {
    if (typeof window.print === 'function') {
      window.print()
      return true
    }
    return false
  } catch (e) {
    return false
  }
}

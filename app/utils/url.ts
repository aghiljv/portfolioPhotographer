export function resolveSafeImageUrl(rawSrc: string, origin = ''): string {
  const trimmed = rawSrc.trim()
  if (!trimmed) {
    return ''
  }
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed
  }
  if (trimmed.startsWith('//') || /^[a-zA-Z][a-zA-Z\d+.-]*:/.test(trimmed)) {
    return ''
  }
  const cleanSrc = `/${trimmed.replace(/^\/+/, '')}`
  return `${origin}${cleanSrc}`
}

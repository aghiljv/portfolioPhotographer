const DEFAULT_ORIGIN = 'https://photography.aghiljose.com'

const ALLOWED_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'p', 'br', 'hr',
  'strong', 'b', 'em', 'i', 'u', 's', 'del',
  'code', 'pre', 'blockquote',
  'ul', 'ol', 'li',
  'a', 'img',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'figure', 'figcaption',
  'span', 'div'
])

const VOID_TAGS = new Set(['br', 'hr', 'img'])

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll('\'', '&#39;')
}

export function resolveAbsoluteUrl(
  pathOrUrl: string | undefined | null,
  origin: string = DEFAULT_ORIGIN
): string {
  const trimmed = (pathOrUrl ?? '').trim()
  if (!trimmed || trimmed.startsWith('//')) {
    return ''
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed
  }
  if (/^[a-z][a-z\d+\-.]*:/i.test(trimmed)) {
    return ''
  }
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  return `${origin.replace(/\/+$/, '')}${normalizedPath}`
}

function serializeMinimarkNode(node: unknown, origin: string): string {
  if (typeof node === 'string') {
    return escapeHtml(node)
  }
  if (!Array.isArray(node) || node.length === 0) {
    return ''
  }

  const [rawTag, rawProps, ...children] = node
  if (typeof rawTag !== 'string') {
    return children.map(child => serializeMinimarkNode(child, origin)).join('')
  }

  const tag = rawTag.toLowerCase()
  const props = rawProps && typeof rawProps === 'object' && !Array.isArray(rawProps)
    ? rawProps as Record<string, unknown>
    : {}

  if (!ALLOWED_TAGS.has(tag)) {
    return children.map(child => serializeMinimarkNode(child, origin)).join('')
  }

  const attrs: string[] = []
  if (tag === 'a') {
    const rawHref = typeof props.href === 'string' ? props.href : ''
    const resolvedHref = /^mailto:/i.test(rawHref.trim())
      ? rawHref.trim()
      : resolveAbsoluteUrl(rawHref, origin)
    if (resolvedHref) {
      attrs.push(`href="${escapeHtml(resolvedHref)}"`)
    }
  } else if (tag === 'img') {
    const rawSrc = typeof props.src === 'string' ? props.src : ''
    const resolvedSrc = resolveAbsoluteUrl(rawSrc, origin)
    if (!resolvedSrc) {
      return ''
    }
    attrs.push(`src="${escapeHtml(resolvedSrc)}"`)
    if (typeof props.alt === 'string' && props.alt.trim()) {
      attrs.push(`alt="${escapeHtml(props.alt.trim())}"`)
    }
  }

  const attrStr = attrs.length > 0 ? ` ${attrs.join(' ')}` : ''
  if (VOID_TAGS.has(tag)) {
    return `<${tag}${attrStr}>`
  }

  const inner = children.map(child => serializeMinimarkNode(child, origin)).join('')
  return `<${tag}${attrStr}>${inner}</${tag}>`
}

export function minimarkToHtml(body: unknown, origin: string = DEFAULT_ORIGIN): string {
  if (!body || typeof body !== 'object') {
    return ''
  }
  const value = (body as { value?: unknown }).value
  if (!Array.isArray(value)) {
    return ''
  }
  return value.map(node => serializeMinimarkNode(node, origin)).join('\n')
}

export function inferStudioArticleTag(title: string): string {
  if (/lens|prime|optic/i.test(title)) return 'Optics'
  if (/color|grading|log/i.test(title)) return 'Post-Production'
  if (/motion|camera|shutter|cinematic/i.test(title)) return 'Cinematography'
  return 'Filmmaking'
}

export function inferServiceCategory(title: string, tags: string[]): string {
  const haystack = `${title} ${tags.join(' ')}`
  if (/video editing|editing|post-production|color grading/i.test(haystack)) return 'Editing'
  if (/videography|video production|cinematography|film/i.test(haystack)) return 'Videography'
  return 'Photography'
}

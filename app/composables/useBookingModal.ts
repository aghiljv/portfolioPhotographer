export interface BookingOption {
  minutes: number
  label: string
  subtitle: string
  url: string
}

export interface CalApiFn {
  (...args: unknown[]): void
  q?: unknown[][]
}

export interface CalGlobal extends CalApiFn {
  loaded?: boolean
  ns: Record<string, CalApiFn>
}

declare global {
  interface Window {
    Cal?: CalGlobal
  }
}

export function extractCalLink(baseUrl: string): string {
  try {
    const url = new URL(baseUrl)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return ''
    }
    return url.pathname
      .replace(/^\/+|\/+$/g, '')
      .replace(/\/embed$/i, '')
  } catch {
    return ''
  }
}

export function ensureCalEmbedLoaded(): CalGlobal | null {
  if (typeof window === 'undefined') {
    return null
  }
  if (window.Cal) {
    return window.Cal
  }

  const pushCommand = (target: CalApiFn, args: unknown[]) => {
    target.q = target.q || []
    target.q.push(args)
  }

  const cal: CalGlobal = Object.assign(
    function (...args: unknown[]) {
      if (!cal.loaded) {
        cal.ns = {}
        cal.q = cal.q || []
        const script = document.createElement('script')
        script.src = 'https://app.cal.com/embed/embed.js'
        script.async = true
        document.head.appendChild(script)
        cal.loaded = true
      }

      if (args[0] === 'init') {
        const namespace = args[1]
        if (typeof namespace === 'string') {
          const nsApi: CalApiFn = cal.ns[namespace] || Object.assign(
            function (...nsArgs: unknown[]) {
              pushCommand(nsApi, nsArgs)
            },
            { q: [] as unknown[][] }
          )
          cal.ns[namespace] = nsApi
          pushCommand(nsApi, args)
          pushCommand(cal, ['initNamespace', namespace])
        } else {
          pushCommand(cal, args)
        }
        return
      }

      pushCommand(cal, args)
    },
    {
      ns: {} as Record<string, CalApiFn>,
      q: [] as unknown[][]
    }
  )

  window.Cal = cal
  return cal
}

export function buildCalBookingUrl(
  baseUrl: string,
  options?: {
    serviceTitle?: string
    embed?: boolean
    theme?: 'light' | 'dark'
  }
): string {
  try {
    const url = new URL(baseUrl)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return ''
    }
    if (options?.embed) {
      if (!url.pathname.endsWith('/embed')) {
        url.pathname = `${url.pathname.replace(/\/+$/, '')}/embed`
      }
      url.searchParams.set('layout', 'month_view')
      url.searchParams.set('theme', options.theme || 'dark')
    }
    const trimmed = options?.serviceTitle?.trim()
    if (trimmed) {
      url.searchParams.set('notes', `Service: ${trimmed}`)
    }
    return url.toString()
  } catch {
    return ''
  }
}

export function useBookingModal() {
  const isOpen = useState<boolean>('booking-modal-open', () => false)
  const selectedMinutes = useState<number>('booking-modal-minutes', () => 15)
  const serviceTitle = useState<string>('booking-modal-service-title', () => '')

  function openBookingModal(options?: { serviceTitle?: string, minutes?: number }) {
    serviceTitle.value = options?.serviceTitle?.trim() || ''
    selectedMinutes.value = options?.minutes ?? 15
    isOpen.value = true
  }

  function closeBookingModal() {
    isOpen.value = false
  }

  return {
    isOpen,
    selectedMinutes,
    serviceTitle,
    openBookingModal,
    closeBookingModal
  }
}

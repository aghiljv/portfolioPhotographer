export interface BookingOption {
  minutes: number
  label: string
  subtitle: string
  url: string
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

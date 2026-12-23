<script setup lang="ts">
import type { BookingOption } from '~/composables/useBookingModal'

const { global } = useAppConfig()
const colorMode = useColorMode()
const { isOpen, selectedMinutes, serviceTitle } = useBookingModal()

const bookingOptions = computed<BookingOption[]>(() => {
  const configured = global.bookingOptions
  if (Array.isArray(configured) && configured.length > 0) {
    return configured
  }
  return [
    {
      minutes: 15,
      label: '15 min',
      subtitle: 'Quick intro & availability',
      url: 'https://cal.com/aghiljosebusiness/15min'
    },
    {
      minutes: 30,
      label: '30 min',
      subtitle: 'Project scope & creative brief',
      url: 'https://cal.com/aghiljosebusiness/30min'
    },
    {
      minutes: 60,
      label: '60 min',
      subtitle: 'In-depth production planning',
      url: 'https://cal.com/aghiljosebusiness/60min'
    }
  ]
})

const selectedOption = computed<BookingOption>(() => {
  return bookingOptions.value.find(option => option.minutes === selectedMinutes.value)
    ?? bookingOptions.value[0]!
})

const modalTitle = computed(() => {
  return serviceTitle.value
    ? `Schedule a Call — ${serviceTitle.value}`
    : 'Schedule a Call'
})

const calLink = computed(() => extractCalLink(selectedOption.value.url))

const embedTheme = computed<'light' | 'dark'>(() => {
  return colorMode.value === 'dark' ? 'dark' : 'light'
})

const embedKey = computed(() => {
  return `${calLink.value}|${serviceTitle.value}|${embedTheme.value}`
})

const directCalUrl = computed(() => {
  return buildCalBookingUrl(selectedOption.value.url, {
    serviceTitle: serviceTitle.value,
    embed: false
  })
})
</script>

<template>
  <UModal
    v-model:open="isOpen"
    :title="modalTitle"
    :description="selectedOption.subtitle"
    :ui="{ content: 'sm:max-w-4xl' }"
  >
    <template #body>
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Call duration">
          <UButton
            v-for="option in bookingOptions"
            :key="option.minutes"
            type="button"
            icon="i-lucide-clock"
            :label="option.label"
            :color="option.minutes === selectedOption.minutes ? 'primary' : 'neutral'"
            :variant="option.minutes === selectedOption.minutes ? 'solid' : 'outline'"
            :aria-pressed="option.minutes === selectedOption.minutes"
            @click="selectedMinutes = option.minutes"
          />
        </div>
        <UButton
          v-if="directCalUrl"
          :to="directCalUrl"
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          color="neutral"
          size="sm"
          trailing-icon="i-lucide-external-link"
          label="Open in Cal.com"
        />
      </div>

      <CalEmbed
        v-if="isOpen && calLink"
        :key="embedKey"
        :cal-link="calLink"
        :service-title="serviceTitle"
        :theme="embedTheme"
      />
    </template>
  </UModal>
</template>

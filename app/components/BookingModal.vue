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

const embedCalUrl = computed(() => {
  return buildCalBookingUrl(selectedOption.value.url, {
    serviceTitle: serviceTitle.value,
    embed: true,
    theme: colorMode.value === 'dark' ? 'dark' : 'light'
  })
})

const directCalUrl = computed(() => {
  return buildCalBookingUrl(selectedOption.value.url, {
    serviceTitle: serviceTitle.value,
    embed: false
  })
})

const isFrameLoading = ref(true)

watch([isOpen, embedCalUrl], ([open]) => {
  if (open) {
    isFrameLoading.value = true
  }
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

      <div class="relative w-full h-[65vh] min-h-[460px] max-h-[680px] rounded-lg overflow-hidden border border-default bg-elevated/40">
        <div
          v-if="isFrameLoading"
          class="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-muted"
        >
          <UIcon name="i-lucide-loader-circle" class="size-6 animate-spin text-muted" />
          <span>Loading Cal.com…</span>
        </div>
        <iframe
          v-if="isOpen && embedCalUrl"
          :key="embedCalUrl"
          :src="embedCalUrl"
          :title="`Cal.com ${selectedOption.label} booking calendar`"
          class="w-full h-full border-0"
          loading="eager"
          @load="isFrameLoading = false"
        />
      </div>
    </template>
  </UModal>
</template>

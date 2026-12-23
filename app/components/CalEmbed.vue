<script lang="ts">
let embedSequence = 0
</script>

<script setup lang="ts">
const props = defineProps<{
  calLink: string
  serviceTitle?: string
  theme: 'light' | 'dark'
}>()

let fallbackTimer: ReturnType<typeof setTimeout> | null = null

const instanceId = ++embedSequence
const namespace = `studio-cal-${instanceId}`
const containerId = `cal-inline-${instanceId}`
const isLoading = ref(true)

function markLoaded() {
  isLoading.value = false
  if (fallbackTimer) {
    clearTimeout(fallbackTimer)
    fallbackTimer = null
  }
}

onMounted(() => {
  if (!props.calLink) {
    isLoading.value = false
    return
  }

  const cal = ensureCalEmbedLoaded()
  if (!cal) {
    isLoading.value = false
    return
  }

  cal('init', namespace, { origin: 'https://app.cal.com' })

  const nsApi = cal.ns?.[namespace]
  if (nsApi) {
    const config: Record<string, string> = {
      layout: 'month_view',
      theme: props.theme
    }
    const trimmed = props.serviceTitle?.trim()
    if (trimmed) {
      config.notes = `Service: ${trimmed}`
    }

    nsApi('inline', {
      elementOrSelector: `#${containerId}`,
      calLink: props.calLink,
      config
    })

    nsApi('ui', {
      theme: props.theme,
      hideEventTypeDetails: false,
      layout: 'month_view'
    })

    nsApi('on', {
      action: 'linkReady',
      callback: markLoaded
    })

    nsApi('on', {
      action: '__iframeReady',
      callback: markLoaded
    })
  }

  fallbackTimer = setTimeout(markLoaded, 4000)
})

onBeforeUnmount(() => {
  if (fallbackTimer) {
    clearTimeout(fallbackTimer)
    fallbackTimer = null
  }
})
</script>

<template>
  <div class="relative w-full h-[65vh] min-h-[460px] max-h-[680px] rounded-lg overflow-hidden border border-default bg-elevated/40">
    <div
      v-if="isLoading"
      class="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-muted pointer-events-none"
    >
      <UIcon name="i-lucide-loader-circle" class="size-6 animate-spin text-muted" />
      <span>Loading Cal.com…</span>
    </div>
    <div :id="containerId" class="w-full h-full overflow-auto" />
  </div>
</template>

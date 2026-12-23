<script setup lang="ts">
const { data: page } = await useAsyncData('products-page', () => {
  return queryCollection('pages').path('/products').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: products } = await useAsyncData('products', () => {
  return queryCollection('products').all()
})

const { global } = useAppConfig()
const { openBookingModal } = useBookingModal()

useSeoMeta({
  title: page.value?.seo.title || page.value?.title,
  ogTitle: page.value?.seo.title || page.value?.title,
  description: page.value?.seo.description || page.value?.description,
  ogDescription: page.value?.seo.description || page.value?.description,
  ogImage: '/assets/images/seo/homePageSEO.png'
})
</script>

<template>
  <UPage v-if="page">
    <UPageHero :title="page.title" :description="page.description" :links="page.links" :ui="{
      title: 'mx-0! text-left',
      description: 'mx-0! text-left',
      links: 'justify-start'
    }">
      <template #links>
        <div v-if="page.links" class="flex items-center gap-2">
          <UButton
            type="button"
            :label="page.links[0]?.label || 'Let\'s talk'"
            :color="page.links[0]?.color || 'neutral'"
            :variant="page.links[0]?.variant"
            :icon="page.links[0]?.icon"
            :size="page.links[0]?.size"
            @click="openBookingModal()"
          />
          <UButton :to="`mailto:${global.email}`" v-bind="page.links[1]" />
        </div>
      </template>
    </UPageHero>
    <UPageSection :ui="{
      container: 'pt-0!'
    }">
      <Motion v-for="(project, index) in products" :key="project.title"
        :initial="{ opacity: 0, transform: 'translateY(10px)' }"
        :while-in-view="{ opacity: 1, transform: 'translateY(0)' }" :transition="{ delay: 0.2 * index }"
        :in-view-options="{ once: true }">
        <UPageCard :title="project.title" :description="project.description" orientation="horizontal" variant="naked"
          :reverse="index % 2 === 1" class="group" :ui="{
            wrapper: 'max-sm:order-last'
          }">
          <template #leading>
            <span class="text-sm text-muted">
              {{ project.tags[0] }}
            </span>
          </template>
          <template #footer>
            <UButton
              type="button"
              variant="link"
              color="primary"
              size="sm"
              class="px-0"
              trailing-icon="i-lucide-calendar"
              label="Book a call"
              @click="openBookingModal({ serviceTitle: project.title })"
            />
          </template>
          <img :src="project.image" :alt="project.title" class="object-cover w-full h-48 rounded-lg">
        </UPageCard>
      </Motion>
    </UPageSection>
  </UPage>
</template>

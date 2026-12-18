<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const { data: posts } = await useAsyncData('index-blogs', () =>
  queryCollection('blog').order('date', 'DESC').limit(3).all()
)
if (!posts.value) {
  throw createError({ statusCode: 404, statusMessage: 'blog posts not found', fatal: true })
}
</script>

<template>
  <UPageSection
    :title="page.blog.title"
    :description="page.blog.description"
    :ui="{
      container: 'px-0 pt-0! sm:gap-6 lg:gap-8',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
      description: 'text-left mt-2 text-sm sm:text-base lg:text-sm text-muted'
    }"
  >
    <UBlogPosts
      orientation="vertical"
      class="gap-6 lg:gap-y-8"
    >
      <UBlogPost
        v-for="(post, index) in posts"
        :key="post.path || index"
        orientation="vertical"
        variant="naked"
        v-bind="post"
        :to="post.path"
        :ui="{
          root: 'group relative grid grid-cols-1 sm:grid-cols-[1fr_15rem] sm:grid-rows-[auto_1fr] gap-y-4 sm:gap-x-8 sm:gap-y-0 overflow-visible ring-0 hover:ring-0',
          header: 'sm:col-start-2 sm:row-start-1 sm:row-span-2 sm:self-center overflow-visible aspect-auto shadow-none rounded-none',
          body: 'p-0! sm:col-start-1 sm:row-start-1',
          footer: 'pt-3 sm:col-start-1 sm:row-start-2'
        }"
      >
        <template #header>
          <div
            :class="[
              'overflow-visible transition-transform duration-300',
              index % 2 === 0 ? 'sm:-rotate-1' : 'sm:rotate-1'
            ]"
          >
            <img
              v-if="post.image"
              :src="post.image"
              :alt="post.title || 'Blog post image'"
              loading="lazy"
              decoding="async"
              class="w-full h-auto object-cover rounded-lg shadow-lg border-4 border-muted ring-2 ring-default transition-transform duration-300 group-hover:scale-105"
            >
          </div>
        </template>

        <template #footer>
          <UButton
            size="xs"
            variant="link"
            class="px-0 gap-0"
            label="Read Article"
          >
            <template #trailing>
              <UIcon
                name="i-lucide-arrow-right"
                class="size-4 text-primary transition-all opacity-0 group-hover:translate-x-1 group-hover:opacity-100"
              />
            </template>
          </UButton>
        </template>
      </UBlogPost>
    </UBlogPosts>
  </UPageSection>
</template>

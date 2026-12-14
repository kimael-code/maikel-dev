<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <UPageSection
    id="experience"
    class="scroll-mt-24"
    :ui="{
      container: 'p-0! gap-4 sm:gap-4',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
      description: 'mt-2'
    }"
  >
    <template #title>
      <a
        href="#experience"
        class="group relative inline-flex items-center transition-colors duration-200 hover:text-primary focus-visible:text-primary lg:after:absolute lg:after:inset-y-0 lg:after:-inset-s-2 lg:after:w-2"
      >
        <span class="absolute -ms-8 top-0.5 opacity-0 group-hover:opacity-100 group-focus:opacity-100 p-1 bg-elevated border border-primary/40 text-primary rounded-md hidden lg:flex shadow-xs transition">
          <UIcon
            name="i-lucide-hash"
            class="size-4 shrink-0"
          />
        </span>
        {{ page.experience.title }}
      </a>
    </template>
    <template #description>
      <ol class="relative border-s border-default/80 ms-1.5 ps-5 space-y-5 mt-1">
        <li
          v-for="(experience, index) in page.experience.items"
          :key="index"
          class="relative min-w-0"
        >
          <span
            aria-hidden="true"
            class="absolute -start-[25.5px] top-1 flex size-2.5 items-center justify-center"
          >
            <span
              v-if="index === 0"
              class="absolute inline-flex size-full rounded-full opacity-50 animate-ping"
              :style="{ backgroundColor: experience.company.color }"
            />
            <span
              class="relative inline-flex size-2.5 rounded-full ring-3 ring-bg"
              :style="{ backgroundColor: experience.company.color }"
            />
          </span>

          <Motion
            :initial="{ opacity: 0, transform: 'translateY(14px)' }"
            :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
            :transition="{ delay: 0.15 + 0.12 * index }"
            :in-view-options="{ once: true }"
            class="flex flex-col items-start gap-1.5 min-w-0"
          >
            <p class="font-mono text-xs text-muted tracking-tight leading-none">
              {{ experience.date }}
            </p>
            <ULink
              class="inline-flex flex-wrap items-center gap-x-2 gap-y-1.5 group max-w-full text-left"
              :to="experience.company.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="text-sm font-medium text-highlighted group-hover:text-primary transition-colors">
                {{ experience.position }}
              </span>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border border-default bg-elevated/60 text-highlighted group-hover:border-primary/40 transition-colors">
                <span
                  class="size-1.5 rounded-full shrink-0"
                  :style="{ backgroundColor: experience.company.color }"
                />
                <span>{{ experience.company.name }}</span>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-3 text-muted group-hover:text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                />
              </span>
            </ULink>
          </Motion>
        </li>
      </ol>
    </template>
  </UPageSection>
</template>

<style scoped>

</style>

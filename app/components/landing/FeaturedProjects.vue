<script setup lang="ts">
import type { IndexCollectionItem, ProjectsCollectionItem } from '@nuxt/content'

defineProps<{
  section: NonNullable<IndexCollectionItem['featuredProjects']>
  projects: ProjectsCollectionItem[]
  totalCount: number
}>()

const localePath = useLocalePath()
</script>

<template>
  <UPageSection
    id="projects"
    class="scroll-mt-24"
    :ui="{
      container: 'px-0 pt-0! sm:gap-6 lg:gap-8',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
      description: 'text-left text-pretty mt-2 text-sm sm:text-md lg:text-sm text-muted'
    }"
  >
    <template #title>
      <a
        href="#projects"
        class="group relative inline-flex items-center transition-colors duration-200 hover:text-primary focus-visible:text-primary lg:after:absolute lg:after:inset-y-0 lg:after:-inset-s-2 lg:after:w-2"
      >
        <span class="absolute -ms-8 top-0.5 opacity-0 group-hover:opacity-100 group-focus:opacity-100 p-1 bg-elevated border border-primary/40 text-primary rounded-md hidden lg:flex shadow-xs transition">
          <UIcon
            name="i-lucide-hash"
            class="size-4 shrink-0"
          />
        </span>
        {{ section.title }}
      </a>
    </template>

    <template #description>
      <div class="flex flex-wrap items-end justify-between gap-3">
        <p class="text-pretty max-w-xl">
          {{ section.description }}
        </p>
        <ULink
          :to="localePath('/projects')"
          class="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary hover:underline underline-offset-4 shrink-0"
        >
          <span>{{ section.viewAllLabel }}</span>
          <span
            v-if="totalCount > 0"
            class="text-muted"
          >
            ({{ totalCount }})
          </span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-3.5 transition-transform group-hover:translate-x-0.5"
          />
        </ULink>
      </div>
    </template>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Motion
        v-for="(project, index) in projects"
        :key="project.title"
        :initial="{ opacity: 0, transform: 'translateY(14px)' }"
        :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
        :transition="{ delay: 0.08 * index, duration: 0.4 }"
        :in-view-options="{ once: true }"
        class="flex"
      >
        <a
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="group flex w-full flex-col justify-between gap-3.5 rounded-2xl border border-default bg-elevated/40 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_12px_30px_-14px_rgba(101,163,13,0.28)] dark:hover:shadow-[0_12px_30px_-14px_rgba(163,230,53,0.22)]"
        >
          <div class="space-y-3">
            <div class="overflow-hidden rounded-xl border border-default/60 bg-default/50 aspect-[16/10]">
              <img
                :src="project.image"
                :alt="project.title"
                loading="lazy"
                decoding="async"
                class="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              >
            </div>

            <div class="space-y-1.5 px-0.5">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-[11px] font-medium text-primary">
                  {{ new Date(project.date).getUTCFullYear() }}
                </span>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4 text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                />
              </div>

              <h3 class="text-sm font-semibold text-highlighted group-hover:text-primary transition-colors text-pretty">
                {{ project.title }}
              </h3>

              <p class="text-xs leading-relaxed text-muted text-pretty line-clamp-3">
                {{ project.description }}
              </p>
            </div>
          </div>

          <div
            v-if="project.tags?.length"
            class="flex flex-wrap items-center gap-1.5 px-0.5 pt-1"
          >
            <span
              v-for="tag in project.tags.slice(0, 3)"
              :key="tag"
              class="inline-flex items-center rounded-md border border-default/80 bg-default/60 px-2 py-0.5 font-mono text-[10px] text-muted"
            >
              {{ tag }}
            </span>
            <span
              v-if="project.tags.length > 3"
              class="font-mono text-[10px] text-muted/80"
            >
              +{{ project.tags.length - 3 }}
            </span>
          </div>
        </a>
      </Motion>
    </div>
  </UPageSection>
</template>

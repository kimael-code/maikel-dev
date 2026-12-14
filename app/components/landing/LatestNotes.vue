<script setup lang="ts">
import type { IndexCollectionItem, NotesCollectionItem } from '@nuxt/content'

defineProps<{
  section: NonNullable<IndexCollectionItem['latestNotes']>
  notes: NotesCollectionItem[]
  totalCount: number
}>()

const localePath = useLocalePath()
</script>

<template>
  <UPageSection
    id="notes"
    class="scroll-mt-24"
    :ui="{
      container: 'px-0 pt-0! sm:gap-5 lg:gap-6',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
      description: 'text-left text-pretty mt-2 text-sm sm:text-md lg:text-sm text-muted'
    }"
  >
    <template #title>
      <a
        href="#notes"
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
          :to="localePath('/notes')"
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

    <ol class="divide-y divide-default/65 border-y border-default/65">
      <li
        v-for="(note, index) in notes"
        :key="note.path"
      >
        <Motion
          :initial="{ opacity: 0, transform: 'translateY(8px)' }"
          :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
          :transition="{ delay: 0.06 * index, duration: 0.3 }"
          :in-view-options="{ once: true }"
        >
          <NuxtLink
            :to="localePath(`/notes/${getNoteSlug(note.path)}`)"
            class="group flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
          >
            <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5 min-w-0">
              <time
                :datetime="note.date"
                class="font-mono text-xs text-muted tabular-nums sm:w-24 shrink-0"
              >
                {{ note.date }}
              </time>
              <span class="text-sm font-medium text-highlighted group-hover:text-primary transition-colors text-pretty line-clamp-2 sm:line-clamp-1">
                {{ note.title }}
              </span>
            </div>

            <div class="flex items-center gap-2 shrink-0 self-start sm:self-center">
              <span class="inline-flex items-center rounded-md border border-default bg-elevated/60 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                {{ note.lang }}
              </span>
              <UIcon
                name="i-lucide-arrow-right"
                class="size-3.5 text-muted/70 group-hover:text-primary group-hover:translate-x-0.5 transition-all"
              />
            </div>
          </NuxtLink>
        </Motion>
      </li>
    </ol>
  </UPageSection>
</template>

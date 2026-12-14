<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const { data: allNotes } = await useAsyncData('notes-list', () => {
  return queryCollection('notes')
    .order('date', 'DESC')
    .all()
})

const publishedNotes = computed(() => {
  return (allNotes.value ?? []).filter(note => !note.draft)
})

const selectedTag = ref<string | null>(null)

const availableTags = computed(() => {
  const set = new Set<string>()
  for (const note of publishedNotes.value) {
    for (const tag of note.tags ?? []) {
      set.add(tag)
    }
  }
  return Array.from(set)
})

const filteredNotes = computed(() => {
  if (!selectedTag.value) {
    return publishedNotes.value
  }
  return publishedNotes.value.filter(note => note.tags?.includes(selectedTag.value!))
})

useSeoMeta({
  title: () => t('notes.seoTitle'),
  ogTitle: () => t('notes.seoTitle'),
  description: () => t('notes.seoDescription'),
  ogDescription: () => t('notes.seoDescription')
})
</script>

<template>
  <UPage>
    <UPageHero
      :description="t('notes.description')"
      :ui="{
        container: 'pb-10! sm:pb-12!',
        title: 'mx-0! text-left',
        description: 'mx-0! text-left'
      }"
    >
      <template #title>
        <span class="text-highlighted">
          {{ t('notes.titlePrefix') }}
        </span>
        <span class="text-gradient-brand">
          {{ ` ${t('notes.titleHighlight')}` }}
        </span>
      </template>
    </UPageHero>

    <UPageSection
      :ui="{
        container: 'pt-0! gap-6'
      }"
    >
      <!-- Minimalist tag filter -->
      <div
        v-if="availableTags.length"
        class="flex flex-wrap items-center gap-1.5"
      >
        <button
          type="button"
          class="rounded-full border px-3 py-1 font-mono text-xs transition-colors cursor-pointer"
          :class="
            selectedTag === null
              ? 'border-primary/45 bg-primary/12 text-primary font-medium'
              : 'border-default bg-default/50 text-muted hover:text-highlighted hover:border-default'
          "
          @click="selectedTag = null"
        >
          {{ t('notes.allTags') }}
        </button>

        <button
          v-for="tag in availableTags"
          :key="tag"
          type="button"
          class="rounded-full border px-3 py-1 font-mono text-xs transition-colors cursor-pointer"
          :class="
            selectedTag === tag
              ? 'border-primary/45 bg-primary/12 text-primary font-medium'
              : 'border-default bg-default/50 text-muted hover:text-highlighted hover:border-default'
          "
          @click="selectedTag = selectedTag === tag ? null : tag"
        >
          #{{ tag }}
        </button>
      </div>

      <!-- Minimalist typographic notes list -->
      <ol
        v-if="filteredNotes.length"
        class="divide-y divide-default/70 border-y border-default/70"
      >
        <li
          v-for="(note, index) in filteredNotes"
          :key="note.path"
        >
          <Motion
            :initial="{ opacity: 0, transform: 'translateY(8px)' }"
            :animate="{ opacity: 1, transform: 'translateY(0)' }"
            :transition="{ delay: 0.05 * index, duration: 0.3 }"
          >
            <NuxtLink
              :to="localePath(`/notes/${getNoteSlug(note.path)}`)"
              class="group flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-6 transition-colors"
            >
              <time
                :datetime="note.date"
                class="font-mono text-xs text-muted tabular-nums sm:w-28 shrink-0"
              >
                {{ note.date }}
              </time>

              <div class="flex-1 min-w-0 space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="text-base font-medium text-highlighted group-hover:text-primary transition-colors text-pretty">
                    {{ note.title }}
                  </h2>
                  <span class="inline-flex items-center rounded-md border border-default bg-elevated/60 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                    {{ note.lang }}
                  </span>
                  <span
                    v-if="note.readingTime"
                    class="font-mono text-[11px] text-muted"
                  >
                    · {{ t('notes.minRead', { n: note.readingTime }) }}
                  </span>
                </div>

                <p class="text-sm leading-relaxed text-muted text-pretty">
                  {{ note.description }}
                </p>

                <div
                  v-if="note.tags?.length"
                  class="flex flex-wrap items-center gap-2 pt-0.5"
                >
                  <span
                    v-for="tag in note.tags"
                    :key="tag"
                    class="font-mono text-[11px] text-muted/85"
                  >
                    #{{ tag }}
                  </span>
                </div>
              </div>

              <UIcon
                name="i-lucide-arrow-right"
                class="hidden sm:inline-block size-4 text-muted/60 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0 self-center"
              />
            </NuxtLink>
          </Motion>
        </li>
      </ol>

      <p
        v-else
        class="py-10 text-center font-mono text-sm text-muted"
      >
        {{ t('notes.empty') }}
      </p>
    </UPageSection>
  </UPage>
</template>

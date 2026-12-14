<script setup lang="ts">
const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()

const slug = computed(() => String(route.params.slug))

const { data: note } = await useAsyncData(`note-${slug.value}`, () => {
  return queryCollection('notes').path(`/notes/${slug.value}`).first()
})

if (!note.value || note.value.draft) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Note not found',
    fatal: true
  })
}

const { data: allNotes } = await useAsyncData('notes-surround-list', () => {
  return queryCollection('notes')
    .order('date', 'DESC')
    .all()
})

const neighbors = computed(() => {
  const list = (allNotes.value ?? []).filter(item => !item.draft)
  const idx = list.findIndex(item => item.path === note.value?.path)
  if (idx === -1) {
    return { prev: null, next: null }
  }
  return {
    next: idx > 0 ? list[idx - 1] : null,
    prev: idx < list.length - 1 ? list[idx + 1] : null
  }
})

const languageMismatchLabel = computed(() => {
  if (!note.value || note.value.lang === locale.value) {
    return null
  }
  const langName = note.value.lang === 'es' ? 'Español' : 'English'
  return t('notes.writtenIn', { lang: langName })
})

useSeoMeta({
  title: () => note.value?.title,
  ogTitle: () => note.value?.title,
  description: () => note.value?.description,
  ogDescription: () => note.value?.description,
  ogType: 'article',
  articlePublishedTime: () => note.value?.date
})
</script>

<template>
  <UPage v-if="note">
    <UPageSection
      :ui="{
        container: 'pt-14 sm:pt-20 pb-12! gap-6'
      }"
    >
      <div class="space-y-5">
        <NuxtLink
          :to="localePath('/notes')"
          class="group inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-primary transition-colors"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="size-3.5 transition-transform group-hover:-translate-x-0.5"
          />
          <span>{{ t('notes.backToNotes') }}</span>
        </NuxtLink>

        <header class="space-y-3">
          <div class="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
            <time :datetime="note.date">
              {{ formatNoteDate(note.date, locale) }}
            </time>
            <span v-if="note.readingTime">· {{ t('notes.minRead', { n: note.readingTime }) }}</span>
            <span class="inline-flex items-center rounded-md border border-default bg-elevated/60 px-1.5 py-0.5 text-[10px] uppercase tracking-wider">
              {{ note.lang }}
            </span>
            <span
              v-if="languageMismatchLabel"
              class="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] text-primary"
            >
              <UIcon
                name="i-lucide-languages"
                class="size-3"
              />
              {{ languageMismatchLabel }}
            </span>
          </div>

          <h1 class="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-highlighted text-pretty">
            {{ note.title }}
          </h1>

          <p class="text-sm sm:text-base leading-relaxed text-muted text-pretty">
            {{ note.description }}
          </p>

          <div
            v-if="note.tags?.length"
            class="flex flex-wrap items-center gap-1.5 pt-1"
          >
            <span
              v-for="tag in note.tags"
              :key="tag"
              class="inline-flex items-center rounded-md border border-default/80 bg-elevated/50 px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              #{{ tag }}
            </span>
          </div>
        </header>

        <USeparator />

        <article
          :lang="note.lang"
          class="note-article min-w-0"
        >
          <ContentRenderer :value="note" />
        </article>

        <USeparator class="mt-10" />

        <!-- Previous / Next note navigation -->
        <nav
          v-if="neighbors.prev || neighbors.next"
          class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
        >
          <NuxtLink
            v-if="neighbors.prev"
            :to="localePath(`/notes/${getNoteSlug(neighbors.prev.path)}`)"
            class="group flex flex-col gap-1 rounded-xl border border-default bg-elevated/35 p-3.5 hover:border-primary/40 transition-colors"
          >
            <span class="inline-flex items-center gap-1 font-mono text-[11px] text-muted">
              <UIcon
                name="i-lucide-arrow-left"
                class="size-3 transition-transform group-hover:-translate-x-0.5"
              />
              {{ t('notes.previous') }}
            </span>
            <span class="text-sm font-medium text-highlighted group-hover:text-primary transition-colors text-pretty">
              {{ neighbors.prev.title }}
            </span>
          </NuxtLink>
          <div
            v-else
            class="hidden sm:block"
          />

          <NuxtLink
            v-if="neighbors.next"
            :to="localePath(`/notes/${getNoteSlug(neighbors.next.path)}`)"
            class="group flex flex-col items-end gap-1 rounded-xl border border-default bg-elevated/35 p-3.5 text-right hover:border-primary/40 transition-colors"
          >
            <span class="inline-flex items-center gap-1 font-mono text-[11px] text-muted">
              {{ t('notes.next') }}
              <UIcon
                name="i-lucide-arrow-right"
                class="size-3 transition-transform group-hover:translate-x-0.5"
              />
            </span>
            <span class="text-sm font-medium text-highlighted group-hover:text-primary transition-colors text-pretty">
              {{ neighbors.next.title }}
            </span>
          </NuxtLink>
        </nav>

        <!-- Minimalist footer CTA -->
        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 text-xs text-muted">
          <span>{{ t('notes.discussPrompt') }}</span>
          <ULink
            :to="localePath({ path: '/', hash: '#contact' })"
            class="inline-flex items-center gap-1 font-mono font-medium text-primary hover:underline underline-offset-4"
          >
            <span>{{ t('notes.discussAction') }}</span>
            <UIcon
              name="i-lucide-arrow-right"
              class="size-3.5"
            />
          </ULink>
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>

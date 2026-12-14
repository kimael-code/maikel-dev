<script setup lang="ts">
const { locale } = useI18n()

const { data: page } = await useAsyncData(`index-${locale.value}`, () => {
  return queryCollection('index').where('language', '=', locale.value).first()
})

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { data: allProjects } = await useAsyncData(`home-projects-${locale.value}`, () => {
  return queryCollection('projects')
    .where('language', '=', locale.value)
    .order('date', 'DESC')
    .all()
})

const featuredProjects = computed(() => {
  const list = allProjects.value ?? []
  const flagged = list.filter(project => project.featured)
  return (flagged.length ? flagged : list).slice(0, 3)
})

const totalProjectsCount = computed(() => allProjects.value?.length ?? 0)

const { data: allNotes } = await useAsyncData('home-notes', () => {
  return queryCollection('notes')
    .order('date', 'DESC')
    .all()
})

const publishedNotes = computed(() => {
  return (allNotes.value ?? []).filter(note => !note.draft)
})

const recentNotes = computed(() => publishedNotes.value.slice(0, 3))
const totalNotesCount = computed(() => publishedNotes.value.length)

useSeoMeta({
  title: () => page.value?.seo?.title || page.value?.title,
  ogTitle: () => page.value?.seo?.title || page.value?.title,
  description: () => page.value?.seo?.description || page.value?.description,
  ogDescription: () => page.value?.seo?.description || page.value?.description
})
</script>

<template>
  <UPage v-if="page">
    <LandingHero :page />
    <UPageSection
      :ui="{
        container: 'pt-0! lg:grid lg:grid-cols-2 lg:gap-12'
      }"
    >
      <LandingAbout :page />
      <LandingWorkExperience :page />
    </UPageSection>
    <LandingFeaturedProjects
      v-if="page.featuredProjects && featuredProjects.length"
      :section="page.featuredProjects"
      :projects="featuredProjects"
      :total-count="totalProjectsCount"
    />
    <LandingRustJourney
      v-if="page.now"
      :now="page.now"
    />
    <LandingLatestNotes
      v-if="page.latestNotes && recentNotes.length"
      :section="page.latestNotes"
      :notes="recentNotes"
      :total-count="totalNotesCount"
    />
    <UPageSection
      v-if="page.stack"
      id="stack"
      :description="page.stack.description"
      class="scroll-mt-24"
      :ui="{
        container: 'px-0 pt-0! sm:gap-6 lg:gap-8',
        title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
        description: 'text-left text-pretty mt-3 text-sm sm:text-md lg:text-sm text-muted'
      }"
    >
      <template #title>
        <a
          href="#stack"
          class="group relative inline-flex items-center transition-colors duration-200 hover:text-primary focus-visible:text-primary lg:after:absolute lg:after:inset-y-0 lg:after:-inset-s-2 lg:after:w-2"
        >
          <span class="absolute -ms-8 top-0.5 opacity-0 group-hover:opacity-100 group-focus:opacity-100 p-1 bg-elevated border border-primary/40 text-primary rounded-md hidden lg:flex shadow-xs transition">
            <UIcon
              name="i-lucide-hash"
              class="size-4 shrink-0"
            />
          </span>
          {{ page.stack.title }}
        </a>
      </template>
      <LandingStack :items="page.stack.items" />
    </UPageSection>
    <LandingContactGate
      v-if="page.contact"
      :contact="page.contact"
    />
  </UPage>
</template>

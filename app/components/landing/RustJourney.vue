<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

const props = defineProps<{
  now: NonNullable<IndexCollectionItem['now']>
}>()

const noteIndex = ref(0)
const isCelebrating = ref(false)
let celebrateTimer: ReturnType<typeof setTimeout> | undefined

const currentNote = computed(() => {
  const notes = props.now.ferrisNotes
  if (!notes?.length) {
    return ''
  }
  return notes[noteIndex.value % notes.length]
})

function cycleNote() {
  if (props.now.ferrisNotes?.length > 1) {
    noteIndex.value = (noteIndex.value + 1) % props.now.ferrisNotes.length
  }
  isCelebrating.value = true
  if (celebrateTimer) {
    clearTimeout(celebrateTimer)
  }
  celebrateTimer = setTimeout(() => {
    isCelebrating.value = false
  }, 1100)
}

onBeforeUnmount(() => {
  if (celebrateTimer) {
    clearTimeout(celebrateTimer)
  }
})
</script>

<template>
  <UPageSection
    id="now"
    class="scroll-mt-24"
    :ui="{
      container: 'px-0 pt-0! sm:gap-6 lg:gap-8',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium'
    }"
  >
    <template #title>
      <a
        href="#now"
        class="group relative inline-flex items-center transition-colors duration-200 hover:text-primary focus-visible:text-primary lg:after:absolute lg:after:inset-y-0 lg:after:-inset-s-2 lg:after:w-2"
      >
        <span class="absolute -ms-8 top-0.5 opacity-0 group-hover:opacity-100 group-focus:opacity-100 p-1 bg-elevated border border-primary/40 text-primary rounded-md hidden lg:flex shadow-xs transition">
          <UIcon
            name="i-lucide-hash"
            class="size-4 shrink-0"
          />
        </span>
        {{ now.title }}
      </a>
    </template>

    <Motion
      :initial="{ opacity: 0, transform: 'translateY(14px)' }"
      :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
      :transition="{ duration: 0.45 }"
      :in-view-options="{ once: true }"
    >
      <div class="rust-now-card relative overflow-hidden rounded-2xl border border-[#CE422B]/25 bg-elevated/40 p-5 sm:p-6">
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -top-24 -end-20 size-56 rounded-full bg-[#CE422B]/12 blur-3xl"
        />

        <div class="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
          <div class="flex-1 min-w-0 space-y-3.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-1.5 rounded-full border border-[#CE422B]/30 bg-[#CE422B]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#B8381E] dark:text-[#F4845F]">
                <span class="relative flex size-1.5">
                  <span class="absolute inline-flex size-full rounded-full bg-[#CE422B] opacity-75 animate-ping" />
                  <span class="relative inline-flex size-1.5 rounded-full bg-[#CE422B]" />
                </span>
                {{ now.eyebrow }}
              </span>

              <span class="inline-flex items-center gap-1.5 rounded-full border border-default bg-default/70 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                <span class="text-[#CE422B] dark:text-[#F4845F]">❯</span>
                <span>{{ now.command }}</span>
              </span>
            </div>

            <p class="text-sm leading-relaxed text-pretty text-muted">
              {{ now.description }}
            </p>

            <div class="flex flex-wrap items-center gap-2 pt-0.5">
              <span
                v-for="item in now.focus"
                :key="item"
                class="inline-flex items-center rounded-md border border-default/80 bg-default/50 px-2.5 py-1 font-mono text-[11px] text-toned"
              >
                {{ item }}
              </span>
            </div>

            <div
              v-if="now.link"
              class="pt-1"
            >
              <ULink
                :to="now.link.to"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#B8381E] dark:text-[#F4845F] hover:underline underline-offset-4"
              >
                <UIcon
                  name="i-simple-icons-rust"
                  class="size-3.5 shrink-0"
                />
                <span>{{ now.link.label }}</span>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-3.5 shrink-0"
                />
              </ULink>
            </div>
          </div>

          <div class="flex flex-col items-center justify-center gap-3 md:w-56 md:shrink-0 border-t border-default/60 pt-4 md:border-t-0 md:border-s md:pt-0 md:ps-6">
            <UTooltip :text="$t('Click Ferris to cycle notes')">
              <button
                type="button"
                class="group relative flex flex-col items-center rounded-2xl p-2 transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CE422B]/60 cursor-pointer"
                :aria-label="$t('Click Ferris to cycle notes')"
                @click="cycleNote"
              >
                <FerrisMascot
                  :mood="isCelebrating ? 'celebrate' : 'idle'"
                  class="w-24 sm:w-28 h-auto drop-shadow-[0_6px_16px_rgba(206,66,43,0.22)]"
                />
              </button>
            </UTooltip>

            <button
              v-if="currentNote"
              type="button"
              class="w-full rounded-xl border border-default/80 bg-default/70 px-3 py-2 text-left font-mono text-[11px] leading-relaxed text-muted hover:border-[#CE422B]/35 transition-colors cursor-pointer"
              @click="cycleNote"
            >
              <span class="text-[#CE422B] dark:text-[#F4845F] me-1">//</span>
              <span class="text-toned">{{ currentNote }}</span>
              <span class="mt-1.5 flex items-center justify-between text-[10px] text-muted/80">
                <span>{{ noteIndex + 1 }}/{{ now.ferrisNotes.length }}</span>
                <span class="inline-flex items-center gap-1">
                  {{ $t('Next note') }}
                  <UIcon
                    name="i-lucide-refresh-cw"
                    class="size-2.5"
                  />
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </Motion>
  </UPageSection>
</template>

<style scoped>
.rust-now-card {
  transition: border-color 250ms ease, box-shadow 250ms ease;
}

.rust-now-card:hover {
  border-color: color-mix(in srgb, #CE422B 42%, var(--ui-border));
  box-shadow: 0 12px 32px -18px rgba(206, 66, 43, 0.35);
}
</style>

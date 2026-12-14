<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

const props = defineProps<{
  contact: NonNullable<IndexCollectionItem['contact']>
}>()

const progress = ref(0)
const isDragging = ref(false)
const hasInteracted = ref(false)
const unlocked = ref(false)
const honeypot = ref('')

const XOR_KEY = 42

const ENCODED_CHANNELS = {
  linkedin: [
    66, 95, 88, 93, 93, 21, 31, 5, 92, 91, 90, 0, 67, 89, 68, 64, 73, 73, 71,
    65, 30, 73, 68, 65, 2, 71, 65, 31, 71, 74, 69, 70, 75, 67, 29, 73, 74, 94,
    79, 79, 67, 92, 69, 6, 27, 76, 79, 23, 9, 28, 31, 24, 79, 1
  ],
  discord: [
    66, 95, 88, 93, 93, 21, 31, 5, 79, 69, 94, 77, 64, 66, 78, 5, 75, 74, 1,
    123, 100, 107, 96, 98, 92, 94, 78, 87, 126
  ],
  bluesky: [
    66, 95, 88, 93, 93, 21, 31, 5, 73, 95, 70, 87, 1, 81, 90, 91, 3, 93, 92,
    64, 86, 67, 71, 73, 2, 67, 78, 89, 65, 78, 64, 0, 74, 74, 70, 4, 73, 95,
    70, 87, 1, 67, 69, 72, 69, 76, 66
  ]
} as const

function decodeChannel(bytes: readonly number[]): string {
  return String.fromCharCode(
    ...bytes.map((code, idx) => code ^ (XOR_KEY + (idx % 7)))
  )
}

interface ResolvedChannel {
  key: 'linkedin' | 'discord' | 'bluesky'
  label: string
  caption: string
  icon: string
  brandColor: string
  recommended?: boolean
  href: string
}

const resolvedChannels = computed<ResolvedChannel[]>(() => {
  if (!unlocked.value || honeypot.value.trim().length > 0) {
    return []
  }

  return [
    {
      key: 'linkedin',
      label: props.contact.channels.linkedin.label,
      caption: props.contact.channels.linkedin.caption,
      icon: 'i-simple-icons-linkedin',
      brandColor: '#0A66C2',
      recommended: true,
      href: decodeChannel(ENCODED_CHANNELS.linkedin)
    },
    {
      key: 'discord',
      label: props.contact.channels.discord.label,
      caption: props.contact.channels.discord.caption,
      icon: 'i-simple-icons-discord',
      brandColor: '#5865F2',
      href: decodeChannel(ENCODED_CHANNELS.discord)
    },
    {
      key: 'bluesky',
      label: props.contact.channels.bluesky.label,
      caption: props.contact.channels.bluesky.caption,
      icon: 'i-simple-icons-bluesky',
      brandColor: '#0285FF',
      href: decodeChannel(ENCODED_CHANNELS.bluesky)
    }
  ]
})

const normalizedProgress = computed(() => Math.min(1, Math.max(0, progress.value / 100)))

const hintOpacity = computed(() => Math.max(0, 1 - progress.value / 55))

function onSliderInput(event: Event) {
  const target = event.target as HTMLInputElement
  const value = Number(target.value)
  hasInteracted.value = true
  progress.value = value

  if (value >= 95 && honeypot.value.trim() === '') {
    progress.value = 100
    isDragging.value = false
    unlocked.value = true
  }
}

function onPointerStart() {
  isDragging.value = true
  hasInteracted.value = true
}

function onPointerEnd() {
  isDragging.value = false
  if (!unlocked.value) {
    if (progress.value >= 95 && hasInteracted.value && honeypot.value.trim() === '') {
      progress.value = 100
      unlocked.value = true
    } else {
      progress.value = 0
    }
  }
}

function resetGate() {
  unlocked.value = false
  progress.value = 0
  hasInteracted.value = false
}
</script>

<template>
  <UPageSection
    id="contact"
    class="scroll-mt-24"
    :ui="{
      container: 'px-0 pt-0! gap-4 sm:gap-5',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
      description: 'text-left text-pretty mt-2 text-sm sm:text-md lg:text-sm text-muted'
    }"
  >
    <template #title>
      <a
        href="#contact"
        class="group relative inline-flex items-center transition-colors duration-200 hover:text-primary focus-visible:text-primary lg:after:absolute lg:after:inset-y-0 lg:after:-inset-s-2 lg:after:w-2"
      >
        <span class="absolute -ms-8 top-0.5 opacity-0 group-hover:opacity-100 group-focus:opacity-100 p-1 bg-elevated border border-primary/40 text-primary rounded-md hidden lg:flex shadow-xs transition">
          <UIcon
            name="i-lucide-hash"
            class="size-4 shrink-0"
          />
        </span>
        {{ contact.title }}
      </a>
    </template>

    <template #description>
      <div
        v-if="!unlocked"
        class="text-pretty"
      >
        {{ contact.description }}
      </div>
      <div
        v-else
        class="flex flex-wrap items-center justify-between gap-3"
      >
        <div class="flex items-center gap-2.5 min-w-0">
          <FerrisMascot
            mood="celebrate"
            class="w-9 shrink-0 h-auto"
          />
          <span class="text-pretty">
            {{ contact.unlockedHint }}
          </span>
        </div>
        <UButton
          color="neutral"
          variant="ghost"
          size="xs"
          icon="i-lucide-lock"
          class="font-mono shrink-0"
          :label="contact.resetLabel"
          @click="resetGate"
        />
      </div>
    </template>

    <div class="relative">
      <!-- Honeypot for naive automated bots -->
      <input
        v-model="honeypot"
        type="text"
        name="website"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
        class="sr-only"
      >

      <div
        v-if="!unlocked"
        class="ferris-track relative h-14 w-full select-none overflow-hidden rounded-2xl border border-default bg-elevated/45 transition-colors hover:border-primary/40 focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/25"
        :style="{ '--progress': normalizedProgress }"
      >
        <!-- Filled trail (hidden at 0% for crisp resting state) -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-y-0 start-0 rounded-2xl bg-gradient-to-r from-[#CE422B]/16 via-[#CE422B]/22 to-primary/25"
          :class="{ 'transition-all duration-300 ease-out': !isDragging }"
          :style="{
            width: progress > 0 ? `calc(62px + (100% - 62px) * ${normalizedProgress})` : '0px',
            opacity: progress > 0 ? 1 : 0
          }"
        />

        <!-- Centered action hint -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 flex items-center justify-center px-16 text-center"
          :style="{ opacity: hintOpacity }"
        >
          <span class="truncate font-mono text-xs text-muted">
            {{ contact.gateHint }}
          </span>
        </div>

        <!-- Destination lock / progress target -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 flex h-9 min-w-9 items-center justify-center rounded-xl border border-dashed px-2 transition-colors duration-200"
          :class="progress >= 80 ? 'border-primary/70 bg-primary/15 text-primary' : 'border-default bg-default/70 text-muted'"
        >
          <UIcon
            v-if="progress === 0 || progress >= 80"
            :name="progress >= 80 ? 'i-lucide-lock-open' : 'i-lucide-lock'"
            class="size-4"
          />
          <span
            v-else
            class="font-mono text-[11px] font-medium tabular-nums"
          >
            {{ Math.round(progress) }}%
          </span>
        </div>

        <!-- Movable Ferris thumb -->
        <div
          aria-hidden="true"
          class="ferris-thumb pointer-events-none absolute top-1/2 -translate-y-1/2 flex h-11 w-14 items-center justify-center rounded-xl border border-[#CE422B]/35 bg-default shadow-xs"
          :class="{ 'transition-all duration-300 ease-out': !isDragging }"
        >
          <FerrisMascot
            :mood="progress > 70 ? 'happy' : progress > 5 ? 'curious' : 'idle'"
            :walking="isDragging && progress > 0"
            class="w-11 h-auto"
          />
        </div>

        <!-- Native accessible range overlay -->
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          :value="progress"
          :aria-label="contact.sliderLabel"
          class="absolute inset-0 h-full w-full opacity-0 cursor-grab active:cursor-grabbing"
          @input="onSliderInput"
          @pointerdown="onPointerStart"
          @pointerup="onPointerEnd"
          @pointercancel="onPointerEnd"
        >
      </div>

      <ClientOnly v-else>
        <Motion
          :initial="{ opacity: 0, y: 10 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.35 }"
          class="grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          <a
            v-for="channel in resolvedChannels"
            :key="channel.key"
            :href="channel.href"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-channel-card group relative flex flex-col justify-between gap-3 rounded-xl border p-4 transition-all duration-250 hover:-translate-y-0.5"
            :class="
              channel.recommended
                ? 'border-primary/40 bg-primary/[0.05]'
                : 'border-default bg-elevated/40'
            "
            :style="{ '--channel-color': channel.brandColor }"
          >
            <div class="flex items-start justify-between gap-2">
              <span class="inline-flex size-9 items-center justify-center rounded-lg border border-default bg-default/80 text-muted group-hover:text-[var(--channel-color)] transition-colors">
                <UIcon
                  :name="channel.icon"
                  class="size-4.5"
                />
              </span>

              <div class="inline-flex items-center gap-1.5">
                <span
                  v-if="channel.recommended"
                  class="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium text-primary"
                >
                  {{ contact.recommendedBadge }}
                </span>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  :class="channel.recommended ? 'text-primary' : 'text-muted group-hover:text-highlighted'"
                />
              </div>
            </div>

            <div>
              <span class="text-sm font-medium text-highlighted group-hover:text-[var(--channel-color)] transition-colors">
                {{ channel.label }}
              </span>
              <p class="mt-1 text-xs leading-relaxed text-muted text-pretty">
                {{ channel.caption }}
              </p>
            </div>
          </a>
        </Motion>
      </ClientOnly>
    </div>
  </UPageSection>
</template>

<style scoped>
.ferris-thumb {
  left: calc(6px + (100% - 68px) * var(--progress, 0));
}

.contact-channel-card:hover,
.contact-channel-card:focus-visible {
  border-color: color-mix(in srgb, var(--channel-color) 55%, transparent);
  box-shadow: 0 10px 26px -14px color-mix(in srgb, var(--channel-color) 55%, transparent);
}
</style>

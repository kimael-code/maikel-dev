<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    mood?: 'idle' | 'happy' | 'curious' | 'celebrate'
    walking?: boolean
    decorative?: boolean
  }>(),
  {
    mood: 'idle',
    walking: false,
    decorative: true
  }
)

const uid = useId()
const shellGradientId = `ferris-shell-${uid}`
const clawGradientId = `ferris-claw-${uid}`

const isJoyful = computed(
  () => props.mood === 'happy' || props.mood === 'celebrate'
)
</script>

<template>
  <svg
    viewBox="0 0 120 86"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :aria-hidden="decorative ? 'true' : undefined"
    :role="decorative ? undefined : 'img'"
    class="ferris-svg select-none overflow-visible"
    :class="[
      `ferris-mood-${mood}`,
      { 'ferris-walking': walking }
    ]"
  >
    <defs>
      <linearGradient
        :id="shellGradientId"
        x1="60"
        y1="14"
        x2="60"
        y2="72"
        gradientUnits="userSpaceOnUse"
      >
        <stop
          offset="0%"
          stop-color="#F67635"
        />
        <stop
          offset="55%"
          stop-color="#E44D26"
        />
        <stop
          offset="100%"
          stop-color="#C23815"
        />
      </linearGradient>
      <linearGradient
        :id="clawGradientId"
        x1="0"
        y1="0"
        x2="0"
        y2="1"
      >
        <stop
          offset="0%"
          stop-color="#F2672E"
        />
        <stop
          offset="100%"
          stop-color="#BD3615"
        />
      </linearGradient>
    </defs>

    <!-- Soft ground shadow -->
    <ellipse
      cx="60"
      cy="80"
      rx="34"
      ry="4.5"
      fill="currentColor"
      class="ferris-shadow text-black/15 dark:text-black/45"
    />

    <g class="ferris-body-group">
      <!-- Little crab legs -->
      <g
        stroke="#B53414"
        stroke-width="4.2"
        stroke-linecap="round"
      >
        <path
          class="ferris-leg ferris-leg-odd"
          d="M36 64 Q30 72 25 75"
        />
        <path
          class="ferris-leg ferris-leg-even"
          d="M46 67 Q43 74 40 77"
        />
        <path
          class="ferris-leg ferris-leg-odd"
          d="M55 68 Q54 75 52 78"
        />
        <path
          class="ferris-leg ferris-leg-even"
          d="M65 68 Q66 75 68 78"
        />
        <path
          class="ferris-leg ferris-leg-odd"
          d="M74 67 Q77 74 80 77"
        />
        <path
          class="ferris-leg ferris-leg-even"
          d="M84 64 Q90 72 95 75"
        />
      </g>

      <!-- Left claw -->
      <g class="ferris-claw-left">
        <path
          d="M27 50 C17 48 11 42 10 34 C9 27 14 23 19 25 C21 26 21 30 18 32 C22 33 25 30 26 27 C29 28 31 33 29 39 C28 43 29 46 32 48 Z"
          :fill="`url(#${clawGradientId})`"
          stroke="#A62D10"
          stroke-width="1.8"
          stroke-linejoin="round"
        />
      </g>

      <!-- Right claw -->
      <g class="ferris-claw-right">
        <path
          d="M93 50 C103 48 109 42 110 34 C111 27 106 23 101 25 C99 26 99 30 102 32 C98 33 95 30 94 27 C91 28 89 33 91 39 C92 43 91 46 88 48 Z"
          :fill="`url(#${clawGradientId})`"
          stroke="#A62D10"
          stroke-width="1.8"
          stroke-linejoin="round"
        />
      </g>

      <!-- Iconic scalloped Ferris carapace -->
      <path
        d="M24 49
           C22 41 26 33 32 29
           C33 23 40 20 46 21
           C49 16 55 14 60 15
           C65 14 71 16 74 21
           C80 20 87 23 88 29
           C94 33 98 41 96 49
           C98 57 92 65 82 68
           C72 71 48 71 38 68
           C28 65 22 57 24 49 Z"
        :fill="`url(#${shellGradientId})`"
        stroke="#A62D10"
        stroke-width="2"
        stroke-linejoin="round"
      />

      <!-- Subtle shell specular highlight -->
      <path
        d="M42 25 C49 21 71 21 78 25"
        stroke="#FFB088"
        stroke-opacity="0.55"
        stroke-width="2.5"
        stroke-linecap="round"
      />

      <!-- Rosy cheeks -->
      <ellipse
        cx="35"
        cy="52"
        rx="4.8"
        ry="2.6"
        fill="#FF9F7A"
        opacity="0.45"
      />
      <ellipse
        cx="85"
        cy="52"
        rx="4.8"
        ry="2.6"
        fill="#FF9F7A"
        opacity="0.45"
      />

      <!-- Eyes -->
      <g
        v-if="!isJoyful"
        class="ferris-eyes"
      >
        <circle
          cx="46"
          cy="44"
          r="6.2"
          fill="#1A1210"
        />
        <circle
          cx="44"
          cy="42"
          r="2.1"
          fill="#FFFFFF"
        />
        <circle
          cx="48.5"
          cy="46.2"
          r="0.9"
          fill="#FFFFFF"
          opacity="0.8"
        />

        <circle
          cx="74"
          cy="44"
          r="6.2"
          fill="#1A1210"
        />
        <circle
          cx="72"
          cy="42"
          r="2.1"
          fill="#FFFFFF"
        />
        <circle
          cx="76.5"
          cy="46.2"
          r="0.9"
          fill="#FFFFFF"
          opacity="0.8"
        />
      </g>

      <!-- Happy curved eyes -->
      <g
        v-else
        stroke="#1A1210"
        stroke-width="3.2"
        stroke-linecap="round"
      >
        <path d="M40 46 Q46 39 52 46" />
        <path d="M68 46 Q74 39 80 46" />
      </g>

      <!-- Mouth -->
      <path
        v-if="mood === 'curious'"
        d="M57 54 Q60 56 63 54"
        stroke="#1A1210"
        stroke-width="2.4"
        stroke-linecap="round"
      />
      <path
        v-else-if="mood === 'celebrate'"
        d="M52 52 Q60 61 68 52"
        stroke="#1A1210"
        stroke-width="2.6"
        stroke-linecap="round"
        fill="#7A1D0A"
      />
      <path
        v-else
        d="M54 53 Q60 58 66 53"
        stroke="#1A1210"
        stroke-width="2.5"
        stroke-linecap="round"
      />
    </g>
  </svg>
</template>

<style scoped>
.ferris-body-group {
  transform-origin: 60px 54px;
  animation: ferris-bob 3.6s ease-in-out infinite;
}

.ferris-shadow {
  transform-origin: 60px 80px;
  animation: ferris-shadow-pulse 3.6s ease-in-out infinite;
}

.ferris-eyes {
  transform-origin: 60px 44px;
  animation: ferris-blink 5.5s ease-in-out infinite;
}

.ferris-claw-left {
  transform-origin: 28px 46px;
  transition: transform 250ms ease;
}

.ferris-claw-right {
  transform-origin: 92px 46px;
  transition: transform 250ms ease;
}

.ferris-mood-happy .ferris-claw-left,
.ferris-mood-celebrate .ferris-claw-left {
  animation: ferris-wave-left 0.65s ease-in-out infinite alternate;
}

.ferris-mood-happy .ferris-claw-right,
.ferris-mood-celebrate .ferris-claw-right {
  animation: ferris-wave-right 0.65s ease-in-out infinite alternate;
}

.ferris-mood-celebrate .ferris-body-group {
  animation: ferris-hop 0.75s ease-in-out infinite;
}

.ferris-walking .ferris-body-group {
  animation: ferris-scuttle-body 0.35s ease-in-out infinite;
}

.ferris-walking .ferris-leg-odd {
  transform-origin: 60px 66px;
  animation: ferris-scuttle-odd 0.25s ease-in-out infinite alternate;
}

.ferris-walking .ferris-leg-even {
  transform-origin: 60px 66px;
  animation: ferris-scuttle-even 0.25s ease-in-out infinite alternate;
}

@keyframes ferris-bob {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-2.5px);
  }
}

@keyframes ferris-shadow-pulse {
  0%, 100% {
    transform: scaleX(1);
    opacity: 1;
  }
  50% {
    transform: scaleX(0.92);
    opacity: 0.75;
  }
}

@keyframes ferris-blink {
  0%, 45%, 51%, 100% {
    transform: scaleY(1);
  }
  48% {
    transform: scaleY(0.1);
  }
}

@keyframes ferris-wave-left {
  from {
    transform: rotate(-4deg);
  }
  to {
    transform: rotate(-16deg) translateY(-2px);
  }
}

@keyframes ferris-wave-right {
  from {
    transform: rotate(4deg);
  }
  to {
    transform: rotate(16deg) translateY(-2px);
  }
}

@keyframes ferris-hop {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  35% {
    transform: translateY(-5px) rotate(-2deg);
  }
  70% {
    transform: translateY(-4px) rotate(2deg);
  }
}

@keyframes ferris-scuttle-body {
  0%, 100% {
    transform: translateY(0px) rotate(-2deg);
  }
  50% {
    transform: translateY(-2px) rotate(2deg);
  }
}

@keyframes ferris-scuttle-odd {
  from {
    transform: translateY(0px);
  }
  to {
    transform: translateY(-2.5px);
  }
}

@keyframes ferris-scuttle-even {
  from {
    transform: translateY(-2.5px);
  }
  to {
    transform: translateY(0px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ferris-body-group,
  .ferris-shadow,
  .ferris-eyes,
  .ferris-claw-left,
  .ferris-claw-right,
  .ferris-leg {
    animation: none !important;
  }
}
</style>

<script setup lang="ts">
interface StackItem {
  name: string
  icon: string
  color?: string
  badge?: string
  highlight?: boolean
}

defineProps<{
  items?: StackItem[]
}>()
</script>

<template>
  <div
    v-if="items"
    class="grid gap-3"
    :class="items.length <= 8 ? 'grid-cols-4 md:grid-cols-8' : 'grid-cols-4 sm:grid-cols-6'"
  >
    <UTooltip
      v-for="(tech, index) in items"
      :key="index"
      :text="tech.badge ? `${tech.name} · ${tech.badge}` : tech.name"
    >
      <div
        class="relative flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-300 group aspect-square"
        :class="
          tech.highlight
            ? 'border-dashed border-[#CE422B]/45 bg-[#CE422B]/[0.05] hover:bg-[#CE422B]/[0.09]'
            : 'border-default bg-default/5 hover:bg-default/10'
        "
        :style="{ '--brand-color': tech.color || 'var(--ui-primary)' }"
      >
        <span
          v-if="tech.highlight"
          aria-hidden="true"
          class="absolute top-2 end-2 flex size-2"
        >
          <span class="absolute inline-flex size-full rounded-full bg-[#CE422B] opacity-75 animate-ping" />
          <span class="relative inline-flex size-2 rounded-full bg-[#CE422B]" />
        </span>

        <FerrisMascot
          v-if="tech.highlight"
          mood="happy"
          class="pointer-events-none absolute -top-3.5 -end-2 w-8 h-auto opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 group-active:opacity-100 transition-all duration-300"
        />

        <UIcon
          :name="tech.icon"
          class="size-8 transition-all duration-300 transform group-hover:scale-110 group-active:scale-110 group-hover:text-[var(--brand-color)] group-active:text-[var(--brand-color)]"
          :class="tech.highlight ? 'text-[#CE422B]/80 dark:text-[#F4845F]/85' : 'text-muted'"
        />
      </div>
    </UTooltip>
  </div>
</template>

<style scoped>
.group:hover,
.group:active {
  border-color: color-mix(in srgb, var(--brand-color) 30%, transparent);
  box-shadow: 0 0 15px -5px var(--brand-color);
}
</style>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{
  links: NavigationMenuItem[]
}>()
</script>

<template>
  <div class="pointer-events-none fixed top-2 sm:top-4 inset-x-0 z-50 flex justify-center px-2">
    <UNavigationMenu
      :items="links"
      variant="pill"
      color="primary"
      highlight
      highlight-color="primary"
      class="pointer-events-auto nav-glass-pill max-w-full rounded-full px-2 sm:px-4"
      :ui="{
        list: 'gap-0.5 sm:gap-1',
        link: 'px-2 sm:px-3 py-1 text-xs sm:text-sm rounded-full before:rounded-full data-[active]:before:bg-primary/12 after:-bottom-1.5 after:inset-x-2 sm:after:inset-x-3 after:h-[2px]',
        linkLeadingIcon: 'hidden'
      }"
    >
      <template #list-trailing>
        <ColorModeButton />
        <LanguageToggle />
      </template>
    </UNavigationMenu>
  </div>
</template>

import type { NavigationMenuItem } from '@nuxt/ui'

export const navLinks = (): NavigationMenuItem[] => {
  const { t } = useI18n()
  const localePath = useLocalePath()
  const route = useRoute()
  const notesPath = localePath('/notes')

  return [
    {
      label: t('Home'),
      icon: 'i-lucide-home',
      to: localePath('/')
    },
    {
      label: t('Projects'),
      icon: 'i-lucide-folder',
      to: localePath('/projects')
    },
    {
      label: t('Notes'),
      icon: 'i-lucide-notebook-pen',
      to: notesPath,
      active: route.path === notesPath || route.path.startsWith(`${notesPath}/`)
    },
    {
      label: t('About'),
      icon: 'i-lucide-user',
      to: localePath('/about')
    }
  ]
}

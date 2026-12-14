import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const createBaseSchema = () =>
  z.object({
    title: z.string(),
    description: z.string()
  })

const createButtonSchema = () =>
  z.object({
    label: z.string(),
    icon: z.string().optional(),
    to: z.string().optional(),
    color: z
      .enum(['primary', 'neutral', 'success', 'warning', 'error', 'info'])
      .optional(),
    size: z.enum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
    variant: z
      .enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link'])
      .optional(),
    target: z.enum(['_blank', '_self']).optional()
  })

const createImageSchema = () =>
  z.object({
    src: z.string().editor({ input: 'media' }),
    alt: z.string()
  })

const createSeoSchema = () =>
  z
    .object({
      title: z.string(),
      description: z.string(),
      keywords: z.string().optional()
    })
    .optional()

const createFaqSchema = () =>
  createBaseSchema().extend({
    categories: z.array(
      z.object({
        title: z.string().nonempty(),
        questions: z.array(
          z.object({
            label: z.string().nonempty(),
            content: z.string().nonempty()
          })
        )
      })
    )
  })

export default defineContentConfig({
  collections: {
    index: defineCollection({
      type: 'page',
      source: [{ include: 'en/index.yml' }, { include: 'es/index.yml' }],
      schema: z.object({
        seo: createSeoSchema(),
        hero: z
          .object({
            links: z.array(createButtonSchema()).optional(),
            images: z.array(createImageSchema()).optional()
          })
          .optional(),
        about: createBaseSchema(),
        featuredProjects: z
          .object({
            title: z.string(),
            description: z.string(),
            viewAllLabel: z.string()
          })
          .optional(),
        latestNotes: z
          .object({
            title: z.string(),
            description: z.string(),
            viewAllLabel: z.string()
          })
          .optional(),
        stack: z
          .object({
            title: z.string(),
            description: z.string(),
            items: z.array(
              z.object({
                name: z.string(),
                icon: z.string(),
                color: z.string().optional(),
                badge: z.string().optional(),
                highlight: z.boolean().optional()
              })
            )
          })
          .optional(),
        now: z
          .object({
            title: z.string(),
            eyebrow: z.string(),
            command: z.string(),
            description: z.string(),
            focus: z.array(z.string()),
            ferrisNotes: z.array(z.string()),
            link: z
              .object({
                label: z.string(),
                to: z.string()
              })
              .optional()
          })
          .optional(),
        experience: createBaseSchema().extend({
          items: z.array(
            z.object({
              date: z.string(),
              position: z.string(),
              company: z.object({
                name: z.string(),
                url: z.string(),
                color: z.string()
              })
            })
          )
        }),
        contact: z
          .object({
            title: z.string(),
            description: z.string(),
            gateHint: z.string(),
            sliderLabel: z.string(),
            unlockedHint: z.string(),
            recommendedBadge: z.string(),
            resetLabel: z.string(),
            channels: z.object({
              linkedin: z.object({
                label: z.string(),
                caption: z.string()
              }),
              discord: z.object({
                label: z.string(),
                caption: z.string()
              }),
              bluesky: z.object({
                label: z.string(),
                caption: z.string()
              })
            })
          })
          .optional(),
        language: z.enum(['en', 'es'])
      })
    }),
    projects: defineCollection({
      type: 'data',
      source: [
        { include: 'en/projects/*.yml' },
        { include: 'es/projects/*.yml' }
      ],
      schema: z.object({
        title: z.string().nonempty(),
        description: z.string().nonempty(),
        image: z.string().nonempty().editor({ input: 'media' }),
        url: z.string().nonempty(),
        tags: z.array(z.string()),
        date: z.date(),
        featured: z.boolean().optional(),
        language: z.enum(['en', 'es'])
      })
    }),
    pages: defineCollection({
      type: 'page',
      source: [{ include: 'en/projects.yml' }, { include: 'es/projects.yml' }],
      schema: z.object({
        seo: createSeoSchema(),
        links: z.array(createButtonSchema()),
        language: z.enum(['en', 'es'])
      })
    }),
    about: defineCollection({
      type: 'page',
      source: [{ include: 'en/about.yml' }, { include: 'es/about.yml' }],
      schema: z.object({
        seo: createSeoSchema(),
        intro: z.string(),
        personal: z.string(),
        stack: z
          .object({
            content: z.string(),
            items: z.array(
              z.object({
                name: z.string(),
                icon: z.string(),
                color: z.string().optional(),
                badge: z.string().optional(),
                highlight: z.boolean().optional()
              })
            )
          })
          .optional(),
        faq: createFaqSchema().optional(),
        images: z.array(createImageSchema()),
        language: z.enum(['en', 'es'])
      })
    }),
    notes: defineCollection({
      type: 'page',
      source: 'notes/*.md',
      schema: z.object({
        title: z.string().nonempty(),
        description: z.string().nonempty(),
        date: z.string().nonempty(),
        lang: z.enum(['es', 'en']),
        tags: z.array(z.string()).default([]),
        readingTime: z.number().optional(),
        draft: z.boolean().optional()
      })
    })
  }
})

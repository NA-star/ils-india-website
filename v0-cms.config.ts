import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    pages: defineCollection({
      label: 'Website pages',
      schema: defaultSchema.extend({
        eyebrow: z.string().min(1),
        heroImage: fields.image().optional(),
        heroImageAlt: z.string().optional(),
        story: z
          .array(
            z.object({
              eyebrow: z.string().min(1),
              heading: z.string().min(1),
              body: fields.markdown(),
              image: fields.image().optional(),
              imageAlt: z.string().optional(),
              caption: z.string().optional(),
              points: z.array(z.string()).default([]),
            }),
          )
          .optional(),
        focus: z
          .object({
            eyebrow: z.string().min(1),
            heading: z.string().min(1),
            intro: z.string().optional(),
            areas: z
              .array(
                z.object({
                  title: z.string().min(1),
                  description: z.string().min(1),
                  points: z.array(z.string()).default([]),
                }),
              )
              .default([]),
          })
          .optional(),
        process: z
          .object({
            eyebrow: z.string().min(1),
            heading: z.string().min(1),
            intro: fields.markdown(),
            image: fields.image().optional(),
            imageAlt: z.string().optional(),
            caption: z.string().optional(),
            steps: z
              .array(
                z.object({
                  title: z.string().min(1),
                  description: z.string().min(1),
                }),
              )
              .default([]),
          })
          .optional(),
      }),
    }),
    solutions: defineCollection({
      label: 'Solutions',
      sortBy: 'order',
      sortOrder: 'asc',
      schema: defaultSchema.extend({
        eyebrow: z.string().min(1),
        shortTitle: z.string().min(1).meta({ description: 'Short label used in the footer, solutions page, and cards' }),
        navDescription: z.string().min(1).meta({ description: 'One short line describing the solution' }),
        category: z.string().min(1),
        icon: z.enum(['pos', 'sim', 'sound-box']).default('pos'),
        order: z.number().int().min(1).default(1),
        summary: z.string().min(1),
        tags: z.array(z.string()).default([]),
        heroImage: fields.image(),
        heroImageAlt: z.string().min(1),
        highlights: z
          .array(
            z.object({
              title: z.string().min(1),
              description: z.string().min(1),
            }),
          )
          .default([]),
        flow: z.array(z.string().min(1)).default([]),
        animation: z
          .enum(['soundbox-flow', 'pos-flow', 'sim-iot-flow'])
          .optional()
          .meta({ description: 'Optional animated journey shown on the solution page' }),
        sections: z
          .array(
            z.object({
              eyebrow: z.string().min(1),
              heading: z.string().min(1),
              body: fields.markdown(),
              points: z.array(z.string()).default([]),
            }),
          )
          .default([]),
        stepsEyebrow: z.string().optional(),
        stepsHeading: z.string().optional(),
        stepsIntro: fields.markdown().optional(),
        steps: z
          .array(
            z.object({
              title: z.string().min(1),
              description: z.string().min(1),
            }),
          )
          .default([]),
      }),
    }),
    'case-studies': defineCollection({
      label: 'Case studies',
      schema: defaultSchema.extend({
        sector: z.string().min(1),
        description: z.string().min(1),
        metric: z.string().min(1),
        metricLabel: z.string().min(1),
        services: z.array(z.string()).min(1),
      }),
    }),
  },
})

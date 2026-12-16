import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const subjects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/subjects' }),
  schema: z.object({
    title: z.string(),
    badge: z.string(),
    category: z.string(),
    description: z.string(),
    accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    order: z.number().default(100),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/guides' }),
  schema: z.object({
    subject: z.string(),
    title: z.string(),
    subtitle: z.string(),
    priority: z.number().optional(),
    pill: z.string().optional(),
    fixes: z.string().optional(),
    relatedWorksheet: z.string().optional(),
    videos: z
      .array(
        z.object({
          source: z.string(),
          title: z.string(),
          subtitle: z.string(),
          url: z.string().url(),
        })
      )
      .optional(),
    footer: z.string().optional(),
  }),
});

const worksheets = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/worksheets' }),
  schema: z.object({
    subject: z.string(),
    title: z.string(),
    subtitle: z.string().optional(),
    pill: z.string().optional(),
    badge: z.string().optional(),
    group: z.string().optional(),
    order: z.number().optional(),
    relatedGuide: z.string().optional(),
    footer: z.string().optional(),
    keyConcepts: z
      .array(
        z.object({
          term: z.string(),
          definition: z.string(),
        })
      )
      .optional(),
    sections: z.array(
      z.object({
        heading: z.string(),
        variant: z.enum(['missed', 'practice']).optional(),
        problems: z.array(
          z.object({
            ref: z.string(),
            original: z.boolean().optional(),
            stem: z.string(),
            image: z.string().optional(),
            imageAlt: z.string().optional(),
            table: z
              .object({
                headers: z.array(z.string()).optional(),
                rows: z.array(
                  z.object({
                    header: z.string().optional(),
                    cells: z.array(z.string()),
                  })
                ),
              })
              .optional(),
            options: z
              .array(
                z.object({
                  label: z.string(),
                  text: z.string(),
                })
              )
              .optional(),
            steps: z.array(z.string()),
            answer: z.string(),
            tip: z.string().optional(),
          })
        ),
      })
    ),
  }),
});

const quizzes = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/quizzes' }),
  schema: z.object({
    subject: z.string(),
    title: z.string(),
    subtitle: z.string(),
    intro: z.string().optional(),
    shuffleByDefault: z.boolean().default(true),
    questions: z.array(
      z.object({
        id: z.string(),
        prompt: z.string(),
        image: z.string().optional(),
        imageAlt: z.string().optional(),
        table: z
          .object({
            headers: z.array(z.string()).optional(),
            rows: z.array(
              z.object({
                header: z.string().optional(),
                cells: z.array(z.string()),
              })
            ),
          })
          .optional(),
        noShuffle: z.boolean().optional(),
        options: z.array(
          z.object({
            label: z.string(),
            text: z.string(),
          })
        ),
        answer: z.string(),
        explanation: z.string(),
      })
    ),
  }),
});

const tests = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/tests' }),
  schema: z.object({
    subject: z.string(),
    title: z.string(),
    date: z.string(),
    generatedDate: z.string().optional(),
    subtitle: z.string(),
    rawHtmlPath: z.string().optional(),
    studyPlanSlug: z.string().optional(),
    sections: z.array(z.string()),
    questions: z.array(
      z.object({
        section: z.string(),
        module: z.number(),
        qnum: z.number(),
        seq: z.number(),
        dup: z.boolean().default(false),
        stem: z.string(),
        options: z.array(
          z.object({
            correct: z.boolean(),
            text: z.string(),
          })
        ),
        selected: z.string(),
        correct: z.string(),
        status: z.string(),
        rationale: z.array(z.string()),
      })
    ),
  }),
});

const studyPlans = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/study-plans' }),
  schema: z.object({
    subject: z.string(),
    testSlug: z.string().optional(),
    title: z.string(),
    subtitle: z.string(),
  }),
});

export const collections = {
  subjects,
  guides,
  worksheets,
  quizzes,
  tests,
  studyPlans,
};

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const vocabulary = z.object({
  zh: z.string(),
  py: z.string(),
  pos: z.string().optional(),
  en: z.string(),
  vi: z.string(),
  exampleZh: z.string(),
  exampleVi: z.string(),
});

const exercise = z.object({
  question: z.string(),
  options: z.array(z.string()),
  answer: z.number().int().nonnegative(),
});

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    level: z.string(),
    levelTitle: z.string(),
    section: z.string(),
    lessonNumber: z.number().int().positive(),
    title: z.string(),
    pinyin: z.string(),
    vietnameseTitle: z.string(),
    objectives: z.array(z.string()),
    vocabulary: z.array(vocabulary),
    quiz: z.array(exercise),
  }),
});

export const collections = { lessons };

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import {
  sessionSchema, resourcesFile, scheduleSchema, teamSchema, coursesSchema,
  prerequisitesSchema, contactSchema, faqSchema, programmeSchema,
} from './lib/schemas.ts';

// Entry id = the session folder name, e.g. "01-ai-evolution-and-fundamentals".
const folderId = ({ entry }: { entry: string }) => entry.split('/')[0];

const sessions = defineCollection({
  loader: glob({ base: './src/content/sessions', pattern: '*/index.md', generateId: folderId }),
  schema: sessionSchema,
});
const sessionResources = defineCollection({
  loader: glob({ base: './src/content/sessions', pattern: '*/resources.yaml', generateId: folderId }),
  schema: resourcesFile,
});

const one = (file: string) => glob({ base: './src/content/data', pattern: file, generateId: () => 'main' });

export const collections = {
  sessions,
  sessionResources,
  schedule: defineCollection({ loader: one('schedule.yaml'), schema: scheduleSchema }),
  team: defineCollection({ loader: one('team.yaml'), schema: teamSchema }),
  courses: defineCollection({ loader: one('courses.yaml'), schema: coursesSchema }),
  prerequisites: defineCollection({ loader: one('prerequisites.yaml'), schema: prerequisitesSchema }),
  contact: defineCollection({ loader: one('contact.yaml'), schema: contactSchema }),
  faq: defineCollection({ loader: one('faq.yaml'), schema: faqSchema }),
  programme: defineCollection({ loader: one('programme.md'), schema: programmeSchema }),
};

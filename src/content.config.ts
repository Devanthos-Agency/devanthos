import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
    // Load Markdown and MDX files in the `src/content/blog/` directory (Spanish) and `en/` (English, id `en/<slug>`).
    loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
    // Type-check frontmatter using a schema
    schema: z.object({
        title: z.string(),
        summary: z.string(),
        label: z.string(),
        author: z.string(),
        published: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        heroImage: z.string().optional(),
        imageAvatar: z.string().optional(),
        /** English posts (en/*.mdx): slug of the Spanish original */
        translationOf: z.string().optional(),
    }),
});

export const collections = { blog };

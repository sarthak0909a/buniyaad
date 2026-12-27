/**
 * Sanity CMS Schema Definition — Blog Post (Bilingual EN/HI)
 * Drop this file into your Sanity Studio's `schemaTypes/` folder.
 * Matches the TypeScript BlogPost contract in `src/lib/sanity.ts`.
 */

export const postSchema = {
  name: 'post',
  title: 'Guide / Blog Post',
  type: 'document',
  fields: [
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'titleEn', maxLength: 96 },
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['Budgeting', 'Quality', 'Planning', 'Materials'],
      },
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: 'titleEn',
      title: 'Title (English)',
      type: 'string',
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: 'titleHi',
      title: 'Title (Hindi)',
      type: 'string',
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: 'excerptEn',
      title: 'Excerpt (English)',
      type: 'text',
      rows: 3,
    },
    {
      name: 'excerptHi',
      title: 'Excerpt (Hindi)',
      type: 'text',
      rows: 3,
    },
    {
      name: 'author',
      title: 'Author Name',
      type: 'string',
    },
    {
      name: 'readTimeMinutes',
      title: 'Read Time (minutes)',
      type: 'number',
    },
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
    },
    {
      name: 'accentTheme',
      title: 'Cover Illustration Theme',
      type: 'string',
      options: { list: ['blueprint', 'terracotta', 'sage', 'amber'] },
    },
  ],
};

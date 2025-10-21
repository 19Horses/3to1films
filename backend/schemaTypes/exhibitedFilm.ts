import {defineField, defineType} from 'sanity'

export const postType = defineType({
  name: 'exhibitedFilm',
  title: 'Exhibited Film',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'director',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'synposis',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'exhibitionDate',
      title: 'Exhibition Date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'credits',
      title: 'Credits',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      type: 'image',
    }),
    defineField({
      name: 'body',
      type: 'array',
      of: [{type: 'block'}],
    }),
  ],
})
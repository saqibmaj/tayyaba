import {defineField, defineType} from 'sanity'

const trustedVideoUrl = (value?: string) => {
  if (!value) return true
  try { const url = new URL(value); return ['https:'].includes(url.protocol) ? true : 'Use a secure HTTPS URL.' } catch { return 'Enter a valid URL.' }
}

export const video = defineType({
  name: 'video', title: 'Video', type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'title', maxLength: 96}}),
    defineField({name: 'description', type: 'text', rows: 4, validation: (Rule) => Rule.required().warning('A description helps visitors who cannot play the video.')}),
    defineField({name: 'poster', type: 'imageWithAlt'}),
    defineField({name: 'videoUrl', title: 'External watch URL', type: 'url', validation: (Rule) => Rule.custom(trustedVideoUrl)}),
    defineField({name: 'embedUrl', title: 'Trusted embed URL', type: 'url', description: 'Use the provider’s HTTPS embed URL, not the normal watch page.', validation: (Rule) => Rule.custom(trustedVideoUrl)}),
    defineField({name: 'duration', type: 'string'}),
    defineField({name: 'year', type: 'number', validation: (Rule) => Rule.integer().min(1900).max(new Date().getFullYear() + 1)}),
    defineField({name: 'displayOrder', type: 'number', initialValue: 100}),
    defineField({name: 'published', type: 'boolean', initialValue: true}),
  ],
  validation: (Rule) => Rule.custom((value) => value?.videoUrl || value?.embedUrl ? true : 'Add either an external watch URL or an embed URL.'),
  preview: {select: {title: 'title', year: 'year', media: 'poster'}, prepare: ({title, year, media}) => ({title, subtitle: year ? String(year) : undefined, media})},
  orderings: [{title: 'Display order', name: 'displayOrderAsc', by: [{field: 'displayOrder', direction: 'asc'}, {field: 'title', direction: 'asc'}]}],
})

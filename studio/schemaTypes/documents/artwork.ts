import {defineField, defineType} from 'sanity'

export const artwork = defineType({
  name: 'artwork', title: 'Artwork', type: 'document', groups: [{name: 'core', title: 'Artwork', default: true}, {name: 'details', title: 'Details'}, {name: 'organize', title: 'Organize'}],
  fields: [
    defineField({name: 'title', type: 'string', group: 'core', validation: (Rule) => Rule.required()}),
    defineField({name: 'slug', type: 'slug', group: 'core', options: {source: 'title', maxLength: 96}, validation: (Rule) => Rule.required()}),
    defineField({name: 'primaryImage', type: 'imageWithAlt', group: 'core', validation: (Rule) => Rule.required()}),
    defineField({name: 'additionalImages', type: 'array', of: [{type: 'imageWithAlt'}], group: 'core'}),
    defineField({name: 'medium', type: 'string', group: 'details', validation: (Rule) => Rule.required()}),
    defineField({name: 'dimensions', type: 'dimensions', group: 'details', validation: (Rule) => Rule.required()}),
    defineField({name: 'year', type: 'number', group: 'details', validation: (Rule) => Rule.integer().min(1900).max(new Date().getFullYear() + 1)}),
    defineField({name: 'description', type: 'text', rows: 4, group: 'details'}),
    defineField({name: 'collections', type: 'array', of: [{type: 'reference', to: [{type: 'collection'}]}], group: 'organize', description: 'For discovery only. The ordered artwork list on each collection controls display order.'}),
    defineField({name: 'status', type: 'string', group: 'organize', options: {list: ['Available', 'Sold', 'Private collection', 'Not for sale']}}),
    defineField({name: 'displayOrder', type: 'number', group: 'organize', initialValue: 100}),
    defineField({name: 'featured', type: 'boolean', group: 'organize', initialValue: false}),
  ],
  preview: {select: {title: 'title', medium: 'medium', year: 'year', media: 'primaryImage'}, prepare: ({title, medium, year, media}) => ({title, subtitle: [medium, year].filter(Boolean).join(' · '), media})},
  orderings: [
    {title: 'Manual display order', name: 'displayOrderAsc', by: [{field: 'displayOrder', direction: 'asc'}, {field: 'title', direction: 'asc'}]},
    {title: 'Newest year', name: 'yearDesc', by: [{field: 'year', direction: 'desc'}]},
    {title: 'Title', name: 'titleAsc', by: [{field: 'title', direction: 'asc'}]},
  ],
})

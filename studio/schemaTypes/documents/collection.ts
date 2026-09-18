import {defineField, defineType} from 'sanity'

export const collection = defineType({
  name: 'collection', title: 'Collection', type: 'document', groups: [{name: 'content', title: 'Content', default: true}, {name: 'artworks', title: 'Artworks'}, {name: 'settings', title: 'Settings'}, {name: 'seo', title: 'SEO'}],
  fields: [
    defineField({name: 'title', type: 'string', group: 'content', validation: (Rule) => Rule.required()}),
    defineField({name: 'slug', type: 'slug', group: 'content', options: {source: 'title', maxLength: 96}, validation: (Rule) => Rule.required()}),
    defineField({name: 'shortDescription', type: 'text', rows: 3, group: 'content'}),
    defineField({name: 'longerDescription', type: 'array', of: [{type: 'block'}], group: 'content'}),
    defineField({name: 'coverArtwork', type: 'reference', to: [{type: 'artwork'}], group: 'artworks'}),
    defineField({name: 'artworks', type: 'array', of: [{type: 'reference', to: [{type: 'artwork'}]}], group: 'artworks', description: 'This ordered list is authoritative for the website.', validation: (Rule) => Rule.unique()}),
    defineField({name: 'collectionType', type: 'string', group: 'settings', options: {list: [{title: 'Paintings', value: 'paintings'}, {title: 'Sketches and Digital Art', value: 'sketchesDigital'}, {title: 'Other', value: 'other'}]}}),
    defineField({name: 'displayOrder', type: 'number', group: 'settings', initialValue: 100}),
    defineField({name: 'homepageEnabled', type: 'boolean', group: 'settings', initialValue: false}),
    defineField({name: 'seo', type: 'seo', group: 'seo'}),
  ],
  preview: {select: {title: 'title', subtitle: 'shortDescription', media: 'coverArtwork.primaryImage'}},
  orderings: [{title: 'Display order', name: 'displayOrderAsc', by: [{field: 'displayOrder', direction: 'asc'}, {field: 'title', direction: 'asc'}]}],
})

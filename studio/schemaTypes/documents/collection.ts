import {defineField, defineType} from 'sanity'

export const collection = defineType({
  name: 'collection', title: 'Collection', type: 'document', groups: [{name: 'content', title: 'Content', default: true}, {name: 'artworks', title: 'Artwork & videos'}, {name: 'settings', title: 'Settings'}, {name: 'seo', title: 'SEO'}],
  fields: [
    defineField({name: 'title', type: 'string', group: 'content', readOnly: ({document}) => document?._id.replace(/^drafts\./, '') === 'selectedWorks', validation: (Rule) => Rule.required()}),
    defineField({name: 'slug', type: 'slug', group: 'content', readOnly: ({document}) => document?._id.replace(/^drafts\./, '') === 'selectedWorks', options: {source: 'title', maxLength: 96}, validation: (Rule) => Rule.required()}),
    defineField({name: 'shortDescription', type: 'text', rows: 3, group: 'content'}),
    defineField({name: 'longerDescription', type: 'array', of: [{type: 'block'}], group: 'content'}),
    defineField({name: 'coverArtwork', type: 'reference', to: [{type: 'artwork'}], group: 'artworks'}),
    defineField({name: 'artworks', type: 'array', of: [{type: 'reference', to: [{type: 'artwork'}]}], group: 'artworks', description: 'Add paintings, sketches and digital artwork in display order.', validation: (Rule) => Rule.unique()}),
    defineField({name: 'videos', type: 'array', of: [{type: 'reference', to: [{type: 'video'}]}], group: 'artworks', description: 'Add videos in display order. Only published videos appear on the website.', validation: (Rule) => Rule.unique()}),
    defineField({name: 'displayOrder', type: 'number', group: 'settings', initialValue: 100}),
    defineField({name: 'seo', type: 'seo', group: 'seo'}),
  ],
  preview: {select: {title: 'title', subtitle: 'shortDescription', media: 'coverArtwork.primaryImage'}},
  orderings: [{title: 'Display order', name: 'displayOrderAsc', by: [{field: 'displayOrder', direction: 'asc'}, {field: 'title', direction: 'asc'}]}],
})

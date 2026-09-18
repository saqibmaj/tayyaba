import {defineField, defineType} from 'sanity'

export const seo = defineType({
  name: 'seo', title: 'Search and sharing', type: 'object', options: {collapsible: true},
  fields: [
    defineField({name: 'metaTitle', title: 'Page title', type: 'string', validation: (Rule) => Rule.max(65).warning('Search results may truncate titles longer than 65 characters.')}),
    defineField({name: 'metaDescription', title: 'Description', type: 'text', rows: 3, validation: (Rule) => Rule.max(170).warning('Search results may truncate long descriptions.')}),
    defineField({name: 'socialImage', title: 'Sharing image', type: 'imageWithAlt'}),
    defineField({name: 'noIndex', title: 'Hide from search engines', type: 'boolean', initialValue: false}),
  ],
})

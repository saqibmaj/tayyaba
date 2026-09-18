import {defineField, defineType} from 'sanity'

export const artistProfile = defineType({
  name: 'artistProfile', title: 'About page', type: 'document', groups: [{name: 'about', title: 'About', default: true}, {name: 'contact', title: 'Contact'}, {name: 'seo', title: 'SEO'}],
  fields: [
    defineField({name: 'pageHeading', type: 'string', group: 'about', validation: (Rule) => Rule.required()}),
    defineField({name: 'portrait', type: 'imageWithAlt', group: 'about', validation: (Rule) => Rule.required()}),
    defineField({name: 'biography', type: 'array', of: [{type: 'block'}], group: 'about', validation: (Rule) => Rule.required()}),
    defineField({name: 'artistStatement', type: 'text', rows: 5, group: 'about'}),
    defineField({name: 'contactHeading', type: 'string', group: 'contact'}),
    defineField({name: 'contactIntro', type: 'text', rows: 3, group: 'contact'}),
    defineField({name: 'seo', type: 'seo', group: 'seo'}),
  ],
  preview: {select: {title: 'pageHeading', media: 'portrait'}, prepare: ({title, media}) => ({title: title || 'About page', media})},
})

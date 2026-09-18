import {defineField, defineType} from 'sanity'

export const socialLink = defineType({
  name: 'socialLink', title: 'Social link', type: 'object',
  fields: [
    defineField({name: 'platform', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'label', type: 'string'}),
    defineField({name: 'url', type: 'url', validation: (Rule) => Rule.required().uri({scheme: ['http', 'https']})}),
  ],
  preview: {select: {title: 'label', subtitle: 'url'}, prepare: ({title, subtitle}) => ({title: title || 'Social link', subtitle})},
})

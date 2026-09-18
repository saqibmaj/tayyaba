import {defineField, defineType} from 'sanity'

export const imageWithAlt = defineType({
  name: 'imageWithAlt', title: 'Image', type: 'image', options: {hotspot: true},
  fields: [defineField({name: 'alt', title: 'Alternative text', type: 'string', description: 'Describe what is visibly present. Do not simply repeat the artwork title.', validation: (Rule) => Rule.required().min(5)})],
})

import {defineField, defineType} from 'sanity'

export const dimensions = defineType({
  name: 'dimensions', title: 'Dimensions', type: 'object',
  fields: [
    defineField({name: 'width', type: 'number', validation: (Rule) => Rule.positive()}),
    defineField({name: 'height', type: 'number', validation: (Rule) => Rule.positive()}),
    defineField({name: 'depth', type: 'number', validation: (Rule) => Rule.positive()}),
    defineField({name: 'unit', type: 'string', options: {list: [{title: 'Centimetres', value: 'cm'}, {title: 'Inches', value: 'in'}], layout: 'radio'}}),
    defineField({name: 'displayOverride', title: 'Unusual display format', type: 'string', description: 'Use only when the numeric fields cannot accurately describe the work.'}),
  ],
  validation: (Rule) => Rule.custom((value) => !value || value.displayOverride || (value.width && value.height && value.unit) ? true : 'Add width, height, and unit, or use the display override.'),
})

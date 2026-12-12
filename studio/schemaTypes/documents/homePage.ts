import {defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  groups: [{name: 'intro', title: 'Introduction', default: true}, {name: 'seo', title: 'SEO'}],
  fields: [
    defineField({name: 'heroHeading', title: 'Name', type: 'string', group: 'intro', validation: (Rule) => Rule.required()}),
    defineField({name: 'heroRole', title: 'Role', type: 'string', group: 'intro', validation: (Rule) => Rule.required()}),
    defineField({name: 'heroBody', title: 'Introduction', type: 'text', rows: 3, group: 'intro', description: 'Introduces the Selected Works preview on the home page.', validation: (Rule) => Rule.required()}),
    defineField({name: 'exploreLinkLabel', title: 'Selected Works link label', type: 'string', group: 'intro', initialValue: 'View Selected Works', description: 'Links from the home page to the full Selected Works collection.'}),
    defineField({name: 'seo', type: 'seo', group: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})

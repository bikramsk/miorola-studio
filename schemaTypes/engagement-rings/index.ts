import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'engagementRingsPage',
  title: 'Engagement Rings Page',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero Section',
      type: 'heroSlide',
      description: 'hero section here',
    }),



    defineField({
      name: 'chooseYourEngagementRings',
      title: 'Choose Your Engagement Rings',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Items',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
                defineField({ name: 'title', title: 'Title', type: 'string' }),
                defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
                defineField({ name: 'slug', title: 'Slug', type: 'string' }),
              ]
            }
          ],
          validation: Rule => Rule.max(4)
        }),
        defineField({
          name: 'button',
          title: 'Button',
          type: 'object',
          fields: [
            defineField({ name: 'text', title: 'Text', type: 'string' }),
            defineField({ name: 'slug', title: 'Slug', type: 'string' }),
          ]
        })
      ]
    }),
    defineField({
      name: 'bespokeSection',
      title: 'Bespoke Section',
      type: 'object',
      fields: [
        defineField({ name: 'image', title: 'Desktop Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'mobileImage', title: 'Mobile Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'topHeading', title: 'Top Heading', type: 'string' }),
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
        defineField({
          name: 'button',
          title: 'Button',
          type: 'object',
          fields: [
            defineField({ name: 'text', title: 'Text', type: 'string' }),
            defineField({ name: 'slug', title: 'Slug', type: 'string' }),
          ]
        })
      ]
    }),
    defineField({
      name: 'shopByMetal',
      title: 'Shop By Metal',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Items',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'image', title: 'Icon', type: 'image' }),
                defineField({ name: 'name', title: 'Name', type: 'string' }),
                defineField({ name: 'slug', title: 'Slug', type: 'string' }),
              ]
            }
          ]
        })
      ]
    }),
    defineField({
      name: 'shopByPrice',
      title: 'Shop By Price',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Items',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'label', title: 'Label', type: 'string' }),
                defineField({ name: 'slug', title: 'Slug', type: 'string' }),
              ]
            }
          ]
        })
      ]
    }),
    defineField({
      name: 'designExplained',
      title: 'Design Explained',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Items',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'title', title: 'Title', type: 'string' }),
                defineField({ name: 'description', title: 'Description', type: 'text' }),
              ]
            }
          ]
        })
      ]
    }),
    defineField({
      name: 'bottomDescription',
      title: 'Bottom Description',
      type: 'array',
      of: [{ type: 'text' }],
      description: 'description here'
    }),
    defineField({
      name: 'faq',
      title: 'FAQ Section',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Heading', type: 'string' }),
        defineField({
          name: 'items',
          title: 'FAQ Items',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'question', title: 'Question', type: 'string' }),
                defineField({ name: 'answer', title: 'Answer', type: 'text' }),
              ]
            }
          ]
        })
      ]
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Engagement Rings Category Page',
      }
    },
  },
})

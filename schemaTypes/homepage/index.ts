import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero Carousel',
      type: 'array',
      of: [{ type: 'heroSlide' }],
    }),
    defineField({
      name: 'categoryGrid',
      title: 'Category Grid',
      type: 'array',
      of: [{ type: 'categoryGridItem' }],
      validation: (Rule) => Rule.max(7).warning('7 items for the grid layout'),
    }),
    defineField({
      name: 'consultation',
      title: 'Online Consultation',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
        defineField({ name: 'subDescription', title: 'Sub Description', type: 'text', rows: 2 }),
        defineField({ name: 'contactText', title: 'Contact Text', type: 'string' }),
        defineField({
          name: 'buttons',
          title: 'Buttons',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'text', title: 'Text', type: 'string' }),
                defineField({ name: 'slug', title: 'Slug', type: 'string' }),
                defineField({
                  name: 'variant',
                  title: 'Variant',
                  type: 'string',
                  options: {
                    list: [
                      { title: 'Solid', value: 'solid' },
                      { title: 'Outline', value: 'outline' },
                    ],
                  },
                  initialValue: 'outline',
                }),
              ],
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'labGrownSection',
      title: 'Lab Grown Section',
      type: 'object',
      fields: [
        defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
        defineField({
          name: 'button',
          title: 'Button',
          type: 'object',
          fields: [
            defineField({ name: 'text', title: 'Text', type: 'string' }),
            defineField({ name: 'slug', title: 'Slug', type: 'string' }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'videoSection',
      title: 'Video Section',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
        defineField({
          name: 'button',
          title: 'Button',
          type: 'object',
          fields: [
            defineField({ name: 'text', title: 'Text', type: 'string' }),
            defineField({ name: 'slug', title: 'Slug', type: 'string' }),
            defineField({
              name: 'variant',
              title: 'Variant',
              type: 'string',
              options: {
                list: [
                  { title: 'Solid', value: 'solid' },
                  { title: 'Outline', value: 'outline' },
                ],
              },
              initialValue: 'outline',
            }),
          ],
        }),
        defineField({
          name: 'videoFile',
          title: 'Video File',
          type: 'file',
          options: {
            accept: 'video/*'
          },
          description: 'Upload the video here',
        }),
      ],
    }),
    defineField({
      name: 'newsletterSection',
      title: 'Newsletter Section',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Title', type: 'string', initialValue: 'SIGN UP FOR OUR EMAIL' }),
        defineField({ name: 'disclaimer', title: 'Disclaimer Text', type: 'text', rows: 3 }),
        defineField({ name: 'followText', title: 'Follow Text', type: 'string', initialValue: 'Follow Us For Your Daily Dose Of Fashion' }),
        defineField({
          name: 'socialLinks',
          title: 'Social Links',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'platform', title: 'Platform', type: 'string' }),
                defineField({ name: 'url', title: 'URL', type: 'url' }),
                defineField({ name: 'icon', title: 'Icon (Lucide name)', type: 'string' }),
              ],
            },
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Homepage Configuration',
      }
    },
  },
})

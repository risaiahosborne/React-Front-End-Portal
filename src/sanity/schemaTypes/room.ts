import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "room",
  title: "Room",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Room Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Room Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative Text",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "hotspots",
      title: "Hotspots",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "x",
              title: "Horizontal Position (%)",
              type: "number",
              validation: (Rule) => Rule.required().min(0).max(100),
            }),
            defineField({
              name: "y",
              title: "Vertical Position (%)",
              type: "number",
              validation: (Rule) => Rule.required().min(0).max(100),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
            }),
            defineField({
              name: "product",
              title: "Product",
              type: "reference",
              to: [{ type: "product" }],
            }),
            defineField({
              name: "category",
              title: "Linked Category",
              type: "reference",
              to: [{ type: "category" }],
              description: "Used when no product is linked.",
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.min(1),
    }),
  ],
});

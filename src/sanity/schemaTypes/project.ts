import { defineField, defineType } from "sanity";

export default defineType({
    name: "project",
    title: "Project",
    type: "document",
    fields: [
        defineField({
            name: "title",
            title: "Project Title",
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
            name: "category",
            title: "Category",
            type: "string",
            options: {
                list: [
                    { title: "Kitchen", value: "kitchen" },
                    { title: "Bathroom", value: "bathroom" },
                    { title: "Living space", value: "living" },
                    { title: "Other project", value: "other" },
                ],
                layout: "radio",
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "image",
            title: "Project Image",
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
            name: "summary",
            title: "Short Description",
            type: "text",
            rows: 3,
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "designStory",
            title: "Design Story & Choices",
            type: "text",
            rows: 6,
            description:
                "Describe the design decisions and how they shape the space.",
        }),
        defineField({
            name: "materials",
            title: "Materials Used",
            type: "array",
            of: [{ type: "reference", to: [{ type: "material" }] }],
        }),
        defineField({
            name: "finishes",
            title: "Finishes Used",
            type: "array",
            of: [{ type: "reference", to: [{ type: "finish" }] }],
        }),
    ],
    preview: {
        select: {
            title: "title",
            subtitle: "category",
            media: "image",
        },
    },
});

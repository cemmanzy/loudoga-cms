import {defineField, defineType} from "sanity";

export default defineType({
  name: "contact",
  title: "Contact Page",
  type: "document",

  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
    }),

    defineField({
      name: "position",
      title: "Position",
      type: "string",
    }),

    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "email",
      title: "Email",
      type: "string",
    }),

    defineField({
      name: "phone",
      title: "Phone",
      type: "string",
    }),

    defineField({
      name: "twitter",
      title: "X (Twitter)",
      type: "string",
    }),

    defineField({
      name: "facebook",
      title: "Facebook",
      type: "string",
    }),

    defineField({
      name: "instagram",
      title: "Instagram",
      type: "string",
    }),

    defineField({
      name: "youtube",
      title: "YouTube",
      type: "string",
    }),

    defineField({
      name: "address",
      title: "Office Address",
      type: "text",
    }),

    defineField({
      name: "intro",
      title: "Introduction",
      type: "array",
      of: [{type: "block"}],
    }),

    defineField({
      name: "closingMessage",
      title: "Closing Message",
      type: "text",
    }),
  ],
});
import { defineField, defineType } from "sanity";

export const homepageType = defineType({
  name: "homepage",
  title: "Homepage Settings",
  type: "document",

  groups: [
    { name: "hero", title: "Hero Section" },
    { name: "breaking", title: "Breaking News" },
    { name: "newsletter", title: "Newsletter" },
  ],

  fields: [
    defineField({
      name: "heroTitle",
      title: "Hero Title",
      type: "string",
      group: "hero",
    }),

    defineField({
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "text",
      rows: 3,
      group: "hero",
    }),

    defineField({
      name: "heroImage",
      title: "Hero Image",
      type: "image",
      options: {
        hotspot: true,
      },
      group: "hero",
    }),

    defineField({
      name: "breakingNewsTitle",
      title: "Breaking News Banner",
      type: "string",
      group: "breaking",
    }),

    defineField({
      name: "newsletterTitle",
      title: "Newsletter Title",
      type: "string",
      group: "newsletter",
    }),

    defineField({
      name: "newsletterDescription",
      title: "Newsletter Description",
      type: "text",
      rows: 3,
      group: "newsletter",
    }),
  ],

  preview: {
    prepare() {
      return {
        title: "Homepage Settings",
      };
    },
  },
});
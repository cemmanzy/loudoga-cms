import {defineField, defineType} from "sanity";

export const settingsType = defineType({
  name: "settings",
  title: "Website Settings",
  type: "document",

  groups: [
  {name: "general", title: "General"},
  {name: "branding", title: "Branding"},
  {name: "homepage", title: "Homepage"},
  {name: "contact", title: "Contact"},
  {name: "social", title: "Social Media"},
  {name: "editorial", title: "Editorial"},
  {name: "seo", title: "SEO"},
  {name: "newsletter", title: "Newsletter"},
  {name: "integrations", title: "Integrations"},
],

  fields: [
    // ======================
    // GENERAL
    // ======================
    defineField({
      name: "siteName",
      title: "Website Name",
      type: "string",
      group: "general",
    }),

    defineField({
      name: "siteDescription",
      title: "Website Description",
      type: "text",
      rows: 3,
      group: "general",
    }),

    defineField({
      name: "logo",
      title: "Website Logo",
      type: "image",
      options: {hotspot: true},
      group: "general",
    }),

    defineField({
      name: "favicon",
      title: "Favicon",
      type: "image",
      options: {hotspot: true},
      group: "general",
    }),

    // ======================
    // CONTACT
    // ======================
    defineField({
      name: "contactPhoto",
      title: "Contact Photo",
      type: "image",
      options: {hotspot: true},
      group: "contact",
    }),

    defineField({
      name: "contactName",
      title: "Contact Name",
      type: "string",
      group: "contact",
    }),

    defineField({
      name: "position",
      title: "Position",
      type: "string",
      group: "contact",
    }),

    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "contact",
    }),

    defineField({
      name: "phone",
      title: "Phone",
      type: "string",
      group: "contact",
    }),

    defineField({
      name: "address",
      title: "Office Address",
      type: "text",
      group: "contact",
    }),

    // ======================
    // SOCIAL
    // ======================
    defineField({
      name: "facebook",
      title: "Facebook",
      type: "url",
      group: "social",
    }),

    defineField({
      name: "twitter",
      title: "X (Twitter)",
      type: "url",
      group: "social",
    }),

    defineField({
      name: "instagram",
      title: "Instagram",
      type: "url",
      group: "social",
    }),

    defineField({
      name: "youtube",
      title: "YouTube",
      type: "url",
      group: "social",
    }),

    defineField({
      name: "linkedin",
      title: "LinkedIn",
      type: "url",
      group: "social",
    }),

    // ======================
    // SEO
    // ======================
    defineField({
      name: "defaultMetaTitle",
      title: "Default Meta Title",
      type: "string",
      group: "seo",
    }),

    defineField({
      name: "defaultMetaDescription",
      title: "Default Meta Description",
      type: "text",
      rows: 3,
      group: "seo",
    }),

    defineField({
      name: "keywords",
      title: "SEO Keywords",
      type: "array",
      of: [{type: "string"}],
      group: "seo",
    }),

    // ======================
    // NEWSLETTER
    // ======================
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

    // ======================
    // INTEGRATIONS
    // ======================
    defineField({
      name: "googleAnalyticsId",
      title: "Google Analytics ID",
      type: "string",
      group: "integrations",
    }),

    defineField({
      name: "googleAdsenseId",
      title: "Google AdSense Publisher ID",
      type: "string",
      group: "integrations",
    }),

    defineField({
      name: "clarityId",
      title: "Microsoft Clarity ID",
      type: "string",
      group: "integrations",
    }),
  ],

  preview: {
    prepare() {
      return {
        title: "Website Settings",
      };
    },
  },
});
export const cta = {
  name: "cta",
  label: "Call To Action",
  fields: [
    {
      name: "title",
      label: "Title",
      type: "string",
      description: "Main headline encouraging the user to take action.",
    },
    {
      name: "subtitle",
      label: "Subtitle",
      type: "string",
      ui: { component: "textarea" },
      description: "Supporting message below the CTA headline.",
    },
    {
      name: "primary_button",
      label: "Primary Button",
      type: "object",
      description: "Main call-to-action button.",
      fields: [
        {
          name: "label",
          label: "Button Text",
          type: "string",
          description: "Text shown on the primary CTA button.",
        },
        {
          name: "link",
          label: "Button Link",
          type: "string",
          description: "URL or anchor the primary button links to.",
        },
      ],
    },
    {
      name: "secondary_button",
      label: "Secondary Button",
      type: "object",
      description: "Optional secondary CTA button.",
      fields: [
        {
          name: "label",
          label: "Button Text",
          type: "string",
          description: "Text shown on the secondary button.",
        },
        {
          name: "link",
          label: "Button Link",
          type: "string",
          description: "URL or anchor the secondary button links to.",
        },
      ],
    },
  ],
};

export const partnership = {
  name: "partnership",
  label: "Partnership Section",
  fields: [
    {
      name: "title",
      label: "Title",
      type: "string",
      description: "Headline describing partnership or reliability.",
    },
    {
      name: "text",
      label: "Text",
      type: "string",
      ui: { component: "textarea" },
      description: "Supporting content explaining the partnership value.",
    },
    {
      name: "button",
      label: "Button",
      type: "object",
      description: "Call-to-action button for this section.",
      fields: [
        {
          name: "label",
          label: "Button Text",
          type: "string",
          description: "Text shown on the partnership button.",
        },
        {
          name: "link",
          label: "Button Link",
          type: "string",
          description: "Destination URL or anchor for the button.",
        },
      ],
    },
    {
      name: "image",
      label: "Image",
      type: "image",
      description: "Image representing partnership or collaboration.",
    },
  ],
};

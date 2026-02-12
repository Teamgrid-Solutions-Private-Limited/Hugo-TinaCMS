export const trust = {
  name: "trust",
  label: "Trust Section",
  fields: [
    {
      name: "title",
      label: "Title",
      type: "string",
      description: "Headline for the trust/security section.",
    },
    {
      name: "text",
      label: "Text",
      type: "string",
      ui: { component: "textarea" },
      description: "Main descriptive text explaining trust and security.",
    },
    {
      name: "image",
      label: "Image",
      type: "image",
      description: "Visual image illustrating trust or security.",
    },
  ],
};

export const features = {
  name: "features",
  label: "Features Section",
  fields: [
    {
      name: "title",
      label: "Section Title",
      type: "string",
      description: "Heading displayed above the features grid.",
    },
    {
      name: "items",
      label: "Feature Items",
      type: "object",
      list: true,
      description: "Individual features displayed in this section.",
      fields: [
        {
          name: "title",
          label: "Feature Title",
          type: "string",
          description: "Short title of the feature.",
        },
        {
          name: "text",
          label: "Feature Description",
          type: "string",
          ui: { component: "textarea" },
          description: "Explanation of what this feature does or provides.",
        },
      ],
    },
  ],
};

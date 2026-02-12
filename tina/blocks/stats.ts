export const stats = {
  name: "stats",
  label: "Stats Section",
  fields: [
    {
      name: "items",
      label: "Stats Items",
      type: "object",
      list: true,
      description: "Key metrics shown in the stats section.",
      fields: [
        {
          name: "value",
          label: "Value",
          type: "string",
          description: "Main numeric value (e.g. 50K+, 99.9%).",
        },
        {
          name: "label",
          label: "Label",
          type: "string",
          description: "Short description of what the value represents.",
        },
      ],
    },
  ],
};

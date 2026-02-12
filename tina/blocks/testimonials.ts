export const testimonials = {
  name: "testimonials",
  label: "Testimonials Section",
  fields: [
    {
      name: "title",
      label: "Section Title",
      type: "string",
      description: "Heading displayed above the testimonials.",
    },
    {
      name: "items",
      label: "Testimonials",
      type: "object",
      list: true,
      description: "Customer testimonials displayed in this section.",
      fields: [
        {
          name: "name",
          label: "Name",
          type: "string",
          description: "Name of the person giving the testimonial.",
        },
        {
          name: "role",
          label: "Role",
          type: "string",
          description: "Job title or company of the person.",
        },
        {
          name: "text",
          label: "Testimonial Text",
          type: "string",
          ui: { component: "textarea" },
          description: "The testimonial content written by the customer.",
        },
        {
          name: "image",
          label: "Avatar Image",
          type: "image",
          description: "Profile image of the testimonial author.",
        },
      ],
    },
  ],
};

import { TinaField } from "tinacms";

export const button: TinaField = {
  label: "Button",
  name: "button",
  type: "object",
  list: true,
  description: "A list of buttons, each with a label and a link.",
  ui: {
    itemProps: (item) => {
      return { label: item?.label || "Unnamed" };
    },
  },
  fields: [
    {
      label: "Label",
      name: "label",
      type: "string",
      description: "The text displayed on the button.",
    },
    {
      label: "Link",
      name: "link",
      type: "string",
      description: "The URL the button points to when clicked.",
    },
  ],
};

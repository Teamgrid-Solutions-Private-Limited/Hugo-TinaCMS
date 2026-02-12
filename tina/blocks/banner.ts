import { TinaTemplate } from "tinacms";
import { button } from "../components/button";

export const banner: TinaTemplate = {
  label: "Banner",
  name: "banner",
  fields: [
    {
      label: "Title",
      name: "title",
      type: "string",
      description:
        "A short, clear heading for this section. Appears as the main text users will see.",
    },
    {
      label: "Sub-Title",
      name: "subtitle",
      type: "string",
      description:
        "A brief supporting line that appears below the title, giving extra context or detail.",
    },
    {
      name: "button",
      label: "Button",
      type: "object",
      fields: [
        { name: "label", type: "string" },
        { name: "link", type: "string" },
      ],
    },
  ],
};

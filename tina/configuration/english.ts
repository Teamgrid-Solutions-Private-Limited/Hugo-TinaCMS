import { TinaField } from "tinacms";

export const english: TinaField = {
  label: "English",
  name: "en",
  type: "object",
  fields: [
    {
      label: "Language Name",
      name: "languageName",
      type: "string",
    },
    {
      label: "Weight",
      name: "weight",
      type: "number",
      description: "Controls the language order. Lower numbers appear first.",
    },
    {
      label: "Website Title",
      name: "title",
      type: "string",
      description:
        "The main website title shown in the browser tab and search engines.",
    },

    /* ===================== PARAMS ===================== */
    {
      label: "Parameters",
      name: "params",
      type: "object",
      fields: [
        {
          label: "Brand Title",
          name: "title",
          type: "string",
          description: "The brand name displayed in the header and footer.",
        },
        {
          label: "Plausible Domain",
          name: "plausible_domain",
          type: "string",
          description: "Domain used for Plausible Analytics tracking.",
        },
        {
          label: "SEO Description",
          name: "description",
          type: "string",
          description:
            "Short SEO-optimized meta description used in search engine results and social previews.",
        },
        {
          label: "SEO Keywords",
          name: "keywords",
          type: "string",
          description:
            "Comma-separated keywords to improve search engine indexing.",
        },
        {
          label: "Logo",
          name: "logo",
          type: "image",
          description:
            "Upload the website logo used in the header, footer, and metadata.",
        },
        {
          label: "Footer Description",
          name: "footer_description",
          type: "string",
          description:
            "Short descriptive text displayed in the footer under the brand name.",
        },
        {
          label: "Copyright Text",
          name: "copyright",
          type: "string",
          description:
            "Copyright text. Use %YEAR% as a placeholder for the current year.",
        },
        {
          label: "Copyright Suffix",
          name: "copyright_suffix",
          type: "string",
          description:
            "Additional copyright information (e.g., location or legal note).",
        },
        {
          label: "Powered By",
          name: "powered_by",
          type: "string",
          description:
            "Short branding or tagline text displayed in the footer.",
        },

        /* ========== PARAMS → MENUS → FOOTER ========== */
        {
          label: "Footer Menus",
          name: "menus",
          type: "object",
          fields: [
            {
              label: "Footer Sections",
              name: "footer",
              type: "object",
              list: true,
              ui: {
                itemProps: (item) => ({
                  label: item?.title || "Footer Section",
                }),
              },
              fields: [
                {
                  label: "Section Title",
                  name: "title",
                  type: "string",
                  description:
                    "Title of the footer section (e.g., Product, Company, Legal).",
                },
                {
                  label: "Links",
                  name: "links",
                  type: "object",
                  list: true,
                  ui: {
                    itemProps: (item) => ({
                      label: item?.label || "Link",
                    }),
                  },
                  fields: [
                    {
                      label: "Link Label",
                      name: "label",
                      type: "string",
                      description: "The visible text of the footer link.",
                    },
                    {
                      label: "Link URL",
                      name: "url",
                      type: "string",
                      description: "The destination URL of the footer link.",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    /* ===================== MAIN MENU ===================== */
    {
      label: "Navbar Menu",
      name: "menus",
      type: "object",
      fields: [
        {
          label: "Main Navigation",
          name: "main",
          type: "object",
          list: true,
          ui: {
            itemProps: (item) => ({
              label: item?.name || "Menu Item",
            }),
          },
          fields: [
            {
              label: "Menu Label",
              name: "name",
              type: "string",
              description: "The text displayed in the navigation bar.",
            },
            {
              label: "Menu URL",
              name: "url",
              type: "string",
              description: "The link destination (URL or anchor link).",
            },
            {
              label: "Order",
              name: "weight",
              type: "number",
              description:
                "Controls the menu item order. Lower numbers appear first.",
            },
          ],
        },
      ],
    },
  ],
};

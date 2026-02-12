import { TinaField } from "tinacms";

export const german: TinaField = {
  label: "German",
  name: "de",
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
      description:
        "Bestimmt die Reihenfolge der Sprache. Kleinere Zahlen erscheinen zuerst.",
    },
    {
      label: "Website Title",
      name: "title",
      type: "string",
      description:
        "Der Seitentitel, der z. B. im Browser-Tab oder in Suchmaschinen angezeigt wird.",
    },

    /* ===================== PARAMS ===================== */
    {
      label: "Parameter",
      name: "params",
      type: "object",
      fields: [
        {
          label: "Brand Title",
          name: "title",
          type: "string",
          description:
            "Der Markenname oder Titel, der im Header und Footer angezeigt wird.",
        },
        {
          label: "Plausible Domain",
          name: "plausible_domain",
          type: "string",
          description:
            "Die Domain, die für das Plausible-Analytics-Tracking verwendet wird.",
        },
        {
          label: "SEO Description",
          name: "description",
          type: "string",
          description:
            "Eine kurze, SEO-optimierte Beschreibung der Website für Meta-Tags und Link-Vorschauen.",
        },
        {
          label: "SEO Keywords",
          name: "keywords",
          type: "string",
          description:
            "Kommagetrennte Keywords, die Suchmaschinen helfen, den Inhalt der Website besser zu verstehen.",
        },
        {
          label: "Logo",
          name: "logo",
          type: "image",
          description:
            "Das Logo, das im Header, Footer und in den Metadaten angezeigt wird.",
        },
        {
          label: "Footer Beschreibung",
          name: "footer_description",
          type: "string",
          description:
            "Kurzer Beschreibungstext, der im Footer unter dem Markennamen angezeigt wird.",
        },
        {
          label: "Copyright Text",
          name: "copyright",
          type: "string",
          description:
            "Copyright-Text. Verwenden Sie %YEAR% als Platzhalter für das aktuelle Jahr.",
        },
        {
          label: "Copyright Zusatz",
          name: "copyright_suffix",
          type: "string",
          description:
            "Zusätzlicher Copyright-Text, z. B. Land oder rechtlicher Hinweis.",
        },
        {
          label: "Powered By Text",
          name: "powered_by",
          type: "string",
          description:
            "Kurzer Branding- oder Slogan-Text, der im Footer angezeigt wird.",
        },

        /* ========== PARAMS → MENUS → FOOTER ========== */
        {
          label: "Footer Menüs",
          name: "menus",
          type: "object",
          fields: [
            {
              label: "Footer Bereiche",
              name: "footer",
              type: "object",
              list: true,
              ui: {
                itemProps: (item) => ({
                  label: item?.title || "Footer Bereich",
                }),
              },
              fields: [
                {
                  label: "Bereichstitel",
                  name: "title",
                  type: "string",
                  description:
                    "Überschrift des Footer-Bereichs (z. B. Produkt, Unternehmen, Rechtliches).",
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
                      label: "Link Text",
                      name: "label",
                      type: "string",
                      description: "Angezeigter Text des Footer-Links.",
                    },
                    {
                      label: "Link URL",
                      name: "url",
                      type: "string",
                      description: "Ziel-URL des Footer-Links.",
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
      label: "Navbar Menü",
      name: "menus",
      type: "object",
      fields: [
        {
          label: "Hauptnavigation",
          name: "main",
          type: "object",
          list: true,
          ui: {
            itemProps: (item) => ({
              label: item?.name || "Menüeintrag",
            }),
          },
          fields: [
            {
              label: "Menü Text",
              name: "name",
              type: "string",
              description: "Der Text, der im Navigationsmenü angezeigt wird.",
            },
            {
              label: "Menü URL",
              name: "url",
              type: "string",
              description: "Ziel-URL oder Seitenanker des Menüeintrags.",
            },
            {
              label: "Reihenfolge",
              name: "weight",
              type: "number",
              description:
                "Bestimmt die Reihenfolge im Menü. Kleinere Zahlen erscheinen zuerst.",
            },
          ],
        },
      ],
    },
  ],
};

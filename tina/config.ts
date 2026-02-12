import { defineConfig } from "tinacms";
import { banner } from "./blocks/banner";
import { german } from "./configuration/german";
import { english } from "./configuration/english";
import { stats } from "./blocks/stats";
import { features } from "./blocks/features";
import { trust } from "./blocks/trust";
import { partnership } from "./blocks/partnership";
import { testimonials } from "./blocks/testimonials";
import { cta } from "./blocks/cta";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "static",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "static",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/r/content-modelling-collections/
  schema: {
    collections: [
      {
        label: "Fintract Website Config",
        name: "languages",
        path: "config/_default/",
        format: "yaml",
        match: { include: "languages" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [german, english],
      },
      {
        name: "page",
        label: "Fintract Website Pages",
        path: "content/",
        fields: [
          {
            label: "Title",
            name: "title",
            type: "string",
            description:
              "The title used for SEO and browser tabs. Keep it concise and descriptive to help search engines and users understand the page.",
          },
          {
            label: "Descriiption",
            name: "description",
            type: "string",
            description:
              "A brief summary of the page used for SEO. This text may appear in search engine results and should clearly describe the page content in a concise way.",
          },
          {
            type: "rich-text",
            label: "Content",
            name: "content",
            isBody: true,
          },
          {
            name: "blocks",
            label: "Page Sections",
            type: "object",
            list: true,
            templates: [
              banner,
              stats,
              features,
              trust,
              partnership,
              testimonials,
              cta,
            ],
          },
        ],
      },
    ],
  },
});

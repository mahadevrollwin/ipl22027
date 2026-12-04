import { defineArrayMember, defineField, defineType } from "sanity";
import { HtmlCodeInput } from "@/sanity/components/HtmlCodeInput";

export const blockContent = defineType({
  name: "blockContent",
  title: "Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "H2", value: "h2" },
        { title: "H3", value: "h3" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
        ],
        annotations: [
          {
            name: "link",
            type: "object",
            title: "Link",
            fields: [
              {
                name: "href",
                type: "url",
                title: "URL",
                validation: (Rule) =>
                  Rule.uri({ allowRelative: true, scheme: ["http", "https", "mailto"] }),
              },
              {
                name: "blank",
                type: "boolean",
                title: "Open in new tab",
                initialValue: true,
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),
    defineArrayMember({
      name: "videoEmbed",
      title: "External video",
      type: "object",
      fields: [
        {
          name: "url",
          type: "url",
          title: "URL",
          description: "Link out to official IPL / YouTube highlights. Do not host match film.",
          validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
        },
        { name: "caption", type: "string", title: "Caption" },
      ],
      preview: {
        select: { title: "caption", subtitle: "url" },
        prepare({ title, subtitle }) {
          return { title: title || "Video link", subtitle };
        },
      },
    }),
    defineArrayMember({
      name: "htmlEmbed",
      title: "Raw HTML / Code",
      type: "object",
      fields: [
        defineField({
          name: "html",
          title: "HTML / embed code",
          type: "text",
          description:
            "Paste raw HTML or embed code (iframes, widgets, custom markup). Rendered as-is on the page.",
          validation: (Rule) => Rule.required(),
          components: { input: HtmlCodeInput },
        }),
      ],
      preview: {
        select: { html: "html" },
        prepare({ html }) {
          const snippet = typeof html === "string" ? html.replace(/\s+/g, " ").trim() : "";
          return {
            title: "Raw HTML / Code",
            subtitle: snippet ? snippet.slice(0, 80) : "Empty — paste HTML or embed markup",
          };
        },
      },
    }),
  ],
});

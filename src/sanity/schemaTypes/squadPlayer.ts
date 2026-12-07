import { defineField, defineType } from "sanity";

/** Player entry used in the Team Squad array. */
export const squadPlayer = defineType({
  name: "squadPlayer",
  title: "Squad player",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Player name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "photo",
      title: "Player photo",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description: "Optional — groups players on the team page (Batters, Bowlers, etc.).",
      options: {
        list: [
          { title: "Batter", value: "Batter" },
          { title: "Wicket Keeper", value: "Wicket Keeper" },
          { title: "All-Rounder", value: "All-Rounder" },
          { title: "Bowler", value: "Bowler" },
        ],
        layout: "radio",
      },
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "photo" },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Untitled player",
        subtitle: subtitle || "No role set",
        media,
      };
    },
  },
});

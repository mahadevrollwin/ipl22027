import { defineArrayMember, defineField, defineType } from "sanity";

export const team = defineType({
  name: "team",
  title: "Team",
  type: "document",
  groups: [
    { name: "details", title: "Details", default: true },
    { name: "squad", title: "Squad" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "details",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "details",
      options: { source: "short", maxLength: 16 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "short",
      title: "Short code",
      type: "string",
      group: "details",
      validation: (Rule) => Rule.required().max(5),
    }),
    defineField({ name: "city", title: "City", type: "string", group: "details" }),
    defineField({ name: "color", title: "Primary colour", type: "string", group: "details" }),
    defineField({ name: "color2", title: "Secondary colour", type: "string", group: "details" }),
    defineField({ name: "ground", title: "Home ground", type: "string", group: "details" }),
    defineField({
      name: "titles",
      title: "IPL titles",
      type: "number",
      group: "details",
      initialValue: 0,
    }),
    defineField({ name: "last", title: "Last season note", type: "string", group: "details" }),
    defineField({
      name: "record2026",
      title: "2026 record",
      type: "object",
      group: "details",
      fields: [
        defineField({ name: "p", title: "Played", type: "number" }),
        defineField({ name: "w", title: "Won", type: "number" }),
        defineField({ name: "l", title: "Lost", type: "number" }),
        defineField({ name: "nr", title: "No result", type: "number" }),
        defineField({ name: "nrr", title: "NRR", type: "string" }),
        defineField({ name: "pts", title: "Points", type: "number" }),
        defineField({ name: "pos", title: "Position", type: "number" }),
        defineField({ name: "form", title: "Form", type: "string", description: "e.g. L W W W L" }),
      ],
    }),
    defineField({
      name: "watch",
      title: "Names to watch",
      type: "array",
      group: "details",
      of: [{ type: "string" }],
    }),
    defineField({ name: "blurb", title: "Blurb", type: "text", rows: 4, group: "details" }),
    defineField({
      name: "squad",
      title: "Squad",
      type: "array",
      group: "squad",
      description:
        "Editable squad on the team details page. Add each player's photo and name. Role is optional for grouping.",
      of: [defineArrayMember({ type: "squadPlayer" })],
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "short" },
  },
});

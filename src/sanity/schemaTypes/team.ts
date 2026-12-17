import { defineArrayMember, defineField, defineType } from "sanity";

export const team = defineType({
  name: "team",
  title: "Team",
  type: "document",
  groups: [
    { name: "overview", title: "Overview", default: true },
    { name: "squad", title: "Squad" },
    { name: "staff", title: "Coaching Staff" },
    { name: "record", title: "Record" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "overview",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "overview",
      options: { source: "short", maxLength: 16 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "short",
      title: "Short code",
      type: "string",
      group: "overview",
      validation: (Rule) => Rule.required().max(5),
    }),
    defineField({
      name: "squad",
      title: "Squad",
      type: "array",
      // Show on Overview (default) AND the Squad tab so editors always see it.
      group: ["overview", "squad"],
      description:
        "Add players shown on the team details page. Each entry needs a player name; photo and role are optional.",
      of: [defineArrayMember({ type: "squadPlayer" })],
      options: {
        sortable: true,
      },
    }),
    defineField({
      name: "coachingStaff",
      title: "Coaching Staff",
      type: "array",
      group: ["overview", "staff"],
      description:
        "Mentors and coaches shown on the team details page, in this order. Each entry needs a name and role; photo is optional. While this list is empty, the site shows its built-in default staff.",
      of: [defineArrayMember({ type: "coachingStaffMember" })],
      options: {
        sortable: true,
      },
    }),
    defineField({ name: "city", title: "City", type: "string", group: "overview" }),
    defineField({ name: "color", title: "Primary colour", type: "string", group: "overview" }),
    defineField({ name: "color2", title: "Secondary colour", type: "string", group: "overview" }),
    defineField({ name: "ground", title: "Home ground", type: "string", group: "overview" }),
    defineField({
      name: "titles",
      title: "IPL titles",
      type: "number",
      group: "record",
      initialValue: 0,
    }),
    defineField({ name: "last", title: "Last season note", type: "string", group: "record" }),
    defineField({
      name: "record2026",
      title: "2026 record",
      type: "object",
      group: "record",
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
      group: "overview",
      of: [{ type: "string" }],
    }),
    defineField({ name: "blurb", title: "Blurb", type: "text", rows: 4, group: "overview" }),
  ],
  preview: {
    select: { title: "name", subtitle: "short", squad: "squad" },
    prepare({ title, subtitle, squad }) {
      const count = Array.isArray(squad) ? squad.length : 0;
      return {
        title: title || "Untitled team",
        subtitle: `${subtitle || "No code"}${count ? ` · ${count} players` : " · Squad empty"}`,
      };
    },
  },
});

import { defineField, defineType } from "sanity";

/** Coach / mentor entry used in the Team Coaching Staff array. */
export const coachingStaffMember = defineType({
  name: "coachingStaffMember",
  title: "Coaching staff member",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description:
        "e.g. Head Coach, Mentor, Batting Coach, Bowling Coach, Assistant Coach, Strategic Advisor.",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "photo" },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Untitled staff member",
        subtitle: subtitle || "No role set",
        media,
      };
    },
  },
});

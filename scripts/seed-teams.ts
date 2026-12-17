/**
 * Seed / refresh Team documents (including Squad and Coaching Staff names) using the logged-in Sanity CLI user.
 * Run: npx sanity exec scripts/seed-teams.ts --with-user-token
 */
import { getCliClient } from "sanity/cli";
import { TEAMS } from "../src/lib/data";
import teamMedia from "../src/lib/teamMedia.json";
import { DEFAULT_COACHING_STAFF } from "../src/lib/coachingStaff";

type MediaPlayer = { name: string; role: string };
type TeamMedia = { players?: MediaPlayer[] };

function mapRole(role: string): string {
  if (role.includes("Wicket")) return "Wicket Keeper";
  if (role.includes("All")) return "All-Rounder";
  if (role.includes("Bowl")) return "Bowler";
  return "Batter";
}

async function main() {
  const client = getCliClient({ apiVersion: "2026-09-18" });
  const media = teamMedia as Record<string, TeamMedia>;

  let tx = client.transaction();
  for (const team of TEAMS) {
    const squad = (media[team.id]?.players ?? []).map((player, index) => ({
      _type: "squadPlayer" as const,
      _key: `${team.id}-player-${index + 1}`,
      name: player.name,
      role: mapRole(player.role),
    }));

    tx = tx.createOrReplace({
      _id: `team-${team.id}`,
      _type: "team",
      name: team.name,
      slug: { _type: "slug", current: team.id },
      short: team.short,
      city: team.city,
      color: team.color,
      color2: team.color2,
      ground: team.ground,
      titles: team.titles,
      last: team.last,
      record2026: team.record2026,
      watch: team.watch,
      blurb: team.blurb,
      squad,
      coachingStaff: (DEFAULT_COACHING_STAFF[team.id] ?? []).map((member, index) => ({
        _type: "coachingStaffMember" as const,
        _key: `${team.id}-staff-${index + 1}`,
        name: member.name,
        role: member.role,
      })),
    });
  }

  await tx.commit();
  console.log(`Seeded ${TEAMS.length} team documents with squad and coaching staff names.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

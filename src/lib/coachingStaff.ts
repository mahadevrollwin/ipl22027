import type { Team, TeamPlayer } from "@/lib/data";
import teamMedia from "@/lib/teamMedia.json";

export type StaffMember = TeamPlayer;

/** Built-in staff, used until a team's Coaching Staff list is filled in Sanity. */
export const DEFAULT_COACHING_STAFF: Record<string, StaffMember[]> = {
  csk: [
    { name: "MS Dhoni", role: "Mentor" },
    { name: "Zaheer Khan", role: "Head Coach" },
    { name: "Mohit Sharma", role: "Bowling Coach" },
    { name: "Albie Morkel", role: "Assistant Coach" },
    { name: "Gareth Batty", role: "Assistant / Batting Coach" },
  ],
  dc: [
    { name: "Sourav Ganguly", role: "Head Coach" },
    { name: "Yuvraj Singh", role: "Batting Coach" },
    { name: "Chaminda Vaas", role: "Bowling Coach" },
  ],
  gt: [
    { name: "Ashish Nehra", role: "Head Coach" },
    { name: "Matthew Hayden", role: "Batting Coach" },
    { name: "Parthiv Patel", role: "Assistant Coach" },
  ],
  kkr: [
    { name: "Dwayne Bravo", role: "Mentor" },
    { name: "Abhishek Nayar", role: "Head Coach" },
    { name: "Shane Watson", role: "Assistant Coach" },
    { name: "Tim Southee", role: "Bowling Coach" },
    { name: "Andre Russell", role: "Assistant Coach" },
  ],
  lsg: [
    { name: "Kane Williamson", role: "Strategic Advisor" },
    { name: "Justin Langer", role: "Head Coach" },
    { name: "Bharat Arun", role: "Bowling Coach" },
  ],
  mi: [
    { name: "Sachin Tendulkar", role: "Mentor" },
    { name: "Kieron Pollard", role: "Head Coach" },
    { name: "Robin Uthappa", role: "Batting Coach" },
    { name: "Mitchell McClenaghan", role: "Bowling Coach" },
  ],
  pbks: [
    { name: "Ricky Ponting", role: "Head Coach" },
    { name: "Paras Mhambrey", role: "Bowling Coach" },
  ],
  rr: [
    { name: "Kumar Sangakkara", role: "Head Coach" },
    { name: "Shane Bond", role: "Bowling Coach" },
    { name: "Vikram Rathour", role: "Batting Coach" },
  ],
  rcb: [
    { name: "Dinesh Karthik", role: "Mentor" },
    { name: "Andy Flower", role: "Head Coach" },
    { name: "Omkar Salvi", role: "Bowling Coach" },
  ],
  srh: [
    { name: "Daniel Vettori", role: "Head Coach" },
    { name: "Varun Aaron", role: "Bowling Coach" },
  ],
};

// Reuse a portrait already shipped with the site when a staff member also
// appears in a squad (e.g. MS Dhoni) and has no Sanity photo. Everyone else
// falls back to initials.
const KNOWN_PORTRAITS = new Map<string, string>();
for (const media of Object.values(teamMedia as Record<string, { players: TeamPlayer[] }>)) {
  for (const player of media.players) {
    const key = player.name.trim().toLowerCase();
    if (player.image && !KNOWN_PORTRAITS.has(key)) KNOWN_PORTRAITS.set(key, player.image);
  }
}

export function getCoachingStaff(team: Pick<Team, "id" | "coachingStaff">): StaffMember[] {
  const staff = team.coachingStaff?.length ? team.coachingStaff : (DEFAULT_COACHING_STAFF[team.id] ?? []);
  return staff.map((member) => ({
    ...member,
    image: member.image || KNOWN_PORTRAITS.get(member.name.trim().toLowerCase()),
  }));
}

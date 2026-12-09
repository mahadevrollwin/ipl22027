import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayerCard } from "@/components/PlayerCard";
import { Kicker, Wrap } from "@/components/ui";
import { getTeamBySlug, getTeams } from "@/lib/cms";
import {
  PLAYER_PROFILES,
  getPlayerProfileBySlug,
} from "@/lib/playerProfiles";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;
export const dynamicParams = false;

export function generateStaticParams() {
  return PLAYER_PROFILES.map((profile) => ({ slug: profile.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = getPlayerProfileBySlug(slug);
  if (!profile) {
    return buildPageMetadata({
      title: "Player Profile | IPL 2027",
      description: "Explore IPL 2027 star player biographies, career milestones, and franchise stories.",
    });
  }

  const description = profile.paragraphs[0] ?? `${profile.headline} — IPL 2027 player profile.`;
  return buildPageMetadata({
    title: `${profile.headline} | IPL 2027`,
    description,
  });
}

export default async function PlayerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = getPlayerProfileBySlug(slug);
  if (!profile) notFound();

  const [team, allTeams] = await Promise.all([
    getTeamBySlug(profile.teamId),
    getTeams(),
  ]);

  const accent = team?.color || "#19398a";
  const accent2 = team?.color2 || "#f5c518";

  // Prefer an uploaded Sanity squad portrait if available for this player, otherwise use the curated static image.
  const sanityMatch = team?.players?.find((p) => {
    const normalized = p.name.trim().toLowerCase();
    return (
      normalized === profile.name.toLowerCase() ||
      (profile.aliases ?? []).some((alias) => alias.toLowerCase() === normalized)
    );
  });
  const portraitSrc = sanityMatch?.image || profile.image;

  const teamColorMap = new Map(allTeams.map((t) => [t.id, t.color]));
  const bodyParagraphs = profile.paragraphs.slice(0, -1);
  const closingLine = profile.paragraphs[profile.paragraphs.length - 1];

  const otherProfiles = PLAYER_PROFILES.filter((p) => p.slug !== profile.slug).slice(0, 5);

  return (
    <div className="pb-16">
      <section className="relative overflow-hidden bg-navy text-white">
        {team?.banner ? (
          <Image
            src={team.banner}
            alt=""
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
          />
        ) : null}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${accent}d9 0%, #0b1638f2 58%, #070e24fa 100%)`,
          }}
        />
        <Wrap className="relative z-[1] py-10 sm:py-14">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-bold text-white/75">
            {team ? (
              <Link
                href={`/teams/${team.id}`}
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                ← Back to {team.name}
              </Link>
            ) : (
              <Link
                href="/teams"
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                ← All teams
              </Link>
            )}
          </div>

          <div className="mt-7 grid items-center gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
            <div className="relative mx-auto aspect-[4/5] w-[200px] overflow-hidden rounded-[28px] border border-white/20 bg-white/10 shadow-2xl sm:w-[230px] lg:mx-0 lg:w-full">
              <div
                className="absolute inset-x-0 bottom-0 z-[1] h-2/5 opacity-85"
                style={{ background: `linear-gradient(to top, ${accent}, transparent)` }}
              />
              <Image
                src={portraitSrc}
                alt={profile.name}
                fill
                priority
                sizes="(max-width: 1024px) 230px, 240px"
                className="object-cover object-top"
              />
            </div>

            <div>
              <Kicker className="text-gold">
                {team ? `${team.short} · ${profile.role}` : profile.role}
              </Kicker>
              <h1 className="mt-1 text-[clamp(30px,5.2vw,52px)] leading-[1.06] font-extrabold tracking-tight text-white">
                {profile.headline}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {team ? (
                  <Link
                    href={`/teams/${team.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 text-[13px] font-semibold text-white transition hover:bg-white/20"
                  >
                    {team.logo ? (
                      <Image
                        src={team.logo}
                        alt=""
                        width={20}
                        height={20}
                        className="size-5 object-contain"
                      />
                    ) : null}
                    {team.name}
                  </Link>
                ) : null}
                <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white/90">
                  {profile.role}
                </span>
                {team?.city ? (
                  <span className="rounded-full border border-gold/35 bg-gold/15 px-3.5 py-1.5 text-[13px] font-semibold text-gold">
                    {team.city}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </Wrap>
      </section>

      <Wrap className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
        {profile.highlights.map((item) => (
          <article
            key={item.label}
            className="rounded-[22px] border border-line bg-linear-to-b from-bg-3 to-bg-2 p-[22px]"
          >
            <div className="text-xs font-bold tracking-[0.16em] text-ipl uppercase">{item.label}</div>
            <h2 className="mt-2.5 text-[28px] leading-none font-extrabold text-navy sm:text-[32px]">
              {item.value}
            </h2>
            <p className="mt-2 text-sm text-muted">{item.detail}</p>
          </article>
        ))}
      </Wrap>

      <Wrap className="mt-8 sm:mt-10">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <article className="rounded-[24px] border border-line bg-white p-6 shadow-[0_8px_24px_rgb(19_46_115_/_0.05)] sm:p-9">
            <p className="text-xs font-bold tracking-[0.18em] text-ipl uppercase">IPL Journey</p>
            <h2 className="mt-2 text-[22px] leading-snug font-extrabold text-navy sm:text-[26px]">
              {profile.name} Biography
            </h2>

            <div className="mt-5 space-y-4 text-[16px] leading-[1.8] text-navy/85 sm:text-[17px]">
              {bodyParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {closingLine ? (
              <blockquote
                className="mt-7 rounded-2xl border-l-4 bg-bg-3/70 px-5 py-4 text-[16px] leading-relaxed font-semibold text-navy sm:text-[17px]"
                style={{ borderLeftColor: accent }}
              >
                {closingLine}
              </blockquote>
            ) : null}
          </article>

          <aside className="space-y-6">
            {team ? (
              <section className="rounded-[24px] border border-line bg-white p-6 shadow-[0_8px_24px_rgb(19_46_115_/_0.05)]">
                <p className="text-xs font-bold tracking-[0.18em] text-ipl uppercase">Franchise</p>
                <div className="mt-4 flex items-center gap-4">
                  <div className="grid size-16 shrink-0 place-items-center rounded-2xl border border-line bg-bg-3 p-2.5">
                    {team.logo ? (
                      <Image
                        src={team.logo}
                        alt={`${team.name} logo`}
                        width={48}
                        height={48}
                        className="size-full object-contain"
                      />
                    ) : (
                      <span className="text-lg font-extrabold" style={{ color: accent }}>
                        {team.short}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg leading-snug font-extrabold text-navy">{team.name}</h3>
                    <p className="mt-0.5 text-sm text-muted">{team.ground}</p>
                  </div>
                </div>

                <div
                  className="mt-5 rounded-2xl p-4 text-white"
                  style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
                >
                  <div className="text-[11px] font-bold tracking-[0.16em] text-white/85 uppercase">
                    IPL Titles
                  </div>
                  <div className="mt-1 text-3xl leading-none font-extrabold">{team.titles}</div>
                  {team.trophyYears?.length ? (
                    <p className="mt-2 text-xs font-semibold text-white/90">
                      {team.trophyYears.join(" · ")}
                    </p>
                  ) : (
                    <p className="mt-2 text-xs font-semibold text-white/90">
                      Chasing a maiden IPL title
                    </p>
                  )}
                </div>

                <Link
                  href={`/teams/${team.id}`}
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-ipl px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy"
                >
                  Explore {team.short} Squad →
                </Link>
              </section>
            ) : null}
          </aside>
        </div>
      </Wrap>

      <Wrap className="mt-12 border-t border-line pt-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-ipl uppercase">Star Profiles</p>
            <h2 className="mt-2 text-[24px] leading-none font-extrabold text-navy sm:text-[28px]">
              More IPL legends &amp; stars
            </h2>
          </div>
          <Link href="/teams" className="text-sm font-bold text-ipl hover:underline">
            Browse all 10 teams →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-5">
          {otherProfiles.map((other) => (
            <PlayerCard
              key={other.slug}
              player={{
                name: other.name,
                role: other.role,
                image: other.image,
              }}
              accent={teamColorMap.get(other.teamId) || "#19398a"}
              href={`/players/${other.slug}`}
            />
          ))}
        </div>
      </Wrap>
    </div>
  );
}

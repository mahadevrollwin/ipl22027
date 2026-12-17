import type { Article, Match, NewsHero, Team, TeamPlayer, Video } from "@/lib/data";
import {
  AWARDS_2026,
  FAQS,
  MATCHES_2026,
  NEWS,
  PLAYOFFS_2026,
  SITE,
  STATS_2026,
  TEAMS,
  VIDEOS,
  WINNERS,
  getArticle as getStaticArticle,
  getTeam as getStaticTeam,
} from "@/lib/data";
import { enrichTeam, enrichTeams } from "@/lib/teamEnrich";
import { getVideoSlug, slugifyVideoTitle } from "@/lib/video";
import { client } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";
import {
  articleBySlugQuery,
  articlesQuery,
  awardsQuery,
  faqsQuery,
  matchesQuery,
  pageBySlugQuery,
  siteSettingsQuery,
  statsQuery,
  teamBySlugQuery,
  teamsQuery,
  videosQuery,
  videoBySlugQuery,
  winnersQuery,
} from "@/sanity/queries";

export type SiteSettings = {
  name: string;
  tagline: string;
  auctionDate: string;
  seasonDate: string;
  winnersIntro: string;
  footerBlurb: string;
};

export type PageContent = {
  title: string;
  slug: string;
  kicker: string;
  lede: string;
  body?: unknown[];
  seoTitle?: string;
  seoDescription?: string;
};

type SanityArticle = {
  id: string;
  title: string;
  tag?: string;
  kind?: Article["kind"];
  excerpt: string;
  hero?: NewsHero;
  featured?: boolean;
  publishedAt?: string;
  coverUrl?: string;
  body?: unknown[];
};

type SanityMatch = Match & { season?: string; stage?: string };

const PAGE_FALLBACKS: Record<string, PageContent> = {
  home: {
    slug: "home",
    kicker: "Season 20",
    title: "IPL 2027 Live",
    lede: "Unofficial companion for auction watch, 2026 recap, points, teams and videos.",
    seoTitle: "IPL 2027 Live — Schedule, Points Table, Teams & Auction Watch",
    seoDescription:
      "Unofficial IPL 2027 companion: mini-auction news, 2026 recap, points table, ten teams, and Season 20 countdown. Not affiliated with BCCI.",
  },
  news: {
    slug: "news",
    kicker: "Desk",
    title: "Newsroom.",
    lede: "Auction, rules, and the hangover from a two-title RCB run.",
    seoTitle: "IPL 2027 News: Latest Updates, Trades & Auction",
    seoDescription:
      "Get the latest IPL 2027 news, player trades, team updates, coaching changes, auction news, and breaking Indian Premier League headlines.",
  },
  blogs: {
    slug: "blogs",
    kicker: "Long read",
    title: "Blogs.",
    lede: "Longer Season 20 notes — records, title defence, and the road to the mini-auction.",
    seoTitle: "IPL 2027 Blogs: Latest Cricket News, Analysis & Updates",
    seoDescription:
      "Read the latest IPL 2027 blogs featuring cricket news, team updates, player analysis, auction insights, match previews, and expert opinions.",
  },
  videos: {
    slug: "videos",
    kicker: "Watch",
    title: "Video hub.",
    lede: "Highlights live on the official IPL channels. We point you there instead of hosting copyrighted match film.",
    seoTitle: "IPL 2027 Videos: Cricket Highlights & Star Players",
    seoDescription:
      "Explore IPL 2027 videos featuring cricket highlights, star players, team promos, and memorable IPL moments. Watch videos from official IPL channels.",
  },
  matches: {
    slug: "matches",
    kicker: "Fixtures",
    title: "Match centre.",
    lede: "The IPL 2027 almanac is not public yet. Use the 2026 playoffs and a slice of last season while we wait for official dates.",
    seoTitle: "IPL 2027 Matches: Schedule, Fixtures & Results",
    seoDescription:
      "Check the IPL 2027 matches schedule, fixtures, match dates, timings, venues, live scores, and results. Stay updated on every IPL game.",
  },
  teams: {
    slug: "teams",
    kicker: "Franchises",
    title: "All 10 teams.",
    lede: "Letter-mark tiles, 2026 records, and names to watch before the mini-auction. Full squads land after retentions.",
    seoTitle: "IPL 2027 Teams: All 10 IPL Teams, Squads & Players",
    seoDescription:
      "Explore all 10 IPL 2027 teams, including team names, home grounds, squads, key players, and franchise details. Get the latest IPL team updates.",
  },
  "points-table": {
    slug: "points-table",
    kicker: "Standings",
    title: "Points table.",
    lede: "2027 cells stay empty until the league starts. Below is the closed IPL 2026 table — 2 points a win, NRR as tie-break, top four into the playoffs.",
    seoTitle: "IPL 2027 Points Table: Standings, Team Rankings & NRR",
    seoDescription:
      "Check the IPL 2027 points table for team standings, rankings, matches played, wins, losses, points, and net run rate (NRR). Follow the latest updates.",
  },
  about: {
    slug: "about",
    kicker: "About",
    title: "About Us",
    lede: "Your destination for the latest news, updates, and information about IPL 2027.",
    seoTitle: "About IPL 2027",
    seoDescription:
      "Learn about IPL2027.co, your source for IPL 2027 news, team details, match schedules, points tables, cricket videos, and the latest tournament updates.",
  },
};

const SETTINGS_FALLBACK: SiteSettings = {
  name: SITE.name,
  tagline: SITE.tagline,
  auctionDate: SITE.auctionDate,
  seasonDate: SITE.seasonDate,
  winnersIntro:
    "Royal Challengers Bengaluru defeated Gujarat Titans by five wickets in the IPL 2026 final at Narendra Modi Stadium to successfully defend their crown.",
  footerBlurb: "Unofficial companion for IPL 2027 news, auction watch, points, squads and Season 20.",
};

async function fetchSanity<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!isSanityConfigured() || !client) return null;
  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate: 60, tags: ["sanity"] },
    });
  } catch (error) {
    console.error("Sanity fetch failed", error);
    return null;
  }
}

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function portableToParagraphs(blocks?: unknown[]) {
  if (!Array.isArray(blocks)) return [];
  return blocks
    .map((block) => {
      if (!block || typeof block !== "object" || !("_type" in block) || block._type !== "block") return "";
      const children = "children" in block && Array.isArray(block.children) ? block.children : [];
      return children
        .map((child) => (typeof child === "object" && child && "text" in child ? String(child.text ?? "") : ""))
        .join("");
    })
    .filter(Boolean);
}

function mapArticle(doc: SanityArticle): Article {
  const hero = (doc.hero || "ember") as NewsHero;
  return {
    id: doc.id,
    tag: doc.tag || (doc.kind === "blog" ? "Blog" : "News"),
    date: formatDate(doc.publishedAt),
    title: doc.title,
    excerpt: doc.excerpt,
    hero,
    kind: doc.kind || "news",
    coverUrl: doc.coverUrl,
    portableBody: doc.body,
    body: portableToParagraphs(doc.body),
  };
}

type SanityPerson = { name?: string | null; role?: string | null; image?: string | null } | null;

type SanityTeamDoc = Omit<Team, "coachingStaff"> & {
  squad?: SanityPerson[] | null;
  coachingStaff?: SanityPerson[] | null;
};

function mapPeople(list: SanityPerson[] | null | undefined, fallbackRole: string): TeamPlayer[] | undefined {
  if (!Array.isArray(list) || !list.length) return undefined;
  const people = list
    .filter((person): person is { name: string; role?: string | null; image?: string | null } =>
      Boolean(person?.name?.trim()),
    )
    .map((person) => ({
      name: person.name.trim(),
      role: person.role?.trim() || fallbackRole,
      image: person.image || undefined,
    }));
  return people.length ? people : undefined;
}

function mapTeam(doc: SanityTeamDoc): Team {
  const { squad: _squad, coachingStaff: _coachingStaff, ...rest } = doc;
  return {
    ...rest,
    titles: doc.titles ?? 0,
    watch: doc.watch ?? [],
    players: mapPeople(doc.squad, "Player") ?? doc.players,
    coachingStaff: mapPeople(doc.coachingStaff, "Coach"),
    record2026: {
      p: doc.record2026?.p ?? 0,
      w: doc.record2026?.w ?? 0,
      l: doc.record2026?.l ?? 0,
      nr: doc.record2026?.nr ?? 0,
      nrr: doc.record2026?.nrr ?? "0",
      pts: doc.record2026?.pts ?? 0,
      pos: doc.record2026?.pos ?? 0,
      form: doc.record2026?.form ?? "",
    },
  };
}

export async function getSettings(): Promise<SiteSettings> {
  const doc = await fetchSanity<Partial<SiteSettings>>(siteSettingsQuery);
  if (!doc) return SETTINGS_FALLBACK;
  return {
    name: doc.name || SETTINGS_FALLBACK.name,
    tagline: doc.tagline || SETTINGS_FALLBACK.tagline,
    auctionDate: doc.auctionDate || SETTINGS_FALLBACK.auctionDate,
    seasonDate: doc.seasonDate || SETTINGS_FALLBACK.seasonDate,
    winnersIntro: doc.winnersIntro || SETTINGS_FALLBACK.winnersIntro,
    footerBlurb: doc.footerBlurb || SETTINGS_FALLBACK.footerBlurb,
  };
}

export async function getPage(slug: string): Promise<PageContent> {
  const fallback = PAGE_FALLBACKS[slug] ?? PAGE_FALLBACKS.home;
  const doc = await fetchSanity<PageContent>(pageBySlugQuery, { slug });
  if (!doc) return fallback;
  return { ...fallback, ...doc, slug: doc.slug || slug };
}

export async function getArticles(): Promise<Article[]> {
  const docs = await fetchSanity<SanityArticle[]>(articlesQuery);
  const articles = !docs?.length
    ? NEWS
    : docs.map((doc) => {
        const mapped = mapArticle(doc);
        const staticArticle = getStaticArticle(mapped.id);
        if (!staticArticle?.blocks?.length && !staticArticle?.coverUrl) return mapped;
        return {
          ...mapped,
          coverUrl: staticArticle.coverUrl || mapped.coverUrl,
          blocks: staticArticle.blocks?.length ? staticArticle.blocks : mapped.blocks,
          body: staticArticle.blocks?.length ? staticArticle.body : mapped.body,
          excerpt: staticArticle.blocks?.length ? staticArticle.excerpt : mapped.excerpt,
        };
      });
  return articles.filter((article) => Boolean(article.coverUrl));
}

export async function getBlogs(): Promise<Article[]> {
  return getArticles();
}

export async function getArticleBySlug(id: string): Promise<Article | undefined> {
  const staticArticle = getStaticArticle(id);
  const doc = await fetchSanity<SanityArticle>(articleBySlugQuery, { slug: id });
  let article: Article | undefined;
  if (doc?.id) {
    const mapped = mapArticle(doc);
    if (!staticArticle?.blocks?.length && !staticArticle?.coverUrl) {
      article = mapped;
    } else {
      article = {
        ...mapped,
        coverUrl: staticArticle?.coverUrl || mapped.coverUrl,
        blocks: staticArticle?.blocks?.length ? staticArticle.blocks : mapped.blocks,
        body: staticArticle?.blocks?.length ? staticArticle.body : mapped.body,
        excerpt: staticArticle?.blocks?.length ? staticArticle.excerpt : mapped.excerpt,
      };
    }
  } else {
    article = staticArticle;
  }
  if (!article?.coverUrl) return undefined;
  return article;
}

export async function getVideos() {
  const docs = await fetchSanity<Video[]>(videosQuery);
  if (!docs?.length) return VIDEOS;
  return docs.map(mapVideo);
}

export async function getVideoBySlug(slug: string): Promise<Video | undefined> {
  const doc = await fetchSanity<Video>(videoBySlugQuery, { slug });
  if (doc?.title) return mapVideo(doc);
  const all = await getVideos();
  return all.find((video) => getVideoSlug(video) === slug);
}

function mapVideo(doc: Video): Video {
  const title = doc.title;
  const slug = doc.slug || slugifyVideoTitle(title);
  return {
    id: doc.id || slug,
    title,
    slug,
    meta: doc.meta,
    href: doc.href || "",
    videoUrl: doc.videoUrl || null,
    videoMimeType: doc.videoMimeType || null,
    featured: Boolean(doc.featured),
    thumbUrl: doc.thumbUrl || undefined,
    body: Array.isArray(doc.body) && doc.body.length ? doc.body : undefined,
  };
}

export async function getTeams(): Promise<Team[]> {
  const docs = await fetchSanity<Team[]>(teamsQuery);
  if (!docs?.length) return enrichTeams(TEAMS);
  return enrichTeams(docs.map(mapTeam));
}

export async function getTeamBySlug(id: string): Promise<Team | undefined> {
  const doc = await fetchSanity<Team>(teamBySlugQuery, { slug: id });
  if (doc?.id) return enrichTeam(mapTeam(doc));
  const team = getStaticTeam(id);
  return team ? enrichTeam(team) : undefined;
}

export async function getMatches(): Promise<{ playoffs: Match[]; league: Match[] }> {
  const docs = await fetchSanity<SanityMatch[]>(matchesQuery);
  if (!docs?.length) return { playoffs: PLAYOFFS_2026, league: MATCHES_2026 };
  const playoffs = docs.filter((match) => match.stage === "playoff");
  const league = docs.filter((match) => match.stage !== "playoff");
  return {
    playoffs: playoffs.length ? playoffs : PLAYOFFS_2026,
    league: league.length ? league : MATCHES_2026,
  };
}

export async function getFaqs() {
  const docs = await fetchSanity<{ question: string; answer: string }[]>(faqsQuery);
  if (!docs?.length) return FAQS;
  return docs.map((item) => ({ q: item.question, a: item.answer }));
}

export async function getStats() {
  const docs = await fetchSanity<typeof STATS_2026>(statsQuery);
  return docs?.length ? docs : STATS_2026;
}

export async function getAwards() {
  const docs = await fetchSanity<typeof AWARDS_2026>(awardsQuery);
  return docs?.length ? docs : AWARDS_2026;
}

export async function getWinners() {
  const docs = await fetchSanity<typeof WINNERS>(winnersQuery);
  return docs?.length ? docs : WINNERS;
}

export function standingsFromTeams(teams: Team[]) {
  return teams
    .map((team) => ({
      ...team.record2026,
      id: team.id,
      short: team.short,
      name: team.name,
      color: team.color,
      logo: team.logo || `/teams/logos/${team.id}.png`,
      qualified: team.record2026.pos <= 4,
    }))
    .sort((a, b) => a.pos - b.pos);
}

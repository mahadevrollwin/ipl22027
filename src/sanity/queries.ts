export const siteSettingsQuery = `*[_id == "siteSettings"][0]{
  name,
  tagline,
  auctionDate,
  seasonDate,
  winnersIntro,
  footerBlurb
}`;

export const pageBySlugQuery = `*[_type == "page" && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  kicker,
  lede,
  body,
  seoTitle,
  seoDescription
}`;

export const articlesQuery = `*[_type == "article" && defined(slug.current)] | order(publishedAt desc){
  "id": slug.current,
  title,
  tag,
  kind,
  excerpt,
  hero,
  featured,
  publishedAt,
  "coverUrl": cover.asset->url,
  body
}`;

/** Published articles for sitemap — drafts excluded via client perspective + GROQ. */
export const sitemapArticlesQuery = `*[
  _type == "article" &&
  !(_id in path("drafts.**")) &&
  defined(slug.current) &&
  slug.current != "" &&
  defined(publishedAt)
] | order(publishedAt desc) {
  "slug": slug.current,
  publishedAt,
  _updatedAt,
  "hasCover": defined(cover.asset)
}`;

export const sitemapVideosQuery = `*[
  _type == "video" &&
  !(_id in path("drafts.**")) &&
  (defined(slug.current) || defined(title))
]{
  "slug": slug.current,
  title,
  _updatedAt,
  _createdAt
}`;

export const sitemapTeamsQuery = `*[
  _type == "team" &&
  !(_id in path("drafts.**")) &&
  defined(slug.current) &&
  slug.current != ""
]{
  "slug": slug.current,
  _updatedAt
}`;

/** CMS page docs map onto fixed App Router paths (home → /, points-table → /points-table, …). */
export const sitemapPagesQuery = `*[
  _type == "page" &&
  !(_id in path("drafts.**")) &&
  defined(slug.current) &&
  slug.current != ""
]{
  "slug": slug.current,
  _updatedAt
}`;

export const articleBySlugQuery = `*[_type == "article" && slug.current == $slug][0]{
  "id": slug.current,
  title,
  tag,
  kind,
  excerpt,
  hero,
  featured,
  publishedAt,
  "coverUrl": cover.asset->url,
  body
}`;

export const videosQuery = `*[_type == "video"] | order(order asc, _createdAt desc){
  "id": coalesce(slug.current, _id),
  title,
  "slug": slug.current,
  meta,
  href,
  featured,
  "thumbUrl": thumbnail.asset->url,
  "videoUrl": coalesce(videoFile.asset->url, file.asset->url),
  "videoMimeType": coalesce(videoFile.asset->mimeType, file.asset->mimeType)
}`;

export const videoBySlugQuery = `*[_type == "video" && (slug.current == $slug || _id == $slug)][0]{
  "id": coalesce(slug.current, _id),
  title,
  "slug": slug.current,
  meta,
  href,
  featured,
  "thumbUrl": thumbnail.asset->url,
  "videoUrl": coalesce(videoFile.asset->url, file.asset->url),
  "videoMimeType": coalesce(videoFile.asset->mimeType, file.asset->mimeType),
  body
}`;

export const teamsQuery = `*[_type == "team" && defined(slug.current)] | order(record2026.pos asc){
  "id": slug.current,
  short,
  name,
  city,
  color,
  color2,
  ground,
  titles,
  last,
  record2026,
  watch,
  blurb,
  squad[]{
    name,
    role,
    "image": photo.asset->url
  },
  coachingStaff[]{
    name,
    role,
    "image": photo.asset->url
  }
}`;

export const teamBySlugQuery = `*[_type == "team" && slug.current == $slug][0]{
  "id": slug.current,
  short,
  name,
  city,
  color,
  color2,
  ground,
  titles,
  last,
  record2026,
  watch,
  blurb,
  squad[]{
    name,
    role,
    "image": photo.asset->url
  },
  coachingStaff[]{
    name,
    role,
    "image": photo.asset->url
  }
}`;

export const matchesQuery = `*[_type == "match"] | order(order asc, n asc){
  season,
  stage,
  round,
  n,
  date,
  time,
  venue,
  home,
  away,
  result
}`;

export const faqsQuery = `*[_type == "faq"] | order(order asc){ question, answer }`;

export const statsQuery = `*[_type == "stat"] | order(order asc){ "k": label, "v": value }`;

export const awardsQuery = `*[_type == "award"] | order(order asc){ cap, name, team, stat }`;

export const winnersQuery = `*[_type == "winner"] | order(year desc){ year, team }`;

export type PlayerHighlight = {
  label: string;
  value: string;
  detail: string;
};

export type PlayerProfile = {
  slug: string;
  name: string;
  aliases?: string[];
  teamId: string;
  role: string;
  headline: string;
  image: string;
  highlights: PlayerHighlight[];
  paragraphs: string[];
};

export const PLAYER_PROFILES: PlayerProfile[] = [
  {
    slug: "virat-kohli",
    name: "Virat Kohli",
    teamId: "rcb",
    role: "Batter",
    headline: "Virat Kohli – The Undisputed King of IPL",
    image: "/teams/players/rcb/virat-kohli.avif",
    highlights: [
      { label: "IPL Runs", value: "9,300+", detail: "9 IPL centuries" },
      { label: "Peak Season", value: "973", detail: "2016 Orange Cap · 4 centuries" },
      { label: "IPL Titles", value: "2", detail: "Champions 2025 & 2026" },
      { label: "Debut", value: "2008", detail: "One-franchise RCB legend" },
    ],
    paragraphs: [
      "Virat Kohli's IPL journey is not just a story of runs and records; it is a story of loyalty, passion, consistency and an unbreakable bond with one franchise. Since making his IPL debut in 2008, Kohli has represented Royal Challengers Bengaluru in every season, becoming the face of the franchise and one of the greatest players in the tournament's history.",
      "From a young, energetic cricketer to becoming the backbone of RCB, Kohli's transformation has been extraordinary. His hunger for runs, aggressive attitude and ability to perform under pressure have made him a fan favourite. The 2016 season remains one of the greatest individual campaigns in IPL history, when he smashed an incredible 973 runs, including four centuries, winning the Orange Cap. It was a season that showcased his batting brilliance like never before.",
      "After years of heartbreak and near misses, Kohli finally achieved his dream of lifting the IPL trophy with RCB in 2025. It was an emotional moment for millions of fans who had waited alongside him for 18 long seasons. He continued his incredible form in 2026, helping RCB secure another title and strengthening his legacy.",
      "With more than 9,300 IPL runs, nine centuries and countless unforgettable performances, Kohli stands among the greatest legends the tournament has ever witnessed. But beyond the numbers, what makes his journey special is his loyalty to RCB. Through victories, defeats and difficult seasons, he never walked away.",
      "From 2008 to forever, Virat Kohli's IPL journey is a legacy written in red and gold.",
    ],
  },
  {
    slug: "rajat-patidar",
    name: "Rajat Patidar",
    teamId: "rcb",
    role: "Batter | Captain",
    headline: "Rajat Patidar – From Underdog to RCB's Champion Captain",
    image: "/teams/players/rcb/rajat-patidar.avif",
    highlights: [
      { label: "Playoff Classic", value: "112*", detail: "Off 54 balls vs LSG (2022)" },
      { label: "2024 Surge", value: "395", detail: "Runs at 177.13 strike rate" },
      { label: "Captaincy", value: "2025", detail: "Led RCB to maiden IPL title" },
      { label: "Debut", value: "2021", detail: "Royal Challengers Bengaluru" },
    ],
    paragraphs: [
      "Rajat Patidar's IPL journey is a story of patience, determination and the courage to turn opportunities into history. Making his IPL debut for Royal Challengers Bengaluru in 2021, Patidar initially had to fight for his place and prove his worth. But little did anyone know that he would eventually become one of the most important names in RCB's history.",
      "His career-defining moment arrived in IPL 2022. After going unsold at the mega auction, Patidar was brought in as a replacement player by RCB. He grabbed the opportunity with both hands, producing one of the most unforgettable performances in IPL history. His sensational unbeaten 112 off just 54 balls against Lucknow Super Giants in the Eliminator made him the first uncapped player to score a century in an IPL playoff match. That innings announced his arrival on the biggest stage.",
      "After missing the 2023 season due to injury, Patidar returned stronger in 2024. His fearless batting, exceptional stroke play and ability to dominate spin bowling made him a crucial part of RCB's middle order. Scoring 395 runs at a remarkable strike rate of 177.13, he established himself as one of the team's most dangerous batters.",
      "In 2025, a new chapter began when RCB handed him the captaincy. Leading the franchise with confidence and determination, Patidar guided the team to its maiden IPL title after an 18-year wait. Lifting the trophy as captain was a dream moment, not just for him but for every RCB supporter.",
      "His journey continued in 2026, as he remained at the heart of RCB's campaign.",
      "From an unsold player to a playoff centurion and finally a title-winning captain, Rajat Patidar has proved that opportunities may come unexpectedly, but greatness comes from making them count.",
      "The boy who once fought for his place now leads the champions.",
    ],
  },
  {
    slug: "shubman-gill",
    name: "Shubman Gill",
    teamId: "gt",
    role: "Batter | Captain",
    headline: "Shubman Gill – From Young Talent to IPL Superstar",
    image: "/teams/players/gt/shubman-gill.avif",
    highlights: [
      { label: "Orange Cap", value: "890", detail: "17 matches · 3 centuries (2023)" },
      { label: "2025 Form", value: "650", detail: "Runs as GT captain" },
      { label: "IPL Title", value: "2022", detail: "Winning six in inaugural final" },
      { label: "Debut", value: "2018", detail: "KKR to Gujarat Titans captain" },
    ],
    paragraphs: [
      "Shubman Gill's IPL journey is a story of class, consistency and the rise of a modern-day batting superstar. Making his IPL debut for Kolkata Knight Riders in 2018, Gill arrived as a promising young talent with immense potential. During his four seasons with KKR, he showcased his elegant stroke play, remarkable composure and ability to perform under pressure.",
      "However, a new chapter began in 2022 when Gujarat Titans picked him ahead of their inaugural season. Gill immediately became an integral part of the team, helping Gujarat lift the IPL trophy in their very first season. His winning six in the final against Rajasthan Royals became one of the defining moments of his early IPL career.",
      "But 2023 was the year Gill truly announced himself as one of the best batters in the tournament. He produced a phenomenal season, scoring 890 runs in 17 matches, including three centuries and four half-centuries. His incredible performances earned him the Orange Cap and established him among the most dominant batters in IPL history.",
      "In 2024, Gill took on a new responsibility as Gujarat Titans captain. Leading from the front, he continued to deliver impressive performances while growing as a leader. His consistency remained remarkable, with another 650-run season in 2025.",
      "Over the years, Gill has transformed from a promising youngster into one of the biggest names in the IPL. His elegant batting, hunger for runs and calm leadership have made him a crucial figure for Gujarat Titans.",
      "From wearing the KKR jersey to becoming the captain of Gujarat Titans, Shubman Gill's journey reflects dedication, ambition and growth.",
      "From Prince to Captain, Shubman Gill is building a legacy of his own in the IPL.",
    ],
  },
  {
    slug: "abhishek-sharma",
    name: "Abhishek Sharma",
    teamId: "srh",
    role: "Batter",
    headline: "Abhishek Sharma – The Rise of a T20 Superstar",
    image: "/teams/players/srh/abhishek-sharma.avif",
    highlights: [
      { label: "IPL Runs", value: "2,300+", detail: "Includes 2 IPL centuries" },
      { label: "Highest Score", value: "141", detail: "Off 55 balls vs PBKS (2025)" },
      { label: "Best Season", value: "563", detail: "2026 runs at 204+ strike rate" },
      { label: "Debut", value: "2018", detail: "SRH explosive opener since 2019" },
    ],
    paragraphs: [
      "Abhishek Sharma's IPL journey is a story of fearless batting, patience and the determination to make a mark on the biggest stage. Making his IPL debut for Delhi Daredevils in 2018, Abhishek started his journey as a promising young all-rounder. However, his real transformation began in 2019 when Sunrisers Hyderabad brought him into their squad.",
      "During his early seasons with SRH, Abhishek showed glimpses of his talent but was still searching for consistency. The 2022 season became a turning point as he scored 426 runs, establishing himself as a dependable opening batter. His aggressive approach and ability to take on bowlers made him an important part of Hyderabad's batting lineup.",
      "But IPL 2024 changed everything. Abhishek transformed into one of the most destructive openers in the tournament, smashing 484 runs at an incredible strike rate of over 204. Alongside Travis Head, he became part of one of the most feared opening partnerships in IPL history, helping SRH rewrite batting records and reach the final.",
      "In 2025, he took his game to another level. His breathtaking 141 off just 55 balls against Punjab Kings became the highest individual score by an Indian batter in IPL history at the time. That unforgettable innings showcased his extraordinary hitting ability and fearless mindset.",
      "The 2026 season brought another remarkable chapter, as Abhishek scored 563 runs at a strike rate of over 204, recording his best IPL season yet.",
      "With over 2,300 IPL runs and two centuries, Abhishek has established himself as one of the most explosive young batters in the game. His journey from a young talent to an international superstar is an inspiration for aspiring cricketers.",
      "Fearless by nature, explosive by choice — Abhishek Sharma is redefining the art of T20 batting.",
    ],
  },
  {
    slug: "vaibhav-sooryavanshi",
    name: "Vaibhav Sooryavanshi",
    aliases: ["Vaibhav Suryavanshi"],
    teamId: "rr",
    role: "Batter",
    headline: "Vaibhav Sooryavanshi – The Teenage Sensation Taking the IPL by Storm",
    image: "/teams/players/rr/vaibhav-suryavanshi.avif",
    highlights: [
      { label: "2026 Orange Cap", value: "776", detail: "237.30 SR · 72 sixes in 16 games" },
      { label: "Career Runs", value: "1,028", detail: "2 centuries & 6 fifties in 2 seasons" },
      { label: "Record Century", value: "101", detail: "Off 38 balls vs GT (youngest T20 centurion)" },
      { label: "Debut", value: "Age 14", detail: "Signed by RR for ₹1.1 crore (2025)" },
    ],
    paragraphs: [
      "Vaibhav Sooryavanshi's IPL journey is nothing short of extraordinary. At an age when most youngsters are still dreaming of playing professional cricket, Vaibhav was already making headlines on the biggest T20 stage. Born in Bihar, the young left-handed batter turned his childhood dreams into reality when Rajasthan Royals signed him for ₹1.1 crore at the IPL 2025 auction, making him the youngest player ever bought at an IPL auction.",
      "Making his IPL debut against Lucknow Super Giants in April 2025 at just 14 years old, Vaibhav immediately caught everyone's attention with his fearless approach. But the world witnessed something special when he smashed a breathtaking 101 off just 38 balls against Gujarat Titans. In doing so, he became the youngest centurion in men's T20 cricket history, announcing himself as one of the most exciting talents in the game.",
      "His incredible journey continued in IPL 2026, where he took his batting to another level. Playing 16 matches, Vaibhav scored a phenomenal 776 runs at a staggering strike rate of 237.30. His explosive 103 off just 37 balls against Sunrisers Hyderabad was another reminder of his extraordinary talent. He finished the season as the Orange Cap winner, setting a new benchmark with 72 sixes in a single IPL season.",
      "Across his first two IPL seasons, Vaibhav accumulated 1,028 runs, including two centuries and six half-centuries, establishing himself as one of the most destructive young batters in the tournament.",
      "From a small town in Bihar to becoming an IPL superstar, Vaibhav's journey is an inspiration for millions of aspiring cricketers.",
      "Age is just a number when talent knows no boundaries. Vaibhav Sooryavanshi is only getting started!",
    ],
  },
  {
    slug: "shreyas-iyer",
    name: "Shreyas Iyer",
    teamId: "pbks",
    role: "Batter | Captain",
    headline: "Shreyas Iyer – The Leader Who Turns Dreams into Glory",
    image: "/teams/players/pbks/shreyas-iyer.avif",
    highlights: [
      { label: "IPL Runs", value: "4,200+", detail: "Maiden IPL century in 2026" },
      { label: "Finals as Captain", value: "3", detail: "DC (2020), KKR (2024), PBKS (2025)" },
      { label: "2025 PBKS Run", value: "604", detail: "Signed for ₹26.75 crore · 97* vs GT" },
      { label: "IPL Title", value: "2024", detail: "Led KKR to 3rd championship" },
    ],
    paragraphs: [
      "Shreyas Iyer's IPL journey is a story of talent, resilience, leadership and the ability to rise on the biggest stage. Making his IPL debut for Delhi Daredevils in 2015, Shreyas immediately announced his arrival by scoring 439 runs in his debut season. His impressive performances earned him the Emerging Player of the Season award, marking the beginning of a remarkable career.",
      "Over the years, Shreyas established himself as one of the most dependable middle-order batters in the tournament. His elegant stroke play, fearless approach and ability to handle pressure made him a crucial player for Delhi. In 2018, he was handed the captaincy, and he soon transformed the team's fortunes. His biggest achievement with Delhi came in 2020 when he led the franchise to its first-ever IPL final.",
      "In 2022, a new chapter began as Kolkata Knight Riders secured his services and appointed him captain. Although injuries forced him to miss the entire 2023 season, Shreyas returned stronger in 2024. Leading from the front, he guided KKR to their third IPL championship after a decade-long wait. It was a special achievement that cemented his reputation as one of the finest leaders in the competition.",
      "In 2025, Punjab Kings made a massive investment by signing him for ₹26.75 crore. Shreyas repaid their faith in spectacular fashion, scoring 604 runs and leading Punjab to their first IPL final in 11 years. His unbeaten 97 against Gujarat Titans became one of the standout innings of the season.",
      "In 2026, he continued his impressive run, scoring 498 runs, including his maiden IPL century.",
      "With over 4,200 IPL runs and the distinction of leading three different franchises to the final, Shreyas has created a special place in IPL history.",
      "Three teams. Three finals. One leader. Shreyas Iyer's story is all about rising, leading and conquering.",
    ],
  },
  {
    slug: "kl-rahul",
    name: "KL Rahul",
    teamId: "dc",
    role: "Wicket Keeper",
    headline: "KL Rahul – The Master of Class, Consistency and Elegance",
    image: "/teams/players/dc/kl-rahul.avif",
    highlights: [
      { label: "IPL Runs", value: "5,815", detail: "6 centuries & 45 fifties through 2026" },
      { label: "Highest Score", value: "152*", detail: "Career-best knock in IPL 2026" },
      { label: "Orange Cap", value: "670", detail: "2020 season · included 132*" },
      { label: "Debut", value: "2013", detail: "RCB, SRH, PBKS, LSG & DC" },
    ],
    paragraphs: [
      "KL Rahul's IPL journey is a story of elegance, adaptability and remarkable consistency. Making his IPL debut for Royal Challengers Bengaluru in 2013, Rahul began his journey as a young wicketkeeper-batter with plenty of potential. After spending two seasons with Sunrisers Hyderabad, he returned to RCB in 2016 and played an important role in their journey to the final, scoring 397 runs.",
      "However, his career took a massive turn in 2018 when Kings XI Punjab signed him. Rahul announced his arrival in spectacular fashion, smashing a 14-ball half-century against Delhi Daredevils, which was the fastest fifty in IPL history at the time. He finished the season with 659 runs, establishing himself as one of the finest opening batters in the tournament.",
      "The 2020 season became one of the biggest highlights of his career. Leading Punjab Kings, Rahul delivered an outstanding performance, scoring 670 runs, including an unbeaten 132, to win his first Orange Cap. His consistency continued in 2021, when he scored another 626 runs.",
      "In 2022, Rahul entered a new chapter as the captain of Lucknow Super Giants. He led the newly formed franchise to the playoffs in its first two seasons and scored back-to-back centuries in 2022. His leadership and batting made him the backbone of the team.",
      "In 2025, Delhi Capitals welcomed Rahul into their squad, and he responded with an impressive 539-run season. He continued his excellent form in 2026, scoring 593 runs, including a sensational unbeaten 152, the highest individual score of his IPL career.",
      "With 5,815 runs, six centuries and 45 half-centuries through IPL 2026, Rahul has established himself among the tournament's greatest batters.",
      "From a promising youngster to an IPL superstar, KL Rahul's journey is a perfect combination of class, consistency and determination.",
    ],
  },
  {
    slug: "ms-dhoni",
    name: "MS Dhoni",
    teamId: "csk",
    role: "Wicket Keeper",
    headline: "MS Dhoni – An IPL Legacy That Will Live Forever",
    image: "/teams/players/csk/ms-dhoni.avif",
    highlights: [
      { label: "IPL Titles", value: "5", detail: "2010, 2011, 2018, 2021 & 2023" },
      { label: "IPL Runs", value: "5,439", detail: "278 matches · 24 fifties · 264 sixes" },
      { label: "IPL Finals", value: "10", detail: "Captain Cool · 19 IPL seasons" },
      { label: "2027 Role", value: "Mentor", detail: "Continuing legacy with CSK" },
    ],
    paragraphs: [
      "MS Dhoni's IPL journey is not just a story of runs, trophies and records; it is a story of leadership, loyalty, trust and an emotional bond with millions of cricket fans. From the inaugural season in 2008, when Chennai Super Kings made him their captain, Dhoni became the heartbeat of the franchise and one of the greatest icons in IPL history.",
      "Under his leadership, CSK transformed into one of the most successful teams in the tournament. His calm attitude, brilliant decision-making and ability to bring the best out of his players made him a legendary captain. He guided Chennai to five IPL titles in 2010, 2011, 2018, 2021 and 2023, taking the team to 10 finals and establishing a culture of consistency and winning.",
      "Dhoni's batting was equally special. Known for his finishing abilities, powerful sixes and remarkable composure under pressure, he delivered countless unforgettable moments. Whether it was rescuing his team from difficult situations or finishing matches in his trademark style, Thala always knew how to entertain the fans. His outstanding 455-run campaign in 2018 remains one of his finest IPL seasons.",
      "During CSK's suspension in 2016 and 2017, Dhoni represented Rising Pune Supergiant, but his heart always remained connected to Chennai. His return in 2018 resulted in one of the most emotional comebacks in IPL history, with CSK winning the championship.",
      "After 19 seasons, Dhoni brought his IPL playing career to an end in November 2026, finishing with 5,439 runs in 278 matches, 24 half-centuries and 264 sixes. He will continue his association with CSK as a mentor from 2027.",
      "From Captain Cool to Thala, his impact goes far beyond statistics and trophies.",
      "He didn't just build a team; he built an emotion. Thank you, Thala, for a lifetime of memories!",
    ],
  },
  {
    slug: "sanju-samson",
    name: "Sanju Samson",
    teamId: "csk",
    role: "Wicket Keeper | Batter",
    headline: "Sanju Samson – A Journey of Talent, Leadership and Redemption",
    image: "/teams/players/csk/sanju-samson.avif",
    highlights: [
      { label: "IPL Runs", value: "5,181", detail: "5 centuries & 27 half-centuries" },
      { label: "Best Season", value: "531", detail: "2024 runs at 48.27 average" },
      { label: "CSK Chapter", value: "477", detail: "2026 runs including 2 centuries" },
      { label: "Debut", value: "2013", detail: "Emerging Player of the Season" },
    ],
    paragraphs: [
      "Sanju Samson's IPL journey is a story of immense talent, patience and the determination to prove himself on the biggest stage. Making his IPL debut for Rajasthan Royals in 2013 at just 18 years old, Sanju immediately caught everyone's attention with his fearless batting and exceptional wicketkeeping skills. His impressive performances earned him the Emerging Player of the Season award, marking the beginning of a remarkable career.",
      "After representing Delhi Daredevils for two seasons, Sanju returned to Rajasthan Royals in 2018 and gradually became the face of the franchise. His elegant stroke play, effortless six-hitting ability and attacking mindset made him one of the most exciting batters in the tournament.",
      "The 2021 season marked a major milestone when he was appointed captain of Rajasthan Royals. He made an unforgettable statement by scoring an incredible 119 against Punjab Kings in his very first match as captain. Under his leadership, Rajasthan reached the IPL final in 2022, their first appearance in the final since winning the inaugural edition in 2008.",
      "However, his finest batting season arrived in 2024, when he scored 531 runs at an outstanding average of 48.27. His consistency and leadership helped Rajasthan qualify for the playoffs.",
      "After spending more than a decade with Rajasthan Royals, Sanju began a new chapter in 2026 by joining Chennai Super Kings. He made an immediate impact, scoring 477 runs, including two magnificent centuries, proving that his best cricket was still ahead of him.",
      "With 5,181 IPL runs, five centuries and 27 half-centuries, Sanju has established himself among the finest wicketkeeper-batters in IPL history.",
      "From a teenage sensation to a franchise captain and now a CSK star, his journey has been truly special.",
      "Silent dreams, fearless strokes and a heart that never gives up — Sanju Samson is a story of pure class.",
    ],
  },
  {
    slug: "rohit-sharma",
    name: "Rohit Sharma",
    teamId: "mi",
    role: "Batter | Captain",
    headline: "Rohit Sharma: The Hitman Who Built an IPL Dynasty",
    image: "/teams/players/mi/rohit-sharma.avif",
    highlights: [
      { label: "IPL Titles", value: "6", detail: "5 as MI captain · 1 with Deccan" },
      { label: "IPL Runs", value: "7,300+", detail: "Includes 2 IPL centuries" },
      { label: "Highest Score", value: "109*", detail: "Against KKR in IPL 2012" },
      { label: "2027 Chapter", value: "Captain", detail: "Returned to lead Mumbai Indians" },
    ],
    paragraphs: [
      "Rohit Sharma's IPL journey is a story of class, leadership, consistency and an extraordinary legacy. Making his IPL debut with Deccan Chargers in 2008, Rohit quickly established himself as a talented batter with exceptional timing and effortless stroke play. He was part of the Deccan Chargers squad that lifted the IPL trophy in 2009, winning his first championship at a young age.",
      "In 2011, Mumbai Indians brought Rohit into their squad, and this decision changed the history of the franchise. In 2013, he was handed the captaincy midway through the season, and he immediately led Mumbai to their maiden IPL title. What followed was one of the greatest captaincy journeys in IPL history.",
      "Under his leadership, Mumbai Indians became a dominant force, winning five IPL championships in 2013, 2015, 2017, 2019 and 2020. His calm personality, tactical intelligence and ability to handle pressure made him one of the finest captains the tournament has ever witnessed. He also became known for delivering crucial performances when his team needed him the most.",
      "With the bat, Rohit has produced countless memorable innings. His ability to accelerate, play elegant shots and dominate world-class bowling attacks has made him one of the most successful batters in IPL history. His unbeaten 109 against Kolkata Knight Riders in 2012 remains his highest individual IPL score.",
      "In 2024, he passed the Mumbai Indians captaincy to Hardik Pandya but continued contributing as a senior batter. He remained an important part of the franchise and returned to the captaincy for IPL 2027.",
      "With over 7,300 IPL runs, two centuries and six IPL titles, including five as captain, Rohit has created an extraordinary legacy.",
      "From Hitman to Captain Fantastic, Rohit Sharma is not just an IPL legend; he is an emotion for Mumbai Indians fans.",
    ],
  },
];

function normalizeName(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

const PROFILE_BY_SLUG = new Map<string, PlayerProfile>(
  PLAYER_PROFILES.map((profile) => [profile.slug, profile]),
);

const PROFILE_BY_NAME = new Map<string, PlayerProfile>();
for (const profile of PLAYER_PROFILES) {
  PROFILE_BY_NAME.set(normalizeName(profile.name), profile);
  for (const alias of profile.aliases ?? []) {
    PROFILE_BY_NAME.set(normalizeName(alias), profile);
  }
}

export function getPlayerProfileBySlug(slug: string): PlayerProfile | undefined {
  return PROFILE_BY_SLUG.get(slug.trim().toLowerCase());
}

export function findPlayerProfileByName(name: string): PlayerProfile | undefined {
  return PROFILE_BY_NAME.get(normalizeName(name));
}

export function getPlayerProfileHref(name: string): string | undefined {
  const profile = findPlayerProfileByName(name);
  return profile ? `/players/${profile.slug}` : undefined;
}

// Headlines from public RSS feeds. The site shows only the headline, publisher
// and date, and links to the publisher for the story.
export interface NewsItem {
  title: string;
  link: string;
  source: string;
  date: Date;
}

const GOOGLE_NEWS =
  "https://news.google.com/rss/search?q=%22Warner+Beach%22+(Amanzimtoti+OR+KwaZulu-Natal+OR+Durban)&hl=en-ZA&gl=ZA&ceid=ZA:en";
const SOUTH_COAST_SUN = "https://www.citizen.co.za/south-coast-sun/feed/";

const LOCAL = /warner beach|amanzimtoti|kingsburgh|winklespruit/i;
// Matches the search but carries no news.
const SKIP_SOURCES = /accuweather|time ?out/i;

// Only good news: a headline needs a positive word and no negative one. Both
// lists match the start of a word. This is a word filter, so it can miss
// stories and can be fooled. Add words here when it does.
const GOOD =
  /\b(celebrat|win(s|ner|ners|ning)?\b|won\b|award|honou?r|recogni[sz]|achiev|success|proud|restor|revamp|upgrad|open|launch|new\b|volunteer|donat|fundrais|charit|support|help|clean(s|ed|ing)?[- ]?up|learnership|empower|conservation|sav(e|es|ed|ing)\b|community|festival|market|fun\b|enjoy|art(s|ist|ists|work)?\b|mural|lifesav|champion|school|kids|youth|photograph|shutterbug|lens|part(y|ies)\b|thank|hero|rescued|reunit)/i;
const BAD =
  /\b(dead|death|deadly|die[sd]?\b|fatal|kill|murder|attack|assault|rage|hammer|stab(s|bed|bing)?\b|shoot|shot|crime|arrest|suspect|theft|stol|steal|rob(s|bed|ber|bers|bery)?\b|hijack|drown|crash|collision|accident|injur|fire(?!work)|blaze|explo|burst|outage|disrupt|impact|vandal|warn(s|ed|ing)?\b|avoid|danger|hazard|sewage|pollut|spill|flood|storm|havoc|damage|missing|victim|police|court|protest|strike|fraud|scam|abuse|rape|violen|tragic|tragedy|mourn|loss|lose|lost|fail|shut(s|ting|down)?\b|close|ban\b|bans\b|risk|threat|urge|concern|complain|nightmare|brutal)/i;

const isGood = (item: NewsItem) => GOOD.test(item.title) && !BAD.test(item.title);

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decode(text: string) {
  return text
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1")
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, hex, code) => String.fromCodePoint(parseInt(code, hex ? 16 : 10)))
    .replace(/&([a-z]+);/gi, (match, name) => ENTITIES[name] ?? match)
    .trim();
}

function tag(xml: string, name: string) {
  const match = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  return match ? decode(match[1].trim()) : "";
}

// Returns null when the feed cannot be read, so the page can say so.
async function readFeed(url: string, fallbackSource: string): Promise<NewsItem[] | null> {
  try {
    const res = await fetch(url, { next: { revalidate: 1800 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const xml = await res.text();
    return (xml.match(/<item>[\s\S]*?<\/item>/g) ?? []).flatMap((item) => {
      const source = tag(item, "source") || fallbackSource;
      // Google News repeats the publisher at the end of each headline.
      const title = tag(item, "title").replace(` - ${source}`, "");
      const link = tag(item, "link");
      const date = new Date(tag(item, "pubDate"));
      if (!title || !link.startsWith("https://") || Number.isNaN(date.getTime())) return [];
      return [{ title, link, source, date }];
    });
  } catch {
    return null;
  }
}

const newestFirst = (a: NewsItem, b: NewsItem) => b.date.getTime() - a.date.getTime();

export async function getTownNews() {
  const items = await readFeed(GOOGLE_NEWS, "Google News");
  if (!items) return null;
  const yearAgo = Date.now() - 365 * 24 * 60 * 60 * 1000;
  return items
    .filter((i) => isGood(i) && LOCAL.test(i.title) && !SKIP_SOURCES.test(i.source) && i.date.getTime() > yearAgo)
    .sort(newestFirst)
    .slice(0, 20);
}

export async function getSouthCoastNews() {
  const items = await readFeed(SOUTH_COAST_SUN, "South Coast Sun");
  return items && items.filter(isGood).sort(newestFirst).slice(0, 10);
}

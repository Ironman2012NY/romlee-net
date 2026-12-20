import { createServerFn } from "@tanstack/react-start";
import { SITE } from "@/data/site";
import { videosByViews, shortsByViews, YOUTUBE_VIDEO_SNAPSHOT_DATE } from "@/data/youtube-order";

export type YtEntry = {
  id: string;
  title: string;
  views?: number;
  published: string;
  isShort: boolean;
  observedAt?: string;
  rounded?: boolean;
};

export type YtStats = {
  entries: YtEntry[];
  subscribers: number;
  videoCount: number;
  totalViews: number;
  joined: string | null;
  fetchedAt: string;
  channelStatsAt: string;
  live: boolean;
};

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36";

/** Public channel snapshot. These are all-time channel figures, not Studio analytics. */
export const YT_SNAPSHOT_DATE = SITE.youtube.snapshotAt;
export const YT_FLOOR = {
  subscribers: SITE.youtube.subscribersFallback,
  videoCount: SITE.youtube.videoCount,
  totalViews: SITE.youtube.viewsFallback,
  viewsById: Object.fromEntries([...videosByViews, ...shortsByViews].map(({ id, views }) => [id, views])),
};

/** Artist-confirmed YouTube Studio snapshots. Subscriber comparisons use the
 * exact counts from Studio on both dates, never the rounded public counter.
 * Views and unique viewers retain the displayed million-value precision.
 * These period figures must not be used as all-time public channel totals.
 */
export const YT_STUDIO = {
  previous: { date: "2026-12-14", subscribers: 763_513 },
  date: "2026-12-20",
  periodStart: "2025-12-19",
  periodEnd: "2026-12-18",
  subscribers: 801_578,
  views365: 25_000_000,
  // Other Studio metrics were last supplied on December 19.
  otherMetricsDate: "2026-12-19",
  otherPeriodStart: "2025-12-18",
  otherPeriodEnd: "2026-12-17",
  watchHours: 404_013.5,
  uniqueViewers: 11_400_000,
  views48: 411_939,
  top48: [
    { id: "-SXlGGOwBUg", title: "Christmas Is for Us All", views: 196_597 },
    { id: "1aqgDEC9t30", title: "Cicha Noc - Silent Night", views: 63_296 },
    { id: "reT_eWNNjW4", title: "Święta – To my jesteśmy aniołami", views: 58_030 },
  ],
} as const;

// Existing named exports remain available to other pages.
export const YT_WATCH_HOURS = YT_STUDIO.watchHours;
export const YT_STUDIO_VIEWS_365 = YT_STUDIO.views365;
export const YT_STUDIO_DATE = YT_STUDIO.periodEnd;

function validCount(n: number | undefined, fallback: number) {
  return typeof n === "number" && Number.isFinite(n) && n >= 0 ? n : fallback;
}

export function applyYoutubeFallbacks(stats: YtStats): YtStats {
  return {
    ...stats,
    subscribers: validCount(stats.subscribers, YT_FLOOR.subscribers),
    videoCount: validCount(stats.videoCount, YT_FLOOR.videoCount),
    totalViews: validCount(stats.totalViews, YT_FLOOR.totalViews),
    channelStatsAt: stats.channelStatsAt || YT_SNAPSHOT_DATE,
    entries: stats.entries.map((e) => ({
      ...e,
      views: typeof e.views === "number" && Number.isFinite(e.views) && e.views >= 0
        ? e.views : undefined,
    })),
  };
}

export function mergeYoutubeStats(prev: YtStats, next: YtStats): YtStats {
  const a = applyYoutubeFallbacks(prev);
  const b = applyYoutubeFallbacks(next);
  const byId = new Map<string, YtEntry>();
  for (const e of [...a.entries, ...b.entries]) {
    const old = byId.get(e.id);
    if (!old) {
      byId.set(e.id, e);
      continue;
    }
    const oldTime = Date.parse(old.observedAt ?? "") || 0;
    const nextTime = Date.parse(e.observedAt ?? "") || 0;
    // A dated local snapshot must not overwrite a later successful refresh.
    const newer = oldTime > nextTime ? old : e;
    const older = newer === old ? e : old;
    const viewSource = newer.views != null ? newer : older;
    byId.set(e.id, {
      ...older,
      ...newer,
      title: newer.title === newer.id ? older.title : newer.title,
      views: viewSource.views,
      rounded: viewSource.rounded,
      observedAt: viewSource.observedAt,
      published: newer.published || older.published,
      isShort: knownShortIds.has(e.id) || newer.isShort,
    });
  }
  // Keep the last dated channel snapshot if a refresh fails. Counts may decrease
  // after YouTube corrections, so never replace a fresh result with a maximum.
  const channel = b.live || Date.parse(b.channelStatsAt) >= Date.parse(a.channelStatsAt) ? b : a;
  return {
    ...b,
    subscribers: channel.subscribers,
    videoCount: channel.videoCount,
    totalViews: channel.totalViews,
    channelStatsAt: channel.channelStatsAt,
    entries: [...byId.values()],
    live: b.live,
  };
}

function parseCompactNumber(raw: string): number | null {
  const cleaned = raw.replace(/\u00a0/g, " ").trim();
  const compact = cleaned.match(/^([\d.,]+)\s*([KMBTkmbt])\b/);
  if (compact) {
    const n = Number(compact[1].replace(",", "."));
    if (!Number.isFinite(n)) return null;
    const mul: Record<string, number> = {
      k: 1_000,
      m: 1_000_000,
      b: 1_000_000_000,
      t: 1_000_000_000_000,
    };
    return Math.round(n * mul[compact[2].toLowerCase()]);
  }
  const digits = cleaned.replace(/[^\d]/g, "");
  if (!digits) return null;
  const n = Number(digits);
  return Number.isFinite(n) ? n : null;
}

function firstNumber(html: string, patterns: RegExp[]): number | null {
  for (const pat of patterns) {
    const m = html.match(pat);
    if (m?.[1]) {
      const n = parseCompactNumber(m[1]);
      if (n != null) return n;
    }
  }
  return null;
}

function decodeXml(value: string): string {
  return value.replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1")
    .replace(/&#x([0-9a-f]+);|&#(\d+);|&(amp|quot|apos|lt|gt);/gi, (match, hex, dec, named) => {
      if (hex || dec) {
        const code = parseInt(hex || dec, hex ? 16 : 10);
        return code <= 0x10ffff ? String.fromCodePoint(code) : match;
      }
      return ({ amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" } as Record<string, string>)[named.toLowerCase()] ?? match;
    });
}

const knownShortIds = new Set(shortsByViews.map(entry => entry.id));

export function parseYoutubeShortIds(html: string): Set<string> {
  return new Set([...html.matchAll(/\/shorts\/([a-zA-Z0-9_-]{11})(?=["?\/])/g)].map(match => match[1]));
}

export function parseRss(xml: string, observedAt?: string, currentShortIds = new Set<string>()): YtEntry[] {
  const entries: YtEntry[] = [];
  const blocks = xml.split("<entry>").slice(1);
  for (const block of blocks) {
    const id = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
    const title = block.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const published = block.match(/<published>([^<]+)<\/published>/)?.[1] ?? "";
    const rawViews = block.match(/views="(\d+)"/)?.[1];
    const views = rawViews == null ? undefined : Number(rawViews);
    const link = block.match(/<link rel="alternate" href="([^"]+)"/)?.[1] ?? "";
    if (!id || !title) continue;
    entries.push({
      id,
      title: decodeXml(title).trim(),
      views,
      published,
      isShort: knownShortIds.has(id) || currentShortIds.has(id) || link.includes("/shorts/"),
      observedAt,
    });
  }
  return entries;
}

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9,de;q=0.8" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

function parseJoined(html: string): string | null {
  const m =
    html.match(/"joinedDateText":\{"content":"Joined ([^"]+)"/) ??
    html.match(/Beigetreten am ([^"<]+)/);
  if (!m?.[1]) return null;
  const d = new Date(m[1]);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

export async function fetchYoutubeStats(): Promise<YtStats> {
  const fetchedAt = new Date().toISOString();
  const [rssXml, aboutHtml, shortsHtml] = await Promise.all([
    fetchText(`https://www.youtube.com/feeds/videos.xml?channel_id=${SITE.youtube.channelId}`),
    fetchText(`https://www.youtube.com/@RomLeeMusic/about`),
    fetchText(`https://www.youtube.com/@RomLeeMusic/shorts`),
  ]);

  const entries = rssXml ? parseRss(rssXml, fetchedAt, parseYoutubeShortIds(shortsHtml ?? "")) : [];
  const html = aboutHtml ?? "";

  const parsedSubscribers =
    firstNumber(html, [
      /"subscriberCountText":"([^"]+)"/,
      /"subscriberCountText":\{"simpleText":"([^"]+)"/,
      /"subscriberCountText":\{"runs":\[\{"text":"([^"]+)"/,
      /"subscriberCount":"(\d+)"/,
    ]);

  const parsedTotalViews =
    firstNumber(html, [
      /"viewCountText":"([^"]+)"/,
      /"viewCountText":\{"simpleText":"([^"]+)"/,
      /"viewCountText":\{"runs":\[\{"text":"([^"]+)"/,
    ]);

  const parsedVideoCount = firstNumber(html, [
    /"videoCountText":"([^"]+)"/,
    /"videosCountText":"([^"]+)"/,
    /"videoCountText":\{"simpleText":"([^"]+)"/,
    /"videosCountText":\{"runs":\[\{"text":"([^"]+)"/,
  ]);

  const live = parsedSubscribers != null && parsedTotalViews != null && parsedVideoCount != null;
  const subscribers = live ? parsedSubscribers : YT_FLOOR.subscribers;
  const totalViews = live ? parsedTotalViews : YT_FLOOR.totalViews;
  const videoCount = live ? parsedVideoCount : YT_FLOOR.videoCount;

  const joined = parseJoined(html) ?? "2026-07-03";

  const known = new Set(entries.map((e) => e.id));
  for (const item of [
    ...videosByViews.map(entry => ({ ...entry, isShort: false })),
    ...shortsByViews.map(entry => ({ ...entry, isShort: true })),
  ]) {
    if (!known.has(item.id)) {
      entries.push({
        id: item.id,
        title: item.title,
        views: item.views,
        published: item.published ?? "",
        isShort: item.isShort,
        observedAt: item.observedAt ?? YOUTUBE_VIDEO_SNAPSHOT_DATE,
        rounded: item.rounded,
      });
    }
  }

  return applyYoutubeFallbacks({
    entries,
    subscribers,
    videoCount,
    totalViews,
    joined,
    fetchedAt,
    channelStatsAt: live ? fetchedAt : YT_SNAPSHOT_DATE,
    live,
  });
}

export const loadYoutubeStats = createServerFn({ method: "GET" }).handler(async () => {
  return fetchYoutubeStats();
});

export function viewsFor(stats: YtStats | undefined, id: string): number | undefined {
  const live = stats?.entries.find((e) => e.id === id)?.views;
  if (live != null && Number.isFinite(live) && live >= 0) return live;
  return YT_FLOOR.viewsById[id];
}

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHead, SiteShell } from "@/components/site-shell";
import { YoutubeEmbed } from "@/components/youtube-embed";
import { useLiveYoutube } from "@/components/youtube-live-stats";
import { shortsByViews, videosByViews, YOUTUBE_VIDEO_SNAPSHOT_DATE } from "@/data/youtube-order";
import { TRACKS, displaySongTitle } from "@/data/tracks";
import { useLocale } from "@/lib/locale";
import { loadYoutubeStats, type YtStats } from "@/lib/youtube";

export const Route = createFileRoute("/videos")({
  loader: () => loadYoutubeStats(),
  staleTime: 60_000,
  component: VideosPage,
});

type CatalogClip = {
  id: string;
  title: string;
  short: boolean;
  views?: number;
  rounded?: boolean;
  published?: string;
  observedAt?: string;
};

const catalog: CatalogClip[] = [
  ...videosByViews.map(clip => ({ ...clip, short: false })),
  ...shortsByViews.map(clip => ({ ...clip, short: true })),
];

function count(value: number | undefined): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : undefined;
}

function timestamp(value?: string): number {
  const parsed = value ? Date.parse(value) : NaN;
  return Number.isFinite(parsed) ? parsed : 0;
}

function mergeCatalog(stats: YtStats): CatalogClip[] {
  const byId = new Map(catalog.map(clip => [clip.id, { ...clip }]));
  const entries: (YtStats["entries"][number] & { observedAt?: string; rounded?: boolean })[] = stats.entries;
  for (const entry of entries) {
    // Undated, ID-only entries are numeric fallbacks, not newly fetched videos.
    if (!/^[a-zA-Z0-9_-]{11}$/.test(entry.id) || !timestamp(entry.published) || entry.title === entry.id) continue;
    const previous = byId.get(entry.id);
    const observed = timestamp(entry.observedAt);
    const previousObserved = timestamp(previous?.observedAt ?? YOUTUBE_VIDEO_SNAPSHOT_DATE);
    const olderThanSnapshot = previous && observed > 0 && observed < previousObserved;
    const currentViews = olderThanSnapshot ? undefined : count(entry.views);
    const title = entry.title.trim() || previous?.title || entry.id;
    byId.set(entry.id, {
      ...previous,
      id: entry.id,
      title,
      // RSS can use a watch URL for a known Short; preserve its verified format.
      short: previous?.short === true || entry.isShort,
      views: currentViews ?? count(previous?.views),
      rounded: currentViews != null ? entry.rounded : previous?.rounded,
      published: entry.published,
      observedAt: currentViews != null ? entry.observedAt : previous?.observedAt,
    });
  }
  return [...byId.values()];
}

const english = { videos: "Videos", short: "Short", shorts: "Shorts", video: "Video", views: "views", lead: "Music videos and Shorts on YouTube", snapshot: "Catalog snapshot", mostViewed: "Most viewed", newest: "Newest", sort: "Sort by", updated: "Updated", noViews: "View count unavailable" };
const labels: Record<string, typeof english> = {
  en: english,
  de: { videos: "Videos", short: "Short", shorts: "Shorts", video: "Video", views: "Aufrufe", lead: "Musikvideos und Shorts auf YouTube", snapshot: "Katalogstand", mostViewed: "Meistgesehen", newest: "Neueste", sort: "Sortieren nach", updated: "Aktualisiert", noViews: "Aufrufzahl nicht verfügbar" },
  pl: { videos: "Filmy", short: "Short", shorts: "Shorts", video: "Film", views: "wyświetleń", lead: "Teledyski i Shorts na YouTube", snapshot: "Stan katalogu", mostViewed: "Najczęściej oglądane", newest: "Najnowsze", sort: "Sortuj według", updated: "Aktualizacja", noViews: "Liczba wyświetleń niedostępna" },
  es: { videos: "Vídeos", short: "Short", shorts: "Shorts", video: "Vídeo", views: "visualizaciones", lead: "Vídeos musicales y Shorts en YouTube", snapshot: "Fecha del catálogo", mostViewed: "Más vistos", newest: "Más recientes", sort: "Ordenar por", updated: "Actualizado", noViews: "Número de visualizaciones no disponible" },
  zh: { videos: "视频", short: "短视频", shorts: "短视频", video: "视频", views: "次观看", lead: "YouTube 音乐视频和短视频", snapshot: "目录数据日期", mostViewed: "最多观看", newest: "最新发布", sort: "排序方式", updated: "更新于", noViews: "暂无观看次数" },
  ar: { videos: "الفيديوهات", short: "فيديو قصير", shorts: "الفيديوهات القصيرة", video: "فيديو", views: "مشاهدة", lead: "الفيديوهات الموسيقية والقصيرة على YouTube", snapshot: "تاريخ الكتالوج", mostViewed: "الأكثر مشاهدة", newest: "الأحدث", sort: "الترتيب حسب", updated: "آخر تحديث", noViews: "عدد المشاهدات غير متاح" },
};

const tracksByVideo = new Map(TRACKS.map(track => [track.youtubeId, track]));

type Filter = "video" | "short";
type Sort = "views" | "newest";

function VideosPage() {
  const stats = useLiveYoutube(Route.useLoaderData());
  const locale = useLocale(state => state.locale);
  const copy = labels[locale] ?? english;
  const [filter, setFilter] = useState<Filter>("video");
  const [sort, setSort] = useState<Sort>("views");
  const ranked = mergeCatalog(stats)
    .filter(clip => clip.short === (filter === "short"))
    .sort((a, b) => {
      const byDate = timestamp(b.published) - timestamp(a.published);
      const byViews = (count(b.views) ?? -1) - (count(a.views) ?? -1);
      return sort === "newest" ? byDate || byViews : byViews || byDate;
    });

  const whole = new Intl.NumberFormat(locale);
  const compact = new Intl.NumberFormat(locale, { notation: "compact", compactDisplay: "long", maximumSignificantDigits: 3 });
  const dates = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  const date = dates.format(new Date(YOUTUBE_VIDEO_SNAPSHOT_DATE + "T00:00:00Z"));
  const tabs = [["video", copy.videos], ["short", copy.shorts]] as const;
  const channel = "https://www.youtube.com/@RomLeeMusic";
  return (
    <SiteShell>
      <PageHead kicker="YouTube" title={copy.videos} lead={copy.lead} />
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <section aria-labelledby="christmas-for-all-exclusive" className="mb-10 max-w-3xl">
          <p className="mb-2 text-sm font-medium text-accent">
            {locale === "de" ? "Empfohlenes Video" : locale === "pl" ? "Polecany teledysk" : locale === "es" ? "Vídeo recomendado" : "Featured video"}
          </p>
          <h2 id="christmas-for-all-exclusive" className="font-display text-2xl text-fg">
            Christmas for All
          </h2>
          <p className="mb-3 mt-1 text-sm text-muted">
            {locale === "de" ? "Überarbeitete Fassung · exklusiv auf romleemusic.com" : locale === "pl" ? "Nowa wersja · tylko na romleemusic.com" : locale === "es" ? "Versión revisada · exclusiva en romleemusic.com" : "Revised edition · exclusive to romleemusic.com"}
          </p>
          <video
            aria-labelledby="christmas-for-all-exclusive"
            className="aspect-video w-full rounded-lg bg-black"
            controls
            playsInline
            preload="metadata"
            poster="/videos/christmas-for-all-exclusive-poster.jpg"
            src="/videos/christmas-for-all-exclusive.mp4#t=1"
          />
        </section>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label={copy.videos}>
            {tabs.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}
                className={filter === id ? "min-h-11 rounded-md bg-accent px-4 text-sm text-accent-fg" : "min-h-11 rounded-md border border-border bg-surface px-4 text-sm text-fg"}>
                {label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-muted">
            {copy.sort}
            <select value={sort} onChange={event => setSort(event.target.value as Sort)} className="min-h-11 rounded-md border border-border bg-surface px-3 text-fg">
              <option value="views">{copy.mostViewed}</option>
              <option value="newest">{copy.newest}</option>
            </select>
          </label>
          <p className="text-xs text-muted">
            <a href={channel + (filter === "short" ? "/shorts" : "/videos")} className="underline underline-offset-4">YouTube · @RomLeeMusic</a>
            {" · "}{copy.snapshot} <time dateTime={YOUTUBE_VIDEO_SNAPSHOT_DATE}>{date}</time>
          </p>
        </div>
        <ol
          className={filter === "short" ? "grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-4" : "grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-3"}
          aria-label={filter === "short" ? copy.shorts : copy.videos}
        >
          {ranked.map(clip => {
            const track = tracksByVideo.get(clip.id);
            const title = track ? displaySongTitle(track, locale) : clip.title.split(/\s+#/)[0].trim() || clip.title;
            const views = count(clip.views);
            const observedAt = clip.observedAt && timestamp(clip.observedAt) ? clip.observedAt : undefined;
            return (
            <li key={clip.id}>
              <figure>
                <YoutubeEmbed videoId={clip.id} title={title} short={clip.short} />
                <figcaption className="mt-2 px-1 text-sm text-muted">
                  <div className="flex items-baseline justify-between gap-2">
                    <span>{clip.short ? copy.short : copy.video}</span>
                    <span className="tabular-nums" data-views={views}>{views != null ? `${(clip.rounded ? compact : whole).format(views)} ${copy.views}` : copy.noViews}</span>
                  </div>
                  {observedAt && observedAt.slice(0, 10) !== YOUTUBE_VIDEO_SNAPSHOT_DATE && (
                    <p className="mt-1 text-xs text-subtle">{copy.updated} <time dateTime={observedAt}>{dates.format(new Date(observedAt))}</time></p>
                  )}
                </figcaption>
              </figure>
            </li>
            );
          })}
        </ol>
      </div>
    </SiteShell>
  );
}

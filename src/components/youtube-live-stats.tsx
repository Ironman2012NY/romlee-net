import { youtubeLabels } from "@/data/youtube-labels";
import { SITE } from "@/data/site";
import { useEffect, useState } from "react";
import { loadYoutubeStats, mergeYoutubeStats, YT_STUDIO, type YtStats } from "@/lib/youtube";
import { cn } from "@/lib/utils";
import { useT } from "@/components/lang-switch";
import { useLocale } from "@/lib/locale";

const POLL_MS = 60_000;
const STORE_KEY = "romlee-yt-snapshot-v2";

function readStored(): YtStats | null {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as YtStats;
    return Array.isArray(value.entries)
      && typeof value.channelStatsAt === "string"
      && Number.isFinite(Date.parse(value.channelStatsAt))
      && [value.subscribers, value.totalViews, value.videoCount].every(Number.isFinite)
      ? value : null;
  } catch {
    return null;
  }
}

function writeStored(stats: YtStats) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(stats));
  } catch {
    /* Storage is optional; the current server snapshot still works. */
  }
}

export function useLiveYoutube(initial: YtStats): YtStats {
  const [stats, setStats] = useState(initial);

  useEffect(() => {
    const stored = readStored();
    setStats((prev) => mergeYoutubeStats(stored ?? prev, initial));
  }, [initial]);

  useEffect(() => {
    let cancelled = false;
    const refresh = async () => {
      try {
        const next = await loadYoutubeStats();
        if (cancelled) return;
        setStats((prev) => {
          const merged = mergeYoutubeStats(prev, next);
          writeStored(merged);
          return merged;
        });
      } catch {
        // A failed refresh must not leave a stale snapshot marked as live.
        if (!cancelled) setStats((prev) => ({ ...prev, live: false }));
      }
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    const id = window.setInterval(refresh, POLL_MS);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return stats;
}

function MetricRow({ items, primary = false }: {
  items: { label: string; value: string }[];
  primary?: boolean;
}) {
  return (
    <dl className="mt-4 grid gap-x-4 gap-y-3 sm:grid-cols-3">
      {items.map(({ label, value }) => (
        <div key={label} className="flex min-w-0 items-center justify-between gap-2 sm:flex-col-reverse sm:items-start sm:gap-1">
          <dt className="text-sm leading-snug text-muted">{label}</dt>
          <dd className={cn("shrink-0 font-sans font-semibold leading-tight tracking-tight tabular-nums text-fg",
            primary ? "text-[1.4rem] sm:text-[clamp(1.7rem,3vw,2.4rem)]" : "text-[1.2rem] sm:text-[1.5rem]")}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function YoutubeLiveStats({
  stats,
  variant = "hero",
}: {
  stats: YtStats;
  variant?: "hero" | "panel" | "summary";
}) {
  const copy = useT();
  const locale = useLocale((s) => s.locale);
  const text = youtubeLabels[locale];
  const number = new Intl.NumberFormat(locale);
  const compact = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 });
  const calendar = new Intl.DateTimeFormat(locale, {
    day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Berlin",
  });
  const period = (start: string, end: string) => calendar.formatRange(new Date(start), new Date(end)).replace(/\s+/g, " ");
  const { previous, subscribers, date, views365, periodStart, periodEnd } = YT_STUDIO;
  const gain = subscribers - previous.subscribers;
  const growth = new Intl.NumberFormat(locale, {
    style: "percent", maximumFractionDigits: 2, signDisplay: "exceptZero",
  }).format(gain / previous.subscribers);
  const signed = new Intl.NumberFormat(locale, { signDisplay: "exceptZero" });
  const rounded = `${text.subscribers} (${text.rounded})`;
  const studioDate = calendar.format(new Date(date));

  if (variant === "summary") {
    return <>
      {number.format(stats.subscribers)} {rounded}
      <span className="mt-1 block">{compact.format(views365)} {text.views} · {copy.views365}</span>
      <span className="block text-xs">{period(periodStart, periodEnd)}</span>
    </>;
  }

  return (
    <section id="youtube" aria-label="YouTube" className={cn(
      "scroll-mt-24 rounded-2xl border border-border p-5 sm:p-7",
      variant === "panel" ? "bg-surface" : "bg-bg/90 backdrop-blur-sm",
    )}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <a href={SITE.youtube.url} className="text-sm font-semibold tracking-wide text-fg hover:underline">
          YouTube · <bdi>{SITE.youtube.handle}</bdi>
        </a>
        <p className="text-xs text-muted">
          {stats.live ? copy.liveFrom : text.saved} · <time dateTime={stats.channelStatsAt}>{calendar.format(new Date(stats.channelStatsAt))}</time>
        </p>
      </div>
      <MetricRow primary items={[
        { value: number.format(stats.subscribers), label: rounded },
        { value: number.format(stats.totalViews), label: copy.viewsTotal },
        { value: number.format(stats.videoCount), label: copy.videos },
      ]} />

      <div className="mt-5 border-t border-border pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 className="font-sans text-sm font-semibold text-fg">YouTube Studio</h2>
          <time className="text-xs text-muted" dateTime={date}>{studioDate}</time>
        </div>
        <div className="mt-4 grid items-start gap-5 md:grid-cols-3">
          <div className="md:col-span-2">
            <h3 className="font-sans text-sm font-medium text-muted">
              {text.growth} · {period(previous.date, date)}
            </h3>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-5 gap-y-1 tabular-nums">
              <p dir="ltr" className="text-[clamp(1.35rem,3vw,2rem)] font-semibold tracking-tight text-fg">
                {number.format(previous.subscribers)} <span className="text-accent">→</span> {number.format(subscribers)}
              </p>
              <p dir="ltr" className="text-base font-semibold text-[#f1ad8a]">
                {signed.format(gain)} ({growth})
              </p>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted">{text.recent} · {calendar.format(new Date(YT_STUDIO.otherMetricsDate))}</p>
            <p className="mt-1 text-[clamp(1.35rem,3vw,2rem)] font-semibold tracking-tight tabular-nums text-fg">
              {number.format(YT_STUDIO.views48)}
            </p>
          </div>
        </div>
        <details className="mt-1 text-sm">
          <summary className="w-fit cursor-pointer py-2 text-muted hover:text-fg">
            {copy.mostViewed} · {text.recent} · {calendar.format(new Date(YT_STUDIO.otherMetricsDate))}
          </summary>
          <ol className="mt-1 space-y-1">
            {YT_STUDIO.top48.map(({ id, title, views }, index) => (
              <li key={id} className="flex items-center gap-3 border-t border-border py-2">
                <span className="text-xs tabular-nums text-muted">{index + 1}</span>
                <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer"
                  className="grow text-fg underline-offset-4 hover:underline"><bdi>{title}</bdi></a>
                <span className="tabular-nums text-fg">{number.format(views)}</span>
              </li>
            ))}
          </ol>
        </details>
        <h3 className="mt-3 border-t border-border pt-4 font-sans text-sm font-medium text-muted">
          {copy.views365} · {period(periodStart, periodEnd)}
        </h3>
        <MetricRow items={[
          { value: compact.format(views365), label: text.views },
        ]} />
        <h3 className="mt-3 font-sans text-sm font-medium text-muted">
          {copy.views365} · {period(YT_STUDIO.otherPeriodStart, YT_STUDIO.otherPeriodEnd)}
        </h3>
        <MetricRow items={[
          { value: number.format(YT_STUDIO.watchHours), label: text.hours },
          { value: compact.format(YT_STUDIO.uniqueViewers), label: text.viewers },
        ]} />
      </div>
    </section>
  );
}

import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { usePageLocale, useT } from "@/components/lang-switch";
import { homeCopy } from "@/data/home-copy";
import { SITE } from "@/data/site";
import { useConsent } from "@/lib/consent";
import { useHydrated } from "@/lib/use-hydrated";
import type { dance } from "@/data/featured-video";

export function FeaturedVideo({ song }: { song: typeof dance }) {
  const locale = usePageLocale();
  const copy = useT();
  const hydrated = useHydrated();
  const youtube = useConsent((s) => s.youtube);
  const [playing, setPlaying] = useState(false);
  const story = song.copy[locale as keyof typeof song.copy] ?? song.copy.en;
  const title = `${song.title} · Rom Lee`;
  const start = () => {
    const consent = useConsent.getState();
    if (!consent.youtube) consent.setMedia(true, consent.spotify);
    setPlaying(true);
  };

  return (
    <section id={song.slug} aria-labelledby={song.slug + "-title"}
      className="relative isolate overflow-hidden border-b border-border bg-bg">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_38%,#522e20_0%,#181922_44%,#070c14_79%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-x-10 gap-y-5 px-4 pb-8 pt-32 sm:px-6 sm:pb-12 sm:pt-44 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.42fr)] lg:pb-14 lg:pt-48">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.16em] text-[#ecc28b]">
            <span className="h-px w-8 bg-current" aria-hidden="true" />Rom Lee · {locale === "pl" ? "Teledysk" : locale === "de" ? "Musikvideo" : locale === "es" ? "Videoclip" : "Music video"}
          </p>
          <h1 id={song.slug + "-title"} lang={song.lang} dir="ltr" translate="no"
            className="mt-2 text-balance font-display text-[clamp(2.6rem,12vw,4.2rem)] font-medium leading-[0.97] tracking-tight text-[#fff6e6] lg:text-[clamp(4.5rem,7.2vw,5.6rem)]">
            {song.title}
          </h1>
          <p className="mt-4 hidden max-w-xl text-lg leading-relaxed text-fg lg:block">{story.lead}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 lg:mt-6">
            <a href={SITE.spotify.url} target="_blank" rel="noopener noreferrer" data-listen="spotify"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1ed760] px-6 py-3 text-base font-semibold text-black transition-colors hover:bg-[#47e77f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              {homeCopy(locale).listenSpotify}
            </a>
            <Link to="/videos" search={{ lang: locale }}
              className="inline-flex min-h-11 items-center text-sm font-medium text-fg underline-offset-4 hover:underline">
              {copy.watchVideos}
            </Link>
          </div>
        </div>
        <figure data-film={song.id} className="min-w-0">
          <div className="relative aspect-video overflow-hidden rounded-xl border border-white/15 bg-black shadow-xl">
            {playing && youtube ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${song.id}?autoplay=1&rel=0&playsinline=1&hl=${locale}`}
                title={title} allow="autoplay; encrypted-media; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="absolute inset-0 size-full"
              />
            ) : (
              <button data-listen="youtube" type="button" onClick={start}
                aria-label={`${copy.loadYoutube} · ${title}`}
                className="group absolute inset-0 size-full overflow-hidden text-start focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
                <img src={`/api/yt-thumb/${song.id}`} width="1280" height="720" alt={title} fetchPriority="high"
                  onError={e => { if (e.currentTarget.getAttribute("src") !== "/og.jpg") e.currentTarget.src = "/og.jpg"; }}
                  className="absolute inset-0 size-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                <span className="absolute inset-x-4 bottom-4 flex items-center gap-3 text-white sm:inset-x-6 sm:bottom-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#fff4dd] text-bg transition-colors group-hover:bg-white sm:size-14">
                    <Play aria-hidden="true" className="ms-0.5 size-5 fill-current sm:size-6" />
                  </span>
                  <span className="text-sm font-semibold sm:text-base">{hydrated && youtube ? song.title : copy.loadYoutube}</span>
                  {song.duration && <span className="ms-auto text-sm tabular-nums" dir="ltr">{song.duration}</span>}
                </span>
              </button>
            )}
          </div>
          <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm leading-relaxed text-muted">
            {(!hydrated || !youtube) && <span>{copy.loadYoutubeHint}</span>}
            <a href={`https://www.youtube.com/watch?v=${song.id}`} target="_blank" rel="noopener noreferrer"
              className="ms-auto inline-flex items-center py-1 text-fg underline-offset-4 hover:underline">{story.watch}</a>
          </figcaption>
        </figure>
        <p className="text-base leading-relaxed text-fg lg:hidden">{story.lead}</p>
      </div>
    </section>
  );
}

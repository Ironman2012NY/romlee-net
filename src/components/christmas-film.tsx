import { Fragment, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { christmasFilm as film, christmasGreeting, wishes } from "@/data/christmas-film";
import { useLocale } from "@/lib/locale";
import { useConsent } from "@/lib/consent";
import { useHydrated } from "@/lib/use-hydrated";
import { useT } from "@/components/lang-switch";

export function ChristmasFilmPlayer() {
  const locale = useLocale((s) => s.locale);
  const copy = useT();
  const hydrated = useHydrated();
  const youtube = useConsent((s) => s.youtube);
  const [playing, setPlaying] = useState(false);
  const title = `${film.title} (${film.version})`;
  const start = () => {
    const consent = useConsent.getState();
    if (!consent.youtube) consent.setMedia(true, consent.spotify);
    setPlaying(true);
  };
  return (
    <figure data-film={film.id} className="min-w-0">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-white/15 bg-black shadow-xl">
        {playing && youtube ? (
          <iframe
            src={`${film.embed}?autoplay=1&rel=0&playsinline=1&hl=${locale}`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button type="button" className="group absolute inset-0 size-full overflow-hidden text-start focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white" onClick={start}
            aria-label={`${copy.loadYoutube} · ${title}`}>
            <img src={film.cover} width="1280" height="720" alt={title} fetchPriority="high"
              className="absolute inset-0 size-full scale-[1.076] object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
            <span className="absolute inset-x-4 bottom-4 flex items-center gap-3 text-white sm:inset-x-6 sm:bottom-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#fff4dd] text-bg transition-colors group-hover:bg-white sm:size-14">
                <Play aria-hidden="true" className="ms-0.5 size-5 fill-current sm:size-6" />
              </span>
              <span className="text-sm font-semibold sm:text-base">{hydrated && youtube ? film.title : copy.loadYoutube}</span>
              <span className="ms-auto text-sm tabular-nums" dir="ltr">4:21</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs leading-relaxed text-muted">
        {(!hydrated || !youtube) && <span>{copy.loadYoutubeHint}</span>}
        <a href={film.watch} target="_blank" rel="noopener noreferrer"
          className="ms-auto inline-flex items-center gap-1 py-1 text-fg underline-offset-4 hover:underline">
          {christmasGreeting(locale).watch} <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      </figcaption>
    </figure>
  );
}

export function ChristmasFeature() {
  const locale = useLocale((s) => s.locale);
  const story = christmasGreeting(locale);
  const copy = useT();
  return (
    <section aria-labelledby="christmas-film" className="relative isolate overflow-hidden border-b border-border bg-bg">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_38%,#522e20_0%,#181922_44%,#070c14_79%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-x-10 gap-y-5 px-4 pb-8 pt-32 sm:px-6 sm:pb-12 sm:pt-40 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.42fr)] lg:gap-y-6 lg:pb-14 lg:pt-44">
        <div className="min-w-0 lg:self-end">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.17em] text-[#ecc28b]">
            <span className="h-px w-8 bg-current" aria-hidden="true" />Rom Lee · {film.version}
          </p>
          <h1 id="christmas-film" lang="en" dir="ltr" className="mt-3 text-balance font-display text-[clamp(2.6rem,9vw,4.2rem)] font-medium leading-[0.97] tracking-tight text-[#fff6e6] lg:text-[clamp(4.7rem,7.2vw,5.6rem)]">
            Christmas <span className="lg:block">Is for Us All</span>
          </h1>
          <p className="mt-4 text-sm tracking-wide text-[#ead7bb]" dir="ltr">{film.languages}</p>
        </div>
        <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <ChristmasFilmPlayer />
        </div>
        <div className="lg:self-start">
          <p className="max-w-xl text-lg leading-relaxed text-fg">{story.greeting}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/blog/$slug" params={{ slug: film.slug }} search={locale === "en" ? undefined : { lang: locale }}
              className="inline-flex min-h-11 items-center gap-3 rounded-md bg-[#f7e3c3] px-4 py-2 text-sm font-semibold text-bg transition-colors hover:bg-white">
              {story.read} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link to="/videos" search={locale === "en" ? undefined : { lang: locale }} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-fg underline-offset-4 hover:underline">
              {copy.watchVideos}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChristmasLetter({ paragraphs }: { paragraphs: string[] }) {
  const locale = useLocale((s) => s.locale);
  const story = christmasGreeting(locale);
  return (
    <div className="mt-8 space-y-5 text-base leading-[1.75] text-fg/90">
      {paragraphs.map((text, index) => (
        <Fragment key={text}>
          {index === 3 && (
            <h2 className="pt-4 font-display text-2xl leading-tight tracking-tight text-[#ecc28b]">{story.count}</h2>
          )}
          <p>{text}</p>
        </Fragment>
      ))}
      <div className="mt-9 space-y-2 border-s-2 border-[#ecc28b] ps-5 text-fg">
        {wishes.map((wish) => <p lang={wish.lang} dir="ltr" key={wish.lang}>{wish.text}</p>)}
      </div>
      <p className="font-display text-2xl leading-none text-[#ecc28b]">Rom Lee <span className="font-sans text-sm font-normal text-muted">· Rom Lee Music</span></p>
    </div>
  );
}

export function ChristmasFilmSection() {
  const locale = useLocale((s) => s.locale);
  return (
    <section className="mb-12 max-w-3xl">
      <h2 className="font-display text-2xl leading-tight text-fg" lang="en">{film.title} · {film.version}</h2>
      <p className="mb-5 mt-2 text-sm text-[#ead7bb]" dir="ltr">{film.languages}</p>
      <ChristmasFilmPlayer />
      <Link to="/blog/$slug" params={{ slug: film.slug }} search={locale === "en" ? undefined : { lang: locale }}
        className="mt-4 inline-flex min-h-11 items-center gap-2 text-[#ecc28b] underline underline-offset-4">
        {christmasGreeting(locale).read} <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}

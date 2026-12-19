import { useEffect } from "react";
import { HospiceAppeal, HospiceLanguages } from "@/components/hospice-appeal";
import { hospiceLanguage, hospiceLanguages, hospiceSlug, hospiceStory, hospiceUrl } from "@/data/hospices";
import { ChristmasFilmPlayer, ChristmasLetter } from "@/components/christmas-film";
import { christmasFilm, christmasVideoSchema } from "@/data/christmas-film";
import { christmasCopy, danceClips } from "@/data/christmas";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getPost, localizePost } from "@/data/blog";
import { SITE } from "@/data/site";
import { SiteShell } from "@/components/site-shell";
import { WaterSeo, WATER_SEO } from "@/components/water-seo";
import { YoutubeEmbed } from "@/components/youtube-embed";
import { usePageLocale, useT } from "@/components/lang-switch";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, match }) => {
    if (params.slug === hospiceSlug) {
      const language = hospiceLanguage((match?.search as { lang?: unknown })?.lang);
      const story = hospiceStory[language];
      const origin = "https://www.romleemusic.com";
      return {
        meta: [
          { title: `${story.title} | Rom Lee Music` },
          { name: "description", content: story.excerpt },
        ],
        links: [
          { rel: "canonical", href: origin + hospiceUrl(language) },
          ...hospiceLanguages.map((lang) => ({
            rel: "alternate", hrefLang: lang, href: origin + hospiceUrl(lang),
          })),
          { rel: "alternate", hrefLang: "x-default", href: `${origin}/blog/${hospiceSlug}` },
        ],
      };
    }
    if (params.slug === christmasFilm.slug) {
      return {
        meta: [
          { title: "Christmas Is for Us All (Cinematic Version) | Rom Lee Music" },
          { name: "description", content: christmasFilm.description },
          { "script:ld+json": { "@context": "https://schema.org", ...christmasVideoSchema } },
        ],
        links: [{ rel: "canonical", href: `https://www.romleemusic.com/blog/${christmasFilm.slug}` }],
      };
    }
    if (params.slug !== "water-keep-it-for-tomorrow") return {};
    return {
      meta: [
        { title: WATER_SEO.title },
        { name: "description", content: WATER_SEO.description },
        { name: "keywords", content: WATER_SEO.keywords },
      ],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post: raw } = Route.useLoaderData();
  const locale = usePageLocale();
  const copy = useT();
  const post = localizePost(raw, locale);
  const hospice = post.slug === hospiceSlug;
  const articleLang = hospiceLanguage(locale);
  const isGreeting = post.slug === christmasFilm.slug;

  useEffect(() => {
    if (hospice) document.title = `${post.title} | Rom Lee Music`;
  }, [hospice, post.title]);

  return (
    <SiteShell>
      {post.slug === "water-keep-it-for-tomorrow" ? <WaterSeo /> : null}
      <article lang={hospice ? articleLang : undefined} dir={hospice ? (articleLang === "ar" ? "rtl" : "ltr") : undefined} className="mx-auto max-w-3xl px-4 pb-20 pt-32 sm:px-6 sm:pt-44">
        <Link
          to="/blog"
          search={{ lang: locale }}
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg"
        >
          <ArrowLeft className="size-4 rtl:rotate-180" />
          {copy.backToPosts}
        </Link>
        {hospice && <HospiceLanguages lang={articleLang} />}
        <p className="mt-8 text-xs uppercase tracking-[0.18em] text-accent">{post.dateLabel}</p>
        <h1 className="mt-3 font-display text-3xl leading-tight tracking-tight text-fg sm:text-5xl">
          {post.title}
        </h1>
        {post.subtitle ? (
          <p className="mt-4 font-display text-xl tracking-tight text-accent sm:text-2xl">{post.subtitle}</p>
        ) : null}
        {!hospice && post.cover && (!post.youtubeId || post.slug === "stand-up-for-peace") ? (
          <div className="mt-10 flex justify-center">
            {post.slug === "warum-deutsch-polnisch" ? (
              <a
                href="https://www.hospicjumtischnera.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full max-w-xl"
              >
                <img
                  src={post.cover}
                  alt={SITE.hospice.name}
                  className="w-full rounded-2xl object-contain"
                />
              </a>
            ) : post.slug === "musik-puls-herz-sport" ? (
              <a
                href="https://pubmed.ncbi.nlm.nih.gov/28116463/"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <img
                  src={post.cover}
                  alt="PubMed: Music, pulse, heart and sport"
                  className="w-full rounded-xl border border-border object-contain"
                />
              </a>
            ) : (
              <img
                src={post.cover}
                alt=""
                className={
                  post.coverContain
                    ? "max-h-72 w-auto max-w-full object-contain"
                    : "aspect-[16/9] w-full rounded-xl object-cover"
                }
              />
            )}
          </div>
        ) : null}
        {post.coverCaption &&
        (post.slug === "first-love" || post.slug === "stand-up-for-peace" || !post.youtubeId) ? (
          <p
            className={
              post.slug === "first-love" || post.slug === "stand-up-for-peace"
                ? "mt-4 text-base leading-relaxed text-muted"
                : "mt-3 text-center text-sm italic text-subtle"
            }
          >
            {post.coverCaption}
          </p>
        ) : null}
        {isGreeting ? (
          <div className="mt-5">
            <p className="mb-4 text-base text-[#ecc28b]" lang="en">{christmasFilm.title} · {christmasFilm.version}</p>
            <ChristmasFilmPlayer />
          </div>
        ) : post.youtubeId ? (
          <div className="mt-10">
            <YoutubeEmbed videoId={post.youtubeId} title={post.title} />
          </div>
        ) : null}
        {isGreeting ? <ChristmasLetter paragraphs={post.paragraphs} /> : post.paragraphs.length ? (
          <div className="mt-10 space-y-5 text-base leading-relaxed text-muted">
            {post.paragraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
          </div>
        ) : null}
        {hospice && <HospiceAppeal lang={articleLang} />}
        {post.slug === "christmas-dance" && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {danceClips.filter(clip => clip.id !== post.youtubeId).map(clip => (
              <YoutubeEmbed key={clip.id} videoId={clip.id} title={clip.title} short={clip.id === "kwd6l5JNUZc"} />
            ))}
          </div>
        )}
        {post.slug === "christmas-for-all" && (
          <div className="mx-auto mt-8 max-w-xs"><YoutubeEmbed videoId="nxBdygnv93Y" title="Christmas Is For All (Short)" short /></div>
        )}
        {post.extra?.map((block, index) => (
          <section key={`${index}-${block.heading}`} className="mt-10">
            <h2 className="font-display text-2xl text-fg">{block.heading}</h2>
            <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-muted">{block.body}</p>
          </section>
        ))}
        {["warum-deutsch-polnisch", "weihnachten-wir-sind-die-engel"].includes(post.slug) && (
          <Link to="/blog/$slug" params={{ slug: hospiceSlug }} search={{ lang: articleLang }}
            className="mt-10 inline-flex min-h-11 items-center text-[#ecc28b] underline underline-offset-4">
            {hospiceStory[articleLang].title}
          </Link>
        )}
        {[christmasFilm.slug, "christmas-for-all", "christmas-dance", "weihnachten-wir-sind-die-engel"].includes(post.slug) && (
          <Link to="/weihnachten" search={{ lang: locale }} className="mt-10 inline-flex min-h-11 items-center text-[#ecc28b] underline underline-offset-4">{christmasCopy(locale).title}</Link>
        )}
        {post.slug === "musik-puls-herz-sport" ? (
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={SITE.pdf}
              className="inline-flex min-h-11 items-center text-sm text-fg underline underline-offset-4"
            >
              {copy.readPdf}
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/28116463/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm text-fg underline underline-offset-4"
            >
              PubMed
            </a>
          </div>
        ) : null}
      </article>
    </SiteShell>
  );
}

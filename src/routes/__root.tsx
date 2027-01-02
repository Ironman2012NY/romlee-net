import { hospiceLanguage, hospiceSlug, hospiceStory, hospiceUrl } from "@/data/hospices";
import { usePageLocale } from "@/components/lang-switch";
import { RTL_LOCALES } from "@/lib/locale";
import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { dance } from "@/data/featured-video";
import { christmasFilm } from "@/data/christmas-film";
import { SITE } from "@/data/site";
import appCss from "../styles.css?url";

const APP_NAME = "Rom Lee Music";
const base = "https://www.romleemusic.com";

function ShareMeta() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const article = path === `/blog/${christmasFilm.slug}`;
  const hospice = path === `/blog/${hospiceSlug}`;
  const locale = usePageLocale();
  const language = hospiceLanguage(locale);
  const home = path === "/";
  const lead = (dance.copy[locale as keyof typeof dance.copy] ?? dance.copy.en).lead;
  const story = hospiceStory[language];
  const featured = article || home || path === "/weihnachten";
  const image = home ? base + "/api/yt-thumb/" + dance.id : featured ? base + christmasFilm.cover : hospice ? base + "/og.jpg" : SITE.shareImage;
  const title = home ? dance.title + " | Rom Lee Music" : hospice ? `${story.title} | Rom Lee Music` : featured ? `${christmasFilm.title} · ${christmasFilm.version} | Rom Lee Music` : SITE.shareText;
  const description = home ? lead : hospice ? story.excerpt : featured ? christmasFilm.description : SITE.shareText;
  return (
    <>
      <meta property="og:title" content={title} data-page-card={featured || hospice ? "featured" : undefined} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={article || hospice ? "article" : "website"} />
      <meta property="og:url" content={base + (hospice ? hospiceUrl(language) : path)} />
      <meta property="og:site_name" content={APP_NAME} />
      <meta property="og:image" content={image} />
      <meta property="og:image:secure_url" content={image} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content={featured ? "1280" : "1200"} />
      <meta property="og:image:height" content={featured ? "720" : "630"} />
      <meta property="og:image:alt" content={featured ? title : "Sonnenuntergang Portocolom — Rom Lee Music"} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <link rel="image_src" href={image} />
    </>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Rom Lee Music (także Leszek) — Lieder von Liebe, Hoffnung, Heimat und Frieden. Prof. Dr. Roman Leischik. Hagen / Portocolom.",
      },
      { name: "theme-color", content: "#c45a18" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  const lang = usePageLocale();
  return (
    <html lang={lang} dir={RTL_LOCALES.includes(lang) ? "rtl" : "ltr"} className="antialiased" suppressHydrationWarning>
      <head>
        <ShareMeta />
        <HeadContent />
      </head>
      <body className="bg-bg text-fg">
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}

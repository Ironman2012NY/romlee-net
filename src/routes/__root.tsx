import { hospiceSlug } from "@/data/hospices";
import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { christmasFilm } from "@/data/christmas-film";
import { SITE } from "@/data/site";
import appCss from "../styles.css?url";

const APP_NAME = "Rom Lee Music";
const base = "https://www.romleemusic.com";

function ShareMeta() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const article = path === `/blog/${christmasFilm.slug}`;
  const hospice = path === `/blog/${hospiceSlug}`;
  const featured = article || path === "/" || path === "/weihnachten";
  const image = featured ? base + christmasFilm.cover : SITE.shareImage;
  const title = hospice ? "Musik für das Leben · Muzyka dla życia | Rom Lee Music" : featured ? `${christmasFilm.title} · ${christmasFilm.version} | Rom Lee Music` : SITE.shareText;
  const description = hospice ? "Krakau und Gliwice · Kraków i Gliwice – Hilfe für zwei Hospize · Pomoc dla dwóch hospicjów" : featured ? christmasFilm.description : SITE.shareText;
  return (
    <>
      <meta property="og:title" content={title} data-page-card={featured ? "featured" : undefined} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={article || hospice ? "article" : "website"} />
      <meta property="og:url" content={base + path} />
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
  component: () => (
    <html lang="en" translate="no" className="antialiased notranslate" suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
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
  ),
});

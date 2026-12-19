import { useState } from "react";
import { Check, Copy, Heart } from "lucide-react";
import { donationAccounts, hospiceSlug, hospiceStory } from "@/data/hospices";

type ArticleLang = keyof typeof hospiceStory;

export function HospiceLanguages({ lang }: { lang: ArticleLang }) {
  return (
    <nav aria-label="Deutsch · Polski" className="mt-7 flex flex-wrap gap-2" dir="ltr">
      {(["de", "pl"] as const).map((code) => (
        <a
          key={code}
          lang={code}
          hrefLang={code}
          href={`/blog/${hospiceSlug}?lang=${code}`}
          aria-current={lang === code ? "page" : undefined}
          className={`inline-flex min-h-11 items-center rounded-full border px-5 text-sm ${lang === code ? "border-accent bg-accent text-accent-fg" : "border-border-strong text-fg hover:border-accent"}`}
        >
          {code === "pl" ? "Polski" : "Deutsch"}
        </a>
      ))}
    </nav>
  );
}

function DonationAccount({ account, lang }: {
  account: (typeof donationAccounts)[number];
  lang: ArticleLang;
}) {
  const t = hospiceStory[lang];
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  async function copyIban() {
    try {
      await navigator.clipboard.writeText(account.iban.replace(/\s/g, ""));
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("manual");
    }
  }

  return (
    <section className="min-w-0 rounded-2xl border border-border bg-elevated p-5 sm:p-7">
      <h3 className="flex items-center gap-3 font-display text-2xl text-fg">
        <Heart aria-hidden="true" className="size-5 fill-current text-accent" />
        {lang === "de" && account.city === "Kraków" ? "Krakau" : account.city}
      </h3>
      <p className="mt-2 text-base text-fg" lang="pl">{account.name}</p>
      <dl className="mt-5 grid min-w-0 grid-cols-1 gap-y-1 text-sm leading-relaxed sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-y-3">
        <dt className="text-muted">{t.recipient}</dt>
        <dd className="mb-2 text-fg sm:mb-0" lang="pl">{account.recipient}</dd>
        <dt className="text-muted">{t.address}</dt>
        <dd className="mb-2 text-fg sm:mb-0">{account.address}, {t.country}</dd>
        <dt className="text-muted">Bank</dt>
        <dd className="mb-2 text-fg sm:mb-0" lang="pl">{account.bank}</dd>
        <dt className="text-muted">IBAN</dt>
        <dd className="min-w-0">
          <span dir="ltr" className="select-all font-mono text-base font-semibold leading-relaxed text-fg">{account.iban}</span>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={copyIban} className="inline-flex min-h-11 items-center gap-2 text-accent hover:underline">
              {status === "copied" ? <Check className="size-4" /> : <Copy className="size-4" />}
              <span aria-live="polite">{status === "copied" ? t.copied : t.copy}</span>
              <span className="sr-only"> {account.city}</span>
            </button>
            {status === "manual" && <span role="status" className="text-muted">{t.manual}</span>}
          </div>
        </dd>
        <dt className="text-muted">BIC / SWIFT</dt>
        <dd className="mb-2 font-mono text-fg sm:mb-0">{account.bic}</dd>
        <dt className="text-muted">KRS</dt>
        <dd className="font-mono text-fg">{account.krs}</dd>
      </dl>
      <a href={account.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm text-fg underline underline-offset-4">
        {t.official} <span className="sr-only">{account.city}</span>
      </a>
    </section>
  );
}

export function HospiceAppeal({ lang }: { lang: ArticleLang }) {
  const t = hospiceStory[lang];
  return (
    <>
      <section className="mt-9 space-y-4 border-l-2 border-accent pl-5 text-base leading-relaxed text-muted">
        <h2 className="font-display text-2xl leading-tight text-fg sm:text-3xl">{t.focus}</h2>
        <p>{t.appeal}</p>
        <p>{t.invitation}</p>
        <a href="#spenden" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">{t.accounts}</a>
      </section>
      <p className="mt-10 font-display text-2xl leading-snug text-fg">{t.closing}</p>
      <p className="mt-3 text-sm text-muted">Roman Leischik · Rom Lee Music</p>
      <section id="spenden" className="mt-12 scroll-mt-32 border-t border-border pt-9 sm:scroll-mt-44">
        <h2 className="font-display text-3xl tracking-tight text-fg">{t.accounts}</h2>
        <p className="mt-4 text-base leading-relaxed text-muted">{t.note}</p>
        <a href={donationAccounts[0].url} target="_blank" rel="noopener noreferrer" className="my-2 inline-flex min-h-11 items-center text-accent underline underline-offset-4">{t.contact}</a>
        <div className="mt-3 grid grid-cols-1 gap-5">
          {donationAccounts.map((account) => <DonationAccount key={account.city} lang={lang} account={account} />)}
        </div>
      </section>
    </>
  );
}

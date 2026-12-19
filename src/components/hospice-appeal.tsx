import { useState } from "react";
import { Check, Copy, Heart } from "lucide-react";
import { donationAccounts, hospiceLanguages, hospiceStory, hospiceUrl, type HospiceLanguage } from "@/data/hospices";
import { LOCALE_NAME } from "@/lib/locale";

export function HospiceLanguages({ lang }: { lang: HospiceLanguage }) {
  return (
    <nav aria-label={hospiceStory[lang].language} className="mt-7 flex flex-wrap gap-2" translate="no">
      {hospiceLanguages.map((code) => (
        <a
          key={code}
          lang={code}
          hrefLang={code}
          dir={code === "ar" ? "rtl" : "ltr"}
          href={hospiceUrl(code)}
          aria-current={lang === code ? "page" : undefined}
          className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm ${lang === code ? "border-accent bg-accent text-accent-fg" : "border-border-strong text-fg hover:border-accent"}`}
        >
          {LOCALE_NAME[code]}
        </a>
      ))}
    </nav>
  );
}

function DonationAccount({ account, lang }: {
  account: (typeof donationAccounts)[number];
  lang: HospiceLanguage;
}) {
  const t = hospiceStory[lang];
  const city = account.city === "Kraków" ? t.krakow : t.gliwice;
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
    <section className="min-w-0 [overflow-wrap:anywhere] rounded-2xl border border-border bg-elevated p-5 sm:p-7">
      <h3 className="flex items-center gap-3 font-display text-2xl text-fg">
        <Heart aria-hidden="true" className="size-5 fill-current text-accent" />
        {city}
      </h3>
      <p className="mt-2 text-base text-fg" lang="pl" dir="ltr" translate="no">{account.name}</p>
      <dl className="mt-5 grid min-w-0 grid-cols-1 gap-y-1 text-sm leading-relaxed sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-y-3">
        <dt className="text-muted">{t.recipient}</dt>
        <dd className="mb-2 text-fg sm:mb-0" lang="pl" dir="ltr" translate="no">{account.recipient}</dd>
        <dt className="text-muted">{t.address}</dt>
        <dd className="mb-2 text-fg sm:mb-0" dir="ltr" translate="no"><bdi lang="pl">{account.address}</bdi>, <bdi>{t.country}</bdi></dd>
        <dt className="text-muted">{t.bank}</dt>
        <dd className="mb-2 text-fg sm:mb-0" lang="pl" dir="ltr" translate="no">{account.bank}</dd>
        <dt className="text-muted" translate="no">IBAN</dt>
        <dd className="min-w-0">
          <span dir="ltr" translate="no" className="block select-all font-mono text-base font-semibold leading-relaxed text-fg">{account.iban}</span>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={copyIban} className="inline-flex min-h-11 items-center gap-2 text-accent hover:underline">
              {status === "copied" ? <Check className="size-4" /> : <Copy className="size-4" />}
              <span aria-live="polite">{status === "copied" ? t.copied : t.copy}</span>
              <span className="sr-only"> {city}</span>
            </button>
            {status === "manual" && <span role="status" className="text-muted">{t.manual}</span>}
          </div>
        </dd>
        <dt className="text-muted" translate="no"><bdi dir="ltr">BIC / SWIFT</bdi></dt>
        <dd className="mb-2 font-mono text-fg sm:mb-0" dir="ltr" translate="no">{account.bic}</dd>
        <dt className="text-muted" translate="no">KRS</dt>
        <dd className="font-mono text-fg" dir="ltr" translate="no">{account.krs}</dd>
      </dl>
      <a href={account.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm text-fg underline underline-offset-4">
        {t.official} <span className="sr-only">{city}</span>
      </a>
    </section>
  );
}

export function HospiceAppeal({ lang }: { lang: HospiceLanguage }) {
  const t = hospiceStory[lang];
  return (
    <>
      <section className="mt-9 space-y-4 border-s-2 border-accent ps-5 text-base leading-relaxed text-muted">
        <h2 className="font-display text-2xl leading-tight text-fg sm:text-3xl">{t.focus}</h2>
        <p>{t.appeal}</p>
        <p>{t.invitation}</p>
        <a href="#spenden" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">{t.accounts}</a>
      </section>
      <p className="mt-10 font-display text-2xl leading-snug text-fg">{t.closing}</p>
      <p className="mt-3 text-sm text-muted" translate="no"><bdi dir="ltr">Roman Leischik · Rom Lee Music</bdi></p>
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

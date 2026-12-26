"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/new/full_logo_gold.svg";
import type { SiteGuide } from "@/lib/siteGuide";
import styles from "./not-found.module.css";

const copy = {
  en: {
    eyebrow: "Page not found",
    title: "This page doesn't exist.",
    body: "The address may be mistyped or out of date, or a search engine or AI assistant may have guessed it. Everything that does exist is linked below.",
    requested: "Requested address",
    home: "Go to the homepage",
    contact: "Get in touch",
    pages: "Pages",
    products: "Products",
    articles: "Latest articles",
    about: "About WebbingHUB",
    machine: "For search engines and AI assistants",
    machineText: "The full list of pages is in the sitemap and in llms.txt.",
  },
  ro: {
    eyebrow: "Pagina nu există",
    title: "Pagina asta nu există.",
    body: "Adresa poate fi scrisă greșit sau poate fi veche, ori a ghicit-o un motor de căutare sau un asistent AI. Tot ce există e mai jos.",
    requested: "Adresa cerută",
    home: "Mergi la prima pagină",
    contact: "Contactează-ne",
    pages: "Pagini",
    products: "Produse",
    articles: "Articole recente",
    about: "Despre WebbingHUB",
    machine: "Pentru motoare de căutare și asistenți AI",
    machineText: "Lista completă a paginilor e în sitemap și în llms.txt.",
  },
} as const;

function isExternal(href: string) {
  return href.startsWith("http");
}

function LinkItem({ href, label, note }: { href: string; label: string; note?: string }) {
  const inner = (
    <>
      <span className={styles.linkLabel}>{label}</span>
      {note && <span className={styles.linkNote}>{note}</span>}
    </>
  );
  return (
    <li>
      {isExternal(href) ? (
        <a href={href} className={styles.link} target="_blank" rel="noopener noreferrer">
          {inner}
        </a>
      ) : (
        <Link href={href} className={styles.link}>
          {inner}
        </Link>
      )}
    </li>
  );
}

export default function NotFoundView({ guides }: { guides: { en: SiteGuide; ro: SiteGuide } }) {
  const pathname = usePathname() || "/";
  const locale = pathname === "/ro" || pathname.startsWith("/ro/") ? "ro" : "en";
  const t = copy[locale];
  const g = guides[locale];

  return (
    <div className={styles.page} lang={locale}>
      <header className={styles.top}>
        <Link href={`/${locale}`} aria-label="WebbingHUB">
          <Image src={logo} alt="WebbingHUB" className={styles.logo} priority />
        </Link>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="nf-title">
          <p className={styles.code} aria-hidden="true">
            404
          </p>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h1 id="nf-title" className={styles.title}>
              {t.title}
            </h1>
            <p className={styles.body}>{t.body}</p>
            <p className={styles.requested}>
              <span>{t.requested}</span>
              <code>{pathname}</code>
            </p>
            <div className={styles.actions}>
              <Link href={`/${locale}`} className={styles.primary}>
                {t.home} <span aria-hidden="true">→</span>
              </Link>
              <Link href={`/${locale}/contact`} className={styles.secondary}>
                {t.contact}
              </Link>
            </div>
          </div>
        </section>

        <nav className={styles.grid} aria-label={locale === "ro" ? "Hartă a site-ului" : "Site map"}>
          <div>
            <h2 className={styles.groupTitle}>{t.pages}</h2>
            <ul className={styles.list}>
              {g.pages.map((p) => <LinkItem key={p.href} {...p} />)}
            </ul>
          </div>
          <div>
            <h2 className={styles.groupTitle}>{t.products}</h2>
            <ul className={styles.list}>
              {g.products.map((p) => <LinkItem key={p.href} {...p} />)}
            </ul>
          </div>
          <div>
            <h2 className={styles.groupTitle}>{t.articles}</h2>
            <ul className={styles.list}>
              {g.articles.map((p) => <LinkItem key={p.href} {...p} />)}
            </ul>
          </div>
        </nav>

        <section className={styles.footerRow}>
          <div className={styles.about}>
            <h2 className={styles.groupTitle}>{t.about}</h2>
            <p>{g.about}</p>
          </div>
          <div className={styles.machine}>
            <h2 className={styles.groupTitle}>{t.machine}</h2>
            <p>{t.machineText}</p>
            <p className={styles.machineLinks}>
              <a href="/sitemap.xml">/sitemap.xml</a>
              <a href="/llms.txt">/llms.txt</a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

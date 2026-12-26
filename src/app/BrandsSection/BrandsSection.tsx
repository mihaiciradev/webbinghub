import Image from "next/image";
import Link from "next/link";
import styles from "./BrandsSection.module.css";
import type { Locale } from "@/i18n/config";
import type { Translations } from "@/i18n/translations";

export default function BrandsSection({
  locale,
  t,
}: {
  locale: Locale;
  t: Translations["home"]["brands"];
}) {
  return (
    <section className={styles.work} aria-labelledby="work-heading">
      <div className={`${styles.hd} reveal`}>
        <div>
          <p className={styles.label}>{t.label}</p>
          <h2 id="work-heading" className={styles.heading}>
            {t.heading} <em>{t.headingEm}</em>
          </h2>
        </div>
        <p className={styles.intro}>{t.intro}</p>
      </div>

      <article className={`${styles.card} ${styles.travel} reveal`}>
        <div className={styles.travelText}>
          <div className={styles.meta}>
            <h3 className={`${styles.name} ${styles.miradoro}`}>
              <svg
                className={styles.miradoroMark}
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
              >
                <path d="M7.9 33C13 26 19 26 25 32.5S37 34 47 26.5A20 20 0 0 1 7.9 33Z" fill="currentColor" />
                <circle cx="31" cy="18" r="6" fill="#c9a45c" />
                <circle cx="27" cy="27" r="20.5" stroke="currentColor" strokeWidth="5.5" />
                <path d="M42.5 42.5L57 57" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
              </svg>
              Miradoro <span className={styles.by}>by WebbingHUB</span>
            </h3>
            <p className={styles.kind}>{t.travel.kind}</p>
          </div>
          <p className={styles.tagline}>{t.travel.tagline}</p>
          <p className={styles.body}>{t.travel.body}</p>
          <ol className={styles.steps}>
            {t.travel.steps.map((step, i) => (
              <li key={step}>
                <span className={styles.stepNum} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <p className={styles.note}>{t.travel.note}</p>
          <a
            href="https://miradoro.webbinghub.io/"
            className={styles.cta}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.travel.ctaAria}
          >
            {t.travel.cta} <span className={styles.arrow} aria-hidden="true">→</span>
          </a>
        </div>
        <figure className={styles.browser}>
          <div className={styles.browserBar} aria-hidden="true">
            <span className={styles.dots}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.url}>miradoro.webbinghub.io</span>
          </div>
          <div className={`${styles.shot} ${styles.shotMiradoro}`}>
            <Image
              src={`/work/miradoro-search-${locale === "ro" ? "ro" : "en"}.webp`}
              alt={t.travel.imageAlt}
              width={2560}
              height={1960}
              sizes="(max-width: 960px) 100vw, 58vw"
              className={`${styles.img} ${styles.imgCover}`}
            />
          </div>
        </figure>
      </article>

      {/* Same layout as the Miradoro card, with the picture on the other side */}
      <article className={`${styles.card} ${styles.travel} ${styles.flip} reveal`}>
        <div className={styles.travelText}>
          <div className={styles.meta}>
            <h3 className={styles.name}>
              ghidu.ro <span className={styles.by}>by WebbingHUB</span>
            </h3>
            <p className={styles.kind}>{t.ghidu.kind}</p>
          </div>
          <p className={styles.tagline}>{t.ghidu.tagline}</p>
          <p className={styles.body}>{t.ghidu.body}</p>
          <p className={styles.factsTitle}>{t.ghidu.factsTitle}</p>
          <ul className={styles.facts}>
            {t.ghidu.facts.map((fact) => (
              <li key={fact}>
                {/* Numbers a touch stronger than the words around them */}
                {fact.split(/(\d+%?)/).map((part, i) =>
                  /^\d+%?$/.test(part) ? <strong key={i}>{part}</strong> : part,
                )}
              </li>
            ))}
          </ul>
          <a
            href="https://ghidu.ro"
            className={styles.cta}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.ghidu.ctaAria}
          >
            {t.ghidu.cta} <span className={styles.arrow} aria-hidden="true">→</span>
          </a>
        </div>
        <figure className={styles.browser}>
          <div className={styles.browserBar} aria-hidden="true">
            <span className={styles.dots}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.url}>ghidu.ro</span>
          </div>
          <div className={styles.shot}>
            <Image
              src="/work/ghidu.webp"
              alt={t.ghidu.imageAlt}
              width={1440}
              height={900}
              sizes="(max-width: 960px) 100vw, 58vw"
              className={styles.img}
            />
          </div>
        </figure>
      </article>

      <div className={`${styles.pair} brands-grid`}>
        <article className={`${styles.card} ${styles.apetit} reveal`}>
          <div className={styles.apetitShot}>
            <Image
              src="/work/apetit-hospitality.webp"
              alt={t.apetit.imageAlt}
              fill
              sizes="(max-width: 960px) 100vw, 40vw"
              className={styles.imgCover}
            />
          </div>
          <div className={styles.cardText}>
            <div className={styles.meta}>
              <h3 className={styles.name}>
                APETIT <span className={styles.by}>by WebbingHUB</span>
              </h3>
              <p className={styles.kind}>{t.apetit.kind}</p>
            </div>
            <p className={styles.tagline}>{t.apetit.tagline}</p>
            <p className={styles.body}>{t.apetit.body}</p>
            <a
              href="https://apetit.webbinghub.io/"
              className={styles.cta}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.apetit.ctaAria}
            >
              {t.apetit.cta} <span className={styles.arrow} aria-hidden="true">→</span>
            </a>
          </div>
        </article>

        <article className={`${styles.card} ${styles.alvireya} reveal`}>
          <div className={styles.alvireyaShot}>
            <Image
              src="/work/alvireya-concept.webp"
              alt={t.alvireya.imageAlt}
              fill
              sizes="(max-width: 960px) 100vw, 55vw"
              className={styles.imgCover}
            />
          </div>
          <div className={styles.cardText}>
            <div className={styles.meta}>
              <h3 className={styles.name}>ALVIREYA</h3>
              <p className={styles.kind}>{t.alvireya.kind}</p>
            </div>
            <p className={styles.tagline}>{t.alvireya.tagline}</p>
            <p className={styles.body}>{t.alvireya.body}</p>
            <p className={styles.note}>{t.alvireya.note}</p>
            <a
              href="https://alvireya.webbinghub.io/"
              className={styles.cta}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.alvireya.ctaAria}
            >
              {t.alvireya.cta} <span className={styles.arrow} aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      </div>

      <p className={`${styles.closing} reveal`}>
        <span>{t.closing.text}</span>{" "}
        <Link href={`/${locale}/contact`} className={styles.closingLink}>
          {t.closing.link} <span className={styles.arrow} aria-hidden="true">→</span>
        </Link>
      </p>
    </section>
  );
}

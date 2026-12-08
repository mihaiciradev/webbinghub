import { Metadata } from "next";
import Link from "next/link";
import type { BlogLocale } from "@/i18n/config";
import { articleLocale, articleUrl, blogPostingSchema } from "@/i18n/article";
import { pageAlternates, brandedTitle, ogLocaleTag } from "@/i18n/utils";
import styles from "@/app/blog/travel-agency-website-is-not-a-brochure/page.module.css";
import { PUBLISHED, bodies, seo } from "./content";

const BASE = "https://webbinghub.io";
const POST_PATH = "/blog/travel-agency-website-is-not-a-brochure";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: BlogLocale };
}): Promise<Metadata> {
  const loc = articleLocale(locale);
  const c = seo[loc];
  const url = articleUrl(loc, POST_PATH);
  return {
    title: brandedTitle(c.seoTitle),
    description: c.description,
    keywords: c.keywords,
    authors: [{ name: "WebbingHUB", url: BASE }],
    creator: "WebbingHUB",
    publisher: "WebbingHUB",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    alternates: pageAlternates(loc, POST_PATH),
    openGraph: {
      type: "article",
      locale: ogLocaleTag(loc),
      url,
      siteName: "WebbingHUB",
      title: c.seoTitle,
      description: c.description,
      authors: ["WebbingHUB"],
      publishedTime: `${PUBLISHED}T00:00:00Z`,
      modifiedTime: `${PUBLISHED}T00:00:00Z`,
      section: c.section,
      tags: c.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: c.seoTitle,
      description: c.description,
      creator: "@webbinghub",
    },
  };
}

export default function BlogPostPage({ params }: { params: { locale: BlogLocale } }) {
  const locale = articleLocale(params.locale);
  const c = seo[locale];
  const Body = bodies[locale];

  const schema = blogPostingSchema({
    locale,
    path: POST_PATH,
    headline: c.h1,
    description: c.description,
    datePublished: `${PUBLISHED}T00:00:00Z`,
    dateModified: `${PUBLISHED}T00:00:00Z`,
    wordCount: c.wordCount,
    timeRequired: "PT5M",
    section: c.section,
    keywords: c.keywords.join(", "),
    crumb: c.crumb,
    homeName: c.homeName,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className={styles.main}>
        <div className={styles.breadcrumb}>
          <Link href={`/${locale}/blog`} className={styles.back}>
            ← Blog
          </Link>
        </div>

        <article className={styles.article}>
          <header className={styles.header}>
            <div className={styles.meta}>
              <span className={styles.metaTag}>{c.section}</span>
              <span className={styles.metaDot}>·</span>
              <time dateTime={PUBLISHED} className={styles.metaDate}>
                {c.date}
              </time>
              <span className={styles.metaDot}>·</span>
              <span className={styles.metaRead}>{c.read}</span>
            </div>
            <h1 className={styles.title}>{c.h1}</h1>
            <p className={styles.lead}>{c.lead}</p>
          </header>

          <div className={styles.body}>
            <Body />
            <p className={styles.reviewed}>
              <time dateTime={PUBLISHED}>{c.reviewed}</time> {c.reviewedNote}
            </p>
          </div>
        </article>
      </main>
    </>
  );
}

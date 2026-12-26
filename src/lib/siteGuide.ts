import { getTranslations } from "@/i18n/utils";

export const SITE_URL = "https://webbinghub.io";

type Link = { label: string; href: string; note?: string };

export type SiteGuide = {
  about: string;
  pages: Link[];
  products: Link[];
  articles: Link[];
};

/**
 * The real parts of the site, in one place: used by the 404 page and by /llms.txt,
 * so people and AI agents who land on an address that doesn't exist get the
 * addresses that do.
 */
export function siteGuide(locale: "en" | "ro"): SiteGuide {
  const ro = locale === "ro";
  const l = `/${locale}`;
  const posts = getTranslations(locale).pages.blog.posts;

  return {
    about: ro
      ? "WebbingHUB este un studio de software din Timișoara, România. Construim platforme interne, portaluri pentru clienți și integrări care conectează sistemele pe care o echipă le folosește deja, plus produse proprii pentru turism și ospitalitate."
      : "WebbingHUB is a software studio in Timișoara, Romania. We build internal platforms, customer portals and integrations that connect the systems a team already uses, plus our own products for travel and hospitality.",
    pages: [
      { label: ro ? "Acasă" : "Home", href: l },
      { label: ro ? "Servicii" : "Services", href: `${l}#services` },
      { label: ro ? "Cum lucrăm" : "How it works", href: `${l}#process` },
      { label: ro ? "Despre noi" : "About", href: `${l}/about` },
      { label: "Blog", href: `${l}/blog` },
      { label: ro ? "Contact" : "Contact", href: `${l}/contact` },
    ],
    products: [
      {
        label: "Miradoro by WebbingHUB",
        href: "https://miradoro.webbinghub.io/",
        note: ro ? "Software pentru agenții mici: hoteluri de la toți furnizorii, oferte și rezervări" : "Software for small travel agencies: hotels from every supplier, quotes and bookings",
      },
      {
        label: "ghidu.ro",
        href: "https://ghidu.ro",
        note: ro ? "Agenții de turism și ghizi, într-un singur loc" : "Travel agencies and tour guides, in one place",
      },
      {
        label: "APETIT by WebbingHUB",
        href: "https://apetit.webbinghub.io/",
        note: ro ? "Comenzi la masă cu cod QR, mese și rezervări pentru restaurante" : "QR ordering, tables and reservations for restaurants",
      },
      {
        label: "ALVIREYA",
        href: "https://alvireya.webbinghub.io/",
        note: ro ? "Un concept de site pentru o agenție de turism" : "A travel agency website concept",
      },
    ],
    articles: Object.entries(posts)
      .slice(0, 4)
      .map(([slug, post]) => ({ label: post.title, href: `${l}/blog/${slug}`, note: post.date })),
  };
}

import { blogOgContentType, blogOgImage, blogOgSize } from "@/lib/blog-og";

export const runtime = "nodejs";
export const alt = "WebbingHUB Blog";
export const size = blogOgSize;
export const contentType = blogOgContentType;

const text = {
  en: {
    tag: "WebbingHUB Blog",
    headline: "The right tour guide",
    headlineEm: "shouldn't depend on who you know.",
    subtitle: "How agencies find, check and work with guides.",
  },
  ro: {
    tag: "WebbingHUB Blog",
    headline: "Ghidul potrivit",
    headlineEm: "nu ar trebui să depindă de cine cunoști.",
    subtitle: "Cum găsesc, verifică și lucrează agențiile cu ghizii.",
  },
  es: {
    tag: "WebbingHUB Blog",
    headline: "El guía adecuado",
    headlineEm: "no debería depender de a quién conoces.",
    subtitle: "Cómo encuentran, comprueban y trabajan las agencias con guías.",
  },
} as const;

export default function Image({ params }: { params: { locale: string } }) {
  const locale = params.locale === "ro" || params.locale === "es" ? params.locale : "en";
  return blogOgImage(text[locale]);
}

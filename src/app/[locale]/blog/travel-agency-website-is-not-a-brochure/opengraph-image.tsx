import { blogOgContentType, blogOgImage, blogOgSize } from "@/lib/blog-og";

export const runtime = "nodejs";
export const alt = "WebbingHUB Blog";
export const size = blogOgSize;
export const contentType = blogOgContentType;

const text = {
  en: {
    tag: "WebbingHUB Blog",
    headline: "Your agency's website",
    headlineEm: "is not a brochure.",
    subtitle: "It's part of how the agency sells.",
  },
  ro: {
    tag: "WebbingHUB Blog",
    headline: "Site-ul agenției",
    headlineEm: "nu e o broșură.",
    subtitle: "Face parte din felul în care vinde agenția.",
  },
  es: {
    tag: "WebbingHUB Blog",
    headline: "La web de tu agencia",
    headlineEm: "no es un folleto.",
    subtitle: "Es parte de cómo vende la agencia.",
  },
} as const;

export default function Image({ params }: { params: { locale: string } }) {
  const locale = params.locale === "ro" || params.locale === "es" ? params.locale : "en";
  return blogOgImage(text[locale]);
}

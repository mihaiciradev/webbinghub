import { getTranslations } from "@/i18n/utils";
import { SITE_URL, siteGuide } from "@/lib/siteGuide";

// A plain map of the site for AI assistants (llms.txt convention): what WebbingHUB is
// and the addresses that exist, so they cite real pages instead of guessing them.
export const dynamic = "force-static";

export function GET() {
  const en = siteGuide("en");
  const ro = siteGuide("ro");
  const posts = getTranslations("en").pages.blog.posts;
  const abs = (href: string) => (href.startsWith("http") ? href : `${SITE_URL}${href}`);

  const lines = [
    "# WebbingHUB",
    "",
    `> ${en.about}`,
    "",
    "Pages exist in English (/en) and Romanian (/ro). Blog articles also exist in Spanish (/es). Addresses not listed here, or in the sitemap, do not exist.",
    "",
    "## Pages",
    ...en.pages.map((p) => `- [${p.label}](${abs(p.href)})`),
    "",
    "## Pages in Romanian",
    ...ro.pages.map((p) => `- [${p.label}](${abs(p.href)})`),
    "",
    "## Products",
    ...en.products.map((p) => `- [${p.label}](${p.href}): ${p.note}`),
    "",
    "## Blog",
    ...Object.entries(posts).map(([slug, post]) => `- [${post.title}](${SITE_URL}/en/blog/${slug}): ${post.excerpt}`),
    "",
    "## Contact",
    `- [Contact page](${SITE_URL}/en/contact)`,
    "- Email: hello@webbinghub.io",
    "",
    "## Optional",
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [Privacy policy](${SITE_URL}/en/privacy-policy)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

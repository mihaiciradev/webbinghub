import type { Metadata } from "next";
import { headers } from "next/headers";
import { Cormorant, Jost } from "next/font/google";
// Tokens and resets for pages outside [locale], where globals.css is never loaded (see standalone.css)
import "./standalone.css";
import { siteGuide } from "@/lib/siteGuide";
import NotFoundView from "./NotFoundView";

// Same options as [locale]/layout.tsx
const cormorant = Cormorant({ subsets: ["latin"], variable: "--font-cormorant", weight: ["400", "500", "600"], style: ["normal", "italic"], display: "swap" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", weight: ["300", "400", "500", "600"], display: "swap" });

// Next.js already marks 404 pages noindex. The title is fixed (no params here), so both languages.
export const metadata: Metadata = {
  title: { absolute: "Page not found · Pagina nu există | WebbingHUB" },
  description: "This address does not exist on webbinghub.io. The pages, products and articles that do exist are linked here.",
};

// Every unmatched address lands here with a 404 status. Real links for people,
// and a plain map (sitemap, llms.txt) for search engines and AI assistants.
// Rendered per request: the middleware passes the requested path in x-pathname,
// so the HTML itself carries the right language and address.
export default function NotFound() {
  const path = headers().get("x-pathname");
  const locale = path === "/ro" || path?.startsWith("/ro/") ? "ro" : "en";
  return (
    <div className={`${cormorant.variable} ${jost.variable}`}>
      <NotFoundView locale={locale} path={path} guide={siteGuide(locale)} />
    </div>
  );
}

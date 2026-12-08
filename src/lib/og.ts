import { LOGO_MASCOT_SVG, LOGO_TEXT_SVG } from "./ogLogos";

const svgDataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/** The text logo (only_text_gold.svg) as a base64 data URI for use inside ImageResponse */
export function getLogoDataUri(): string {
  return svgDataUri(LOGO_TEXT_SVG);
}

/** The mascot logo (logo_gold.svg) as a base64 data URI */
export function getMascotDataUri(): string {
  return svgDataUri(LOGO_MASCOT_SVG);
}

/**
 * Fetches Cormorant Garamond 600 from Google Fonts for use as a custom font
 * in ImageResponse / Satori. Falls back gracefully if the network is unavailable.
 */
export async function getCormorantFont(text?: string): Promise<ArrayBuffer | null> {
  try {
    // Ask the CSS API for the font URL then fetch the binary.
    // `text` subsets the file so Romanian and Spanish glyphs are included.
    const family = "https://fonts.googleapis.com/css2?family=Cormorant:wght@600";
    const href = text
      ? `${family}&text=${encodeURIComponent(text)}`
      : `${family}&display=swap`;
    const css = await fetch(href, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; Next.js/og)" },
    }).then((r) => r.text());

    // Match by declared format, not file extension: subset URLs have none
    // (fonts.gstatic.com/l/font?kit=…). Satori reads TrueType, OpenType and WOFF, not WOFF2.
    const match = css.match(/src:\s*url\(([^)]+)\)\s*format\(['"](?:truetype|opentype|woff)['"]\)/);
    if (!match) return null;

    const res = await fetch(match[1]);
    return res.ok ? res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

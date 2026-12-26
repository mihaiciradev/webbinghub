import type { Metadata } from "next";
import { Cormorant, Jost } from "next/font/google";
// Tokens and resets for pages outside [locale], where globals.css is never loaded (see standalone.css)
import "../standalone.css";
import styles from "./page.module.css";

// Mihai's personal page, in Romanian. It lives outside the [locale] layout on purpose:
// no WebbingHUB header, footer, cookie banner or ads tag, because it is not a company page.

// Same options as [locale]/layout.tsx. `subsets` only picks what is preloaded; Romanian glyphs still load.
const cormorant = Cormorant({ subsets: ["latin"], variable: "--font-cormorant", weight: ["400", "500", "600"], style: ["normal", "italic"], display: "swap" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", weight: ["300", "400", "500", "600"], display: "swap" });

const PAGE_URL = "https://webbinghub.io/mihai-travel";
const TITLE = "Mihai Cîra · proiecte pentru turism";
const DESCRIPTION = "Construiesc software pentru turism, pentru agenții și pentru ghizi: ghidu.ro, TRAVEL, ALVIREYA și soluții la comandă.";

export const metadata: Metadata = {
  metadataBase: new URL("https://webbinghub.io"),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "ro_RO",
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

type Project = {
  name: string;
  href: string;
  host: string;
  badge?: string;
  text: string;
  details?: React.ReactNode;
};

const PROJECTS: Project[] = [
  {
    name: "ghidu.ro",
    href: "https://ghidu.ro",
    host: "ghidu.ro",
    badge: "cel mai nou",
    text: "Locul în care agențiile de turism din România și ghizii români, din țară sau din străinătate, se găsesc unii pe alții. Agențiile caută ghizi după limbă, zonă și experiență și îi contactează direct. Ghizii își fac un profil și sunt găsiți.",
    details: (
      <>
        <p>
          Lansare: <time dateTime="2027-01-05">5 ianuarie 2027</time>.
        </p>
        <p>
          Preînscrierea e deschisă și gratuită. Primii 25 de ghizi primesc 6 luni gratuite, iar primele 10 agenții, 12 luni.
        </p>
      </>
    ),
  },
  {
    name: "Miradoro",
    href: "https://miradoro.webbinghub.io",
    host: "miradoro.webbinghub.io",
    text: "Pentru agenții mici: cauți hoteluri la toți furnizorii tăi deodată, trimiți clientului oferta și faci rezervarea, contractul și factura din același loc.",
  },
  {
    name: "ALVIREYA",
    href: "https://alvireya.webbinghub.io",
    host: "alvireya.webbinghub.io",
    text: "Cum ar putea arăta site-ul unei agenții de turism, cu planificator de călătorii și rezervare online. E un concept: agenția e inventată, iar planificatorul și rezervarea sunt doar demonstrații. Nu se rezervă nimic.",
  },
  {
    name: "Soluții software",
    href: "mailto:mihai@webbinghub.io",
    host: "Spune-mi de ce ai nevoie",
    text: "Când ai nevoie de ceva ce nu există încă: integrări cu furnizorii și cu programele pe care le folosești deja, automatizări sau aplicații construite de la zero, pe felul în care lucrezi tu.",
  },
];

export default function MihaiTravelPage() {
  return (
    <div className={`${cormorant.variable} ${jost.variable} ${styles.page}`} lang="ro">
      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>
            Mihai Cîra <span className={styles.sep} aria-hidden="true">·</span>{" "}
            <em>proiecte pentru turism</em>
          </h1>
          <p className={styles.sub}>Construiesc software pentru turism, pentru agenții și pentru ghizi. Mai jos găsești tot ce am făcut, pe scurt.</p>
        </header>

        <ol className={styles.list}>
          {PROJECTS.map((p, i) => (
            <li key={p.name} className={`${styles.item} ${i === 0 ? styles.featured : ""}`}>
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={styles.itemBody}>
                <h2 className={styles.name}>
                  {p.name}
                  {p.badge && <span className={styles.badge}>{p.badge}</span>}
                </h2>
                <p className={styles.text}>{p.text}</p>
                {p.details && <div className={styles.details}>{p.details}</div>}
                {p.href.startsWith("mailto:") ? (
                  <a href={p.href} className={styles.link}>
                    {p.host} <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <a href={p.href} className={styles.link} target="_blank" rel="noopener noreferrer">
                    {p.host} <span aria-hidden="true">→</span>
                    <span className={styles.srOnly}> (se deschide într-un tab nou)</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <footer className={styles.contact}>
          <a href="mailto:mihai@webbinghub.io">mihai@webbinghub.io</a>
          <span className={styles.dot} aria-hidden="true">·</span>
          <a href="https://wa.me/40776394784" target="_blank" rel="noopener noreferrer">
            WhatsApp +40&nbsp;776&nbsp;394&nbsp;784
          </a>
        </footer>
      </main>
    </div>
  );
}

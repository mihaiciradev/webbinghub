import styles from "./AiOfferSection.module.css";
import TrackedCTA from "@/components/TrackedCTA/TrackedCTA";
import type { Translations } from "@/i18n/translations";

const CALENDLY = "https://calendly.com/ciramihai-proton/30min";

export default function AiOfferSection({ t }: { t: Translations["home"]["ai"] }) {
  return (
    <section className={styles.ai} id="ai">
      <p className={styles.label}>{t.label}</p>
      <h2 className={styles.heading}>{t.heading}</h2>
      <p className={styles.body}>{t.body}</p>
      <TrackedCTA
        href={CALENDLY}
        className={styles.button}
        external
        aria-label={t.buttonAria}
      >
        {t.button}
      </TrackedCTA>
    </section>
  );
}

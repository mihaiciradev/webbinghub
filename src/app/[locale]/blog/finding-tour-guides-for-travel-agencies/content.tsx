import Link from "next/link";
import type { ReactNode } from "react";
import type { BlogLocale } from "@/i18n/config";
import styles from "@/app/blog/finding-tour-guides-for-travel-agencies/page.module.css";

export const PUBLISHED = "2026-12-17";

const DIGI24 =
  "https://www.digi24.ro/stiri/ministerul-economiei-schimba-regulile-pentru-ghizii-turistici-dupa-25-de-ani-anuntul-lui-irineu-darau-3783743";
const EDIRECT = "https://edirect.e-guvernare.ro/Admin/Proceduri/ProceduraVizualizare_old.aspx?IdInregistrare=25065";
const REGISTER = "https://turism.gov.ro/web/atestat-si-ecuson-ghid-de-turism/";
const SPOTMEDIA =
  "https://spotmedia.ro/stiri/economie/ghizii-de-turism-acuza-autoritatile-ca-i-au-abandonat-de-ce-vor-politie-turistica";
const WFTGA = "https://wftga.org/about/tourist-guide-vs-tour-guide/";
const FEG = "https://www.feg-touristguides.com/touristguideineurope.php";
const GUIDE_LONDON = "https://www.guidelondon.org.uk/guides/guidelondon";
const GHIDU = "https://www.ghidu.ro/";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export const seo: Record<
  BlogLocale,
  {
    seoTitle: string;
    description: string;
    h1: string;
    lead: string;
    section: string;
    crumb: string;
    homeName: string;
    keywords: string[];
    date: string;
    read: string;
    reviewed: string;
    reviewedNote: string;
    wordCount: number;
  }
> = {
  en: {
    seoTitle: "How Travel Agencies Find Tour Guides, and Why It's Still Hard",
    description:
      "Agencies find guides through contacts, WhatsApp groups and recommendations. That works until a trip needs a specific language, area or date.",
    h1: "Finding the Right Tour Guide Shouldn't Depend on Knowing the Right Person",
    lead: "Ask an agency how it found its last guide, and the answer is usually a name.",
    section: "Travel operations",
    crumb: "Finding tour guides",
    homeName: "Home",
    keywords: ["find tour guides for travel agencies", "licensed tour guide Romania", "tour guide directory", "hiring a tour guide for a group"],
    date: "17 December 2026",
    read: "6 min read",
    reviewed: "Checked 17 December 2026.",
    reviewedNote: "Rules and linked pages change.",
    wordCount: 1400,
  },
  ro: {
    seoTitle: "Cum își găsesc agențiile de turism ghizii, și de ce e încă greu",
    description:
      "Agențiile găsesc ghizi prin cunoștințe, grupuri de WhatsApp și recomandări. Merge, până când o călătorie cere o anumită limbă, zonă sau dată.",
    h1: "Ghidul potrivit nu ar trebui să depindă de cine cunoști",
    lead: "Întreabă o agenție cum și-a găsit ultimul ghid și, de obicei, răspunsul e un nume.",
    section: "Operațiuni în turism",
    crumb: "Cum găsești ghizi",
    homeName: "Acasă",
    keywords: ["ghid de turism atestat", "cum găsești un ghid de turism", "ghizi pentru agenții de turism", "registrul ghizilor de turism"],
    date: "17 decembrie 2026",
    read: "6 min de citit",
    reviewed: "Verificat pe 17 decembrie 2026.",
    reviewedNote: "Regulile și paginile din linkuri se schimbă.",
    wordCount: 1390,
  },
  es: {
    seoTitle: "Cómo encuentran guías las agencias de viajes, y por qué sigue costando",
    description:
      "Las agencias encuentran guías por contactos, grupos de WhatsApp y recomendaciones. Funciona hasta que un viaje pide un idioma, zona o fecha concretos.",
    h1: "Encontrar al guía adecuado no debería depender de conocer a la persona adecuada",
    lead: "Pregunta a una agencia cómo encontró a su último guía y la respuesta suele ser un nombre.",
    section: "Operaciones de viaje",
    crumb: "Encontrar guías turísticos",
    homeName: "Home",
    keywords: ["encontrar guías turísticos para agencias", "guía turístico oficial", "directorio de guías turísticos", "contratar guía para un grupo"],
    date: "17 de diciembre de 2026",
    read: "6 min de lectura",
    reviewed: "Comprobado el 17 de diciembre de 2026.",
    reviewedNote: "Las normas y las páginas enlazadas cambian.",
    wordCount: 1490,
  },
};

function BodyEn() {
  return (
    <>
      <p>
        It is someone the owner has worked with for years, a guide a colleague recommended, or a name that came back from a message in a WhatsApp group. For a lot of agencies this works well. The guides are known, the trust is already there, and one phone call settles the date.
      </p>
      <p>
        The trouble starts when that call doesn&apos;t settle it. The usual guide is booked. The group wants a language nobody in the agency&apos;s circle speaks. The itinerary goes somewhere the agency rarely sends people. That is when finding a guide stops being a phone call and becomes a search, and most agencies don&apos;t have a good place to search.
      </p>

      <h2>How the search usually goes</h2>
      <p>
        What follows is what we have seen and heard from agencies and guides, not a survey. It will not describe every agency.
      </p>
      <p>
        The first step is the agency&apos;s own list: guides it has used before. Then come colleagues at other agencies, local partners at the destination, and messaging groups where guides and agencies post requests and availability. Recommendations carry a lot of weight, because they come with an implicit guarantee from someone the agency trusts.
      </p>
      <p>
        These channels have one thing in common: they only reach people somebody already knows. A well-qualified guide who isn&apos;t in the right group, or who has just started working for agencies, is close to invisible.
      </p>

      <h2>When the request gets specific</h2>
      <aside className={styles.hypothetical}>
        <p>
          <strong>Illustrative example.</strong> A group of twelve from Italy, three days in Maramureș in May, one day of hiking. The agency needs a guide who speaks Italian well, knows the area, holds the right certification for the mountain day, and is free on those dates.
        </p>
      </aside>
      <p>
        Each of those conditions narrows the field. Together they can leave very few names, and the agency&apos;s contacts may not include any of them. Messages go out, answers arrive over a day or two, some guides are free but don&apos;t cover the area, others cover it but not in Italian. None of this is unusual. It is what a specific request looks like when the information is spread across people&apos;s heads and phones.
      </p>

      <h2>Abroad, the rules change as well</h2>
      <p>
        Finding a guide outside the agency&apos;s home country adds another layer. A Romanian agency sending a group to Lisbon or Istanbul may want a guide who speaks Romanian. It also has to respect local rules about who may guide where.
      </p>
      <p>
        Those rules are local. The{" "}
        <Ext href={WFTGA}>World Federation of Tourist Guide Associations</Ext> describes a tourist guide as someone who normally holds an area-specific qualification recognised by the relevant authority. In London, for example, the{" "}
        <Ext href={GUIDE_LONDON}>Guide London</Ext> site says only Blue Badge guides may guide external groups at major sites such as Westminster Abbey and the Tower of London. A guide who speaks the group&apos;s language perfectly may still not be allowed to guide inside certain sites.
      </p>
      <p>
        The <Ext href={FEG}>European Federation of Tourist Guide Associations</Ext> points people looking for a qualified guide to its national member associations, country by country. That is a sound route, but it is one website and one set of contacts per country.
      </p>

      <h2>What a certificate tells you, and what it doesn&apos;t</h2>
      <p>
        In Romania, guiding is a regulated profession. Under HG 305/2001 and Order 637/2004, the ministry responsible for tourism issues the guide attestation and badge, in three categories: local, national and specialised. According to the{" "}
        <Ext href={EDIRECT}>official procedure page</Ext>, the ministry keeps a public register of people who hold an attestation, published on{" "}
        <Ext href={REGISTER}>turism.gov.ro</Ext>. In May 2026, the minister responsible for tourism said Romania has almost 9,000 active guides, more than 400 of them certified that year, as{" "}
        <Ext href={DIGI24}>Digi24 reported</Ext>.
      </p>
      <p>
        A register is built to confirm who holds an attestation. That matters: it is the first thing to check. It doesn&apos;t tell an agency how well a guide speaks Italian, how they handle a group of twelve on a long day, or whether they reply quickly. Agencies usually piece that together from references and past work:
      </p>
      <ul>
        <li>The attestation category, and whether it covers the type of trip.</li>
        <li>Languages, and the level in each one.</li>
        <li>Areas and themes the guide knows well.</li>
        <li>Groups they have led: type, size, nationality.</li>
        <li>References from agencies they have worked with.</li>
        <li>How they invoice, and how quickly they confirm.</li>
      </ul>

      <h2>The view from the guide&apos;s side</h2>
      <p>
        Guides find work through the same informal channels, so their visibility depends on who already knows them. For a guide who is new, who has moved to another city, or who works in a less common language, that can mean steady skills and an empty calendar.
      </p>
      <p>
        Qualified guides also compete with people who guide without an attestation. Romania&apos;s national guides&apos; federation, FNGTR, which groups ten regional associations, has asked for stronger enforcement against unauthorised guiding,{" "}
        <Ext href={SPOTMEDIA}>as SpotMedia reported in 2021</Ext>. Clear, checkable professional information helps the guides who have done the training.
      </p>

      <h2>The details that make a collaboration work</h2>
      <p>
        Finding a guide is half of it. The other half is agreeing the details so nobody is surprised on the day. We found no published data on how agencies and guides usually settle these, so the list below is a checklist, not a finding:
      </p>
      <ul>
        <li>Exact dates, start and end times, and the meeting point.</li>
        <li>The itinerary, including sites that need their own licensed guide.</li>
        <li>The group: size, language, age, mobility, special interests.</li>
        <li>The rate, and what it includes: meals, transport, entrance fees, overtime.</li>
        <li>Payment terms: when, how, and against what invoice.</li>
        <li>What happens if the group cancels or the guide cannot come.</li>
      </ul>
      <p>
        Most of these are settled in a call or a chat. Writing them down once, in the same place, avoids the conversation where both sides remember the agreement differently.
      </p>

      <h2>Where the history ends up</h2>
      <p>
        After a few seasons, an agency&apos;s knowledge of its guides lives in email threads, call logs and chat history, often on one employee&apos;s phone. Who was good with school groups, who speaks German better than their CV suggests, who is always late with the invoice: that knowledge is real, and easy to lose. When the person who holds it leaves, the agency starts again.
      </p>
      <p>
        It is the same problem as an enquiry that never becomes a managed lead, which we wrote about in{" "}
        <Link href="/en/blog/travel-agency-website-is-not-a-brochure">a travel agency&apos;s website as part of the service</Link>.
      </p>

      <h2>What better organisation could look like</h2>
      <p>
        None of this replaces relationships. Agencies will keep calling the guides they trust. The question is what happens on the second call, when the first one didn&apos;t work.
      </p>
      <p>
        A few things would help: guide profiles that state languages, areas, specialisations and attestation in a consistent way; search by language, area and date; requests that carry the same details every time; and a record of past collaborations the agency doesn&apos;t lose. Some associations already do part of this. Guide London&apos;s search, for instance, filters by date, language, how the tour travels, duration and theme.
      </p>

      <h2>Why we are building ghidu.ro</h2>
      <p>
        We kept running into this problem in conversations with agencies and guides, so WebbingHUB is building{" "}
        <Ext href={GHIDU}>ghidu.ro</Ext>, a place where travel agencies and Romanian guides, at home or abroad, can find each other. Guides build a profile with their languages, areas and experience, and choose who can see it. Agencies search by language, region and type of service, and contact guides directly, without a commission. It opens on 5 January 2027.
      </p>
      <p>
        It has not solved anything yet. Whether it helps depends on whether guides and agencies find it worth using, and we expect to learn a lot from the first season.
      </p>
      <p>
        <strong>
          The best collaborations will still start with trust. The aim is that finding the right guide stops depending on whether you happen to know them already.
        </strong>
      </p>

      <h2>Sources</h2>
      <ul>
        <li><Ext href={EDIRECT}>eDirect: procedure for issuing tourist guide attestations and badges (Romanian)</Ext></li>
        <li><Ext href={REGISTER}>Ministry of Economy, Digitalisation, Entrepreneurship and Tourism: guide attestation and badge (Romanian)</Ext></li>
        <li><Ext href={DIGI24}>Digi24: the ministry changes the rules for tourist guides (Romanian)</Ext></li>
        <li><Ext href={SPOTMEDIA}>SpotMedia: tourist guides say the authorities abandoned them, February 2021 (Romanian)</Ext></li>
        <li><Ext href={WFTGA}>WFTGA: tourist guide vs tour guide</Ext></li>
        <li><Ext href={FEG}>FEG: looking for a tourist guide in Europe</Ext></li>
        <li><Ext href={GUIDE_LONDON}>Guide London: find a guide</Ext></li>
      </ul>
    </>
  );
}

function BodyRo() {
  return (
    <>
      <p>
        E cineva cu care patronul lucrează de ani buni, un ghid recomandat de un coleg sau un nume venit dintr-un mesaj pe un grup de WhatsApp. Pentru multe agenții, asta funcționează bine. Ghizii sunt cunoscuți, încrederea există deja și un telefon rezolvă data.
      </p>
      <p>
        Problema apare când telefonul nu rezolvă nimic. Ghidul obișnuit e ocupat. Grupul vrea o limbă pe care n-o vorbește nimeni din cercul agenției. Itinerariul merge într-o zonă unde agenția trimite rar oameni. Atunci găsirea unui ghid nu mai e un telefon, ci o căutare, iar majoritatea agențiilor n-au un loc bun în care să caute.
      </p>

      <h2>Cum decurge, de obicei, căutarea</h2>
      <p>
        Ce urmează e ce am văzut și am auzit de la agenții și ghizi, nu un studiu. Nu descrie orice agenție.
      </p>
      <p>
        Primul pas e lista proprie a agenției: ghizii cu care a mai lucrat. Apoi vin colegii de la alte agenții, partenerii locali din destinație și grupurile de mesagerie în care ghizii și agențiile își postează cereri și disponibilitate. Recomandările cântăresc mult, pentru că vin cu o garanție implicită de la cineva în care agenția are încredere.
      </p>
      <p>
        Canalele astea au ceva în comun: ajung doar la oameni pe care îi cunoaște deja cineva. Un ghid bine pregătit care nu e în grupul potrivit sau care abia a început să lucreze cu agenții e aproape invizibil.
      </p>

      <h2>Când cererea devine precisă</h2>
      <aside className={styles.hypothetical}>
        <p>
          <strong>Exemplu ilustrativ.</strong> Un grup de doisprezece turiști din Italia, trei zile în Maramureș, în mai, cu o zi de drumeție. Agenția are nevoie de un ghid care vorbește bine italiana, cunoaște zona, are atestatul potrivit pentru ziua de munte și e liber în acele zile.
        </p>
      </aside>
      <p>
        Fiecare condiție îngustează lista. Toate la un loc pot lăsa foarte puține nume, iar printre cunoștințele agenției s-ar putea să nu fie niciunul. Pleacă mesaje, răspunsurile vin într-o zi sau două, unii ghizi sunt liberi dar nu acoperă zona, alții o acoperă dar nu în italiană. Nimic din toate astea nu e neobișnuit. Așa arată o cerere precisă când informația e împrăștiată prin mințile și telefoanele oamenilor.
      </p>

      <h2>În străinătate se schimbă și regulile</h2>
      <p>
        Un ghid în afara țării agenției mai adaugă un strat. O agenție din România care trimite un grup la Lisabona sau la Istanbul poate vrea un ghid care vorbește română. Trebuie să respecte și regulile locale despre cine are voie să ghideze și unde.
      </p>
      <p>
        Regulile astea sunt locale.{" "}
        <Ext href={WFTGA}>Federația Mondială a Asociațiilor de Ghizi de Turism (WFTGA)</Ext> descrie ghidul de turism ca pe cineva care are, de regulă, o calificare pentru o anumită zonă, recunoscută de autoritatea competentă. La Londra, de exemplu, site-ul{" "}
        <Ext href={GUIDE_LONDON}>Guide London</Ext> spune că doar ghizii Blue Badge pot ghida grupuri din afară în obiective mari precum Westminster Abbey sau Turnul Londrei. Un ghid care vorbește perfect limba grupului s-ar putea totuși să nu aibă voie să ghideze în anumite obiective.
      </p>
      <p>
        <Ext href={FEG}>Federația Europeană a Asociațiilor de Ghizi de Turism (FEG)</Ext> îi trimite pe cei care caută un ghid calificat către asociațiile naționale membre, țară cu țară. E un drum corect, dar înseamnă un site și un set de contacte pentru fiecare țară.
      </p>

      <h2>Ce îți spune un atestat și ce nu</h2>
      <p>
        În România, ghidajul e o profesie reglementată. Conform HG 305/2001 și Ordinului 637/2004, ministerul de resort emite atestatul și ecusonul de ghid, în trei categorii: local, național și specializat. Potrivit{" "}
        <Ext href={EDIRECT}>paginii oficiale a procedurii</Ext>, ministerul ține un registru public al persoanelor care dețin atestat, publicat pe{" "}
        <Ext href={REGISTER}>turism.gov.ro</Ext>. În mai 2026, ministrul de resort a spus că România are aproape 9.000 de ghizi activi, peste 400 dintre ei atestați în acel an, după cum a{" "}
        <Ext href={DIGI24}>relatat Digi24</Ext>.
      </p>
      <p>
        Un registru e făcut ca să confirme cine are atestat. Asta contează: e primul lucru de verificat. Nu-i spune însă agenției cât de bine vorbește un ghid italiana, cum se descurcă cu un grup de doisprezece într-o zi lungă sau dacă răspunde repede. Agențiile pun de obicei asta cap la cap din recomandări și din colaborările anterioare:
      </p>
      <ul>
        <li>Categoria atestatului și dacă acoperă tipul de călătorie.</li>
        <li>Limbile vorbite și nivelul în fiecare.</li>
        <li>Zonele și temele pe care ghidul le cunoaște bine.</li>
        <li>Grupurile pe care le-a condus: tip, mărime, naționalitate.</li>
        <li>Recomandări de la agențiile cu care a lucrat.</li>
        <li>Cum facturează și cât de repede confirmă.</li>
      </ul>

      <h2>Cum arată lucrurile din partea ghidului</h2>
      <p>
        Ghizii își găsesc de lucru prin aceleași canale informale, deci vizibilitatea lor depinde de cine îi cunoaște deja. Pentru un ghid la început, unul mutat în alt oraș sau unul care lucrează într-o limbă mai rară, asta poate însemna competențe solide și un calendar gol.
      </p>
      <p>
        Ghizii atestați concurează și cu oameni care ghidează fără atestat. Federația Națională a Ghizilor de Turism din România (FNGTR), care reunește zece asociații regionale, a cerut un control mai ferm împotriva ghidajului neautorizat,{" "}
        <Ext href={SPOTMEDIA}>după cum relata SpotMedia în 2021</Ext>. Informațiile profesionale clare și verificabile îi ajută pe ghizii care au făcut pregătirea.
      </p>

      <h2>Detaliile care fac o colaborare să meargă</h2>
      <p>
        Să găsești ghidul e doar jumătate. Cealaltă jumătate e să stabilești detaliile, ca să nu fie nimeni surprins în ziua turului. N-am găsit date publice despre cum le stabilesc de obicei agențiile și ghizii, așa că lista de mai jos e o listă de verificare, nu o concluzie:
      </p>
      <ul>
        <li>Datele exacte, ora de început și de final și punctul de întâlnire.</li>
        <li>Itinerariul, inclusiv obiectivele care cer propriul ghid autorizat.</li>
        <li>Grupul: mărime, limbă, vârstă, mobilitate, interese speciale.</li>
        <li>Tariful și ce include: masă, transport, bilete de intrare, ore suplimentare.</li>
        <li>Condițiile de plată: când, cum și pe ce factură.</li>
        <li>Ce se întâmplă dacă grupul anulează sau ghidul nu poate veni.</li>
      </ul>
      <p>
        Cele mai multe se stabilesc la telefon sau pe chat. Dacă le scrii o dată, în același loc, eviți discuția în care fiecare își amintește altfel înțelegerea.
      </p>

      <h2>Unde ajunge istoricul</h2>
      <p>
        După câteva sezoane, ce știe o agenție despre ghizii ei stă în emailuri, în istoricul apelurilor și în conversații pe chat, de multe ori pe telefonul unui singur angajat. Cine se descurcă bine cu grupurile de elevi, cine vorbește germana mai bine decât spune CV-ul, cine întârzie mereu cu factura: informația e reală și se pierde ușor. Când pleacă omul care o știe, agenția o ia de la capăt.
      </p>
      <p>
        E aceeași problemă ca o cerere care nu devine niciodată un lead urmărit, despre care am scris în{" "}
        <Link href="/ro/blog/travel-agency-website-is-not-a-brochure">site-ul agenției ca parte din serviciu</Link>.
      </p>

      <h2>Cum ar putea arăta o organizare mai bună</h2>
      <p>
        Nimic din toate astea nu înlocuiește relațiile. Agențiile vor suna în continuare ghizii în care au încredere. Întrebarea e ce se întâmplă la al doilea telefon, când primul n-a mers.
      </p>
      <p>
        Ar ajuta câteva lucruri: profiluri de ghid care arată limbile, zonele, specializările și atestatul în același fel; căutare după limbă, zonă și dată; cereri care conțin de fiecare dată aceleași detalii; și un istoric al colaborărilor pe care agenția nu-l pierde. Unele asociații fac deja o parte din asta. Căutarea de pe Guide London, de exemplu, filtrează după dată, limbă, modul de deplasare, durată și temă.
      </p>

      <h2>De ce construim ghidu.ro</h2>
      <p>
        Am dat de problema asta tot mai des în discuțiile cu agenții și ghizi, așa că WebbingHUB construiește{" "}
        <Ext href={GHIDU}>ghidu.ro</Ext>, un loc în care agențiile de turism și ghizii români, din țară sau din străinătate, se pot găsi unii pe alții. Ghizii își fac un profil cu limbile, zonele și experiența lor și aleg cine îl vede. Agențiile caută după limbă, regiune și tip de serviciu și îi contactează direct, fără comision. Se deschide pe 5 ianuarie 2027.
      </p>
      <p>
        Încă n-a rezolvat nimic. Dacă ajută sau nu depinde de cât de util le va fi ghizilor și agențiilor, iar primul sezon o să ne învețe multe.
      </p>
      <p>
        <strong>
          Cele mai bune colaborări vor începe tot cu încredere. Scopul e ca ghidul potrivit să nu mai depindă de faptul că îl cunoști deja.
        </strong>
      </p>

      <h2>Surse</h2>
      <ul>
        <li><Ext href={EDIRECT}>eDirect: procedura privind emiterea atestatelor și ecusoanelor de ghid de turism</Ext></li>
        <li><Ext href={REGISTER}>Ministerul Economiei, Digitalizării, Antreprenoriatului și Turismului: atestat și ecuson ghid de turism</Ext></li>
        <li><Ext href={DIGI24}>Digi24: Ministerul Economiei schimbă regulile pentru ghizii turistici</Ext></li>
        <li><Ext href={SPOTMEDIA}>SpotMedia: ghizii turistici acuză autoritățile că i-au abandonat, februarie 2021</Ext></li>
        <li><Ext href={WFTGA}>WFTGA: tourist guide vs tour guide (în engleză)</Ext></li>
        <li><Ext href={FEG}>FEG: Looking for a tourist guide in Europe (în engleză)</Ext></li>
        <li><Ext href={GUIDE_LONDON}>Guide London: Find a guide (în engleză)</Ext></li>
      </ul>
    </>
  );
}

function BodyEs() {
  return (
    <>
      <p>
        Es alguien con quien el dueño trabaja desde hace años, un guía que recomendó un colega o un nombre que llegó por un mensaje en un grupo de WhatsApp. Para muchas agencias esto funciona bien. Los guías son conocidos, la confianza ya existe y una llamada resuelve la fecha.
      </p>
      <p>
        El problema empieza cuando la llamada no lo resuelve. El guía habitual está ocupado. El grupo quiere un idioma que nadie del círculo de la agencia habla. El itinerario va a una zona donde la agencia casi nunca envía gente. Ahí encontrar un guía deja de ser una llamada y se convierte en una búsqueda, y la mayoría de las agencias no tiene un buen sitio donde buscar.
      </p>

      <h2>Cómo suele ser la búsqueda</h2>
      <p>
        Lo que sigue es lo que hemos visto y oído de agencias y guías, no un estudio. No describe a todas las agencias.
      </p>
      <p>
        El primer paso es la lista propia de la agencia: los guías con los que ya ha trabajado. Después vienen los colegas de otras agencias, los socios locales en el destino y los grupos de mensajería donde guías y agencias publican peticiones y disponibilidad. Las recomendaciones pesan mucho, porque llegan con una garantía implícita de alguien en quien la agencia confía.
      </p>
      <p>
        Todos estos canales tienen algo en común: solo llegan a gente que alguien ya conoce. Un guía bien preparado que no está en el grupo adecuado, o que acaba de empezar a trabajar con agencias, es casi invisible.
      </p>

      <h2>Cuando la petición se vuelve concreta</h2>
      <aside className={styles.hypothetical}>
        <p>
          <strong>Ejemplo ilustrativo.</strong> Un grupo de doce personas de Italia, tres días en Maramureș en mayo, con un día de senderismo. La agencia necesita un guía que hable bien italiano, conozca la zona, tenga la acreditación adecuada para el día de montaña y esté libre esas fechas.
        </p>
      </aside>
      <p>
        Cada condición reduce la lista. Todas juntas pueden dejar muy pocos nombres, y puede que ninguno esté entre los contactos de la agencia. Salen mensajes, las respuestas llegan en un día o dos, algunos guías están libres pero no cubren la zona, otros la cubren pero no en italiano. Nada de esto es raro. Así es una petición concreta cuando la información está repartida entre la memoria y los teléfonos de la gente.
      </p>

      <h2>En el extranjero cambian también las normas</h2>
      <p>
        Buscar un guía fuera del país de la agencia añade otra capa. Una agencia rumana que envía un grupo a Lisboa o a Estambul puede querer un guía que hable rumano. También tiene que respetar las normas locales sobre quién puede guiar y dónde.
      </p>
      <p>
        Esas normas son locales. La{" "}
        <Ext href={WFTGA}>Federación Mundial de Asociaciones de Guías Turísticos (WFTGA)</Ext> describe al guía turístico como alguien que normalmente tiene una cualificación para una zona concreta, reconocida por la autoridad competente. En Londres, por ejemplo, la web de{" "}
        <Ext href={GUIDE_LONDON}>Guide London</Ext> dice que solo los guías Blue Badge pueden guiar grupos externos en lugares como la Abadía de Westminster o la Torre de Londres. Un guía que habla perfectamente el idioma del grupo puede, aun así, no estar autorizado a guiar dentro de ciertos lugares.
      </p>
      <p>
        La <Ext href={FEG}>Federación Europea de Asociaciones de Guías Turísticos (FEG)</Ext> remite a quien busca un guía cualificado a sus asociaciones nacionales miembros, país por país. Es un buen camino, pero supone una web y unos contactos distintos para cada país.
      </p>

      <h2>Lo que dice una acreditación, y lo que no</h2>
      <p>
        En Rumanía, la profesión de guía está regulada. Según la HG 305/2001 y la Orden 637/2004, el ministerio competente en turismo expide la acreditación y la credencial de guía en tres categorías: local, nacional y especializado. Según la{" "}
        <Ext href={EDIRECT}>página oficial del procedimiento</Ext>, el ministerio mantiene un registro público de las personas acreditadas, publicado en{" "}
        <Ext href={REGISTER}>turism.gov.ro</Ext>. En mayo de 2026, el ministro competente dijo que Rumanía tiene casi 9.000 guías en activo, más de 400 de ellos acreditados ese año, según{" "}
        <Ext href={DIGI24}>informó Digi24</Ext>.
      </p>
      <p>
        Un registro sirve para confirmar quién tiene acreditación. Eso importa: es lo primero que hay que comprobar. Pero no le dice a la agencia qué tal habla italiano un guía, cómo lleva a un grupo de doce en un día largo o si contesta rápido. Las agencias suelen reconstruirlo a partir de referencias y trabajos anteriores:
      </p>
      <ul>
        <li>La categoría de la acreditación y si cubre el tipo de viaje.</li>
        <li>Los idiomas y el nivel en cada uno.</li>
        <li>Las zonas y los temas que el guía conoce bien.</li>
        <li>Los grupos que ha llevado: tipo, tamaño, nacionalidad.</li>
        <li>Referencias de agencias con las que ha trabajado.</li>
        <li>Cómo factura y con qué rapidez confirma.</li>
      </ul>

      <h2>Desde el lado del guía</h2>
      <p>
        Los guías encuentran trabajo por los mismos canales informales, así que su visibilidad depende de quién los conoce ya. Para un guía que empieza, que se ha mudado de ciudad o que trabaja en un idioma menos común, eso puede significar buena preparación y un calendario vacío.
      </p>
      <p>
        Los guías acreditados compiten además con personas que guían sin acreditación. La federación nacional de guías de Rumanía, FNGTR, que agrupa a diez asociaciones regionales, ha pedido un control más firme contra el guiado no autorizado,{" "}
        <Ext href={SPOTMEDIA}>según publicó SpotMedia en 2021</Ext>. Una información profesional clara y comprobable ayuda a los guías que se han formado.
      </p>

      <h2>Los detalles que hacen que una colaboración funcione</h2>
      <p>
        Encontrar al guía es la mitad. La otra mitad es acordar los detalles para que nadie se lleve sorpresas el día del tour. No hemos encontrado datos publicados sobre cómo suelen acordarlos agencias y guías, así que la lista siguiente es una lista de comprobación, no una conclusión:
      </p>
      <ul>
        <li>Fechas exactas, horas de inicio y fin y punto de encuentro.</li>
        <li>El itinerario, incluidos los lugares que exigen su propio guía autorizado.</li>
        <li>El grupo: tamaño, idioma, edad, movilidad, intereses especiales.</li>
        <li>La tarifa y lo que incluye: comidas, transporte, entradas, horas extra.</li>
        <li>Las condiciones de pago: cuándo, cómo y contra qué factura.</li>
        <li>Qué pasa si el grupo cancela o el guía no puede ir.</li>
      </ul>
      <p>
        La mayoría se acuerda por teléfono o por chat. Dejarlo por escrito una vez, en un mismo sitio, evita la conversación en la que cada parte recuerda el acuerdo de forma distinta.
      </p>

      <h2>Dónde acaba el historial</h2>
      <p>
        Tras unas cuantas temporadas, lo que una agencia sabe de sus guías vive en hilos de correo, registros de llamadas e historiales de chat, a menudo en el teléfono de un solo empleado. Quién funciona bien con grupos escolares, quién habla alemán mejor de lo que dice su CV, quién siempre manda tarde la factura: ese conocimiento es real y se pierde con facilidad. Cuando se va la persona que lo tiene, la agencia vuelve a empezar.
      </p>
      <p>
        Es el mismo problema que una solicitud que nunca se convierte en un contacto gestionado, del que escribimos en{" "}
        <Link href="/es/blog/travel-agency-website-is-not-a-brochure">la web de una agencia como parte del servicio</Link>.
      </p>

      <h2>Cómo podría ser una organización mejor</h2>
      <p>
        Nada de esto sustituye a las relaciones. Las agencias seguirán llamando a los guías en los que confían. La cuestión es qué pasa en la segunda llamada, cuando la primera no ha funcionado.
      </p>
      <p>
        Ayudarían algunas cosas: perfiles de guía que muestren idiomas, zonas, especialidades y acreditación de la misma manera; búsqueda por idioma, zona y fecha; peticiones que lleven siempre los mismos detalles; y un historial de colaboraciones que la agencia no pierda. Algunas asociaciones ya hacen parte de esto. La búsqueda de Guide London, por ejemplo, filtra por fecha, idioma, forma de desplazamiento, duración y tema.
      </p>

      <h2>Por qué construimos ghidu.ro</h2>
      <p>
        Nos encontramos este problema una y otra vez en conversaciones con agencias y guías, así que WebbingHUB está construyendo{" "}
        <Ext href={GHIDU}>ghidu.ro</Ext>, un lugar donde las agencias de viajes y los guías rumanos, en Rumanía o en el extranjero, pueden encontrarse. Los guías crean un perfil con sus idiomas, zonas y experiencia, y eligen quién puede verlo. Las agencias buscan por idioma, región y tipo de servicio, y contactan directamente con los guías, sin comisión. Abre el 5 de enero de 2027.
      </p>
      <p>
        Todavía no ha resuelto nada. Que ayude o no depende de que a guías y agencias les resulte útil, y esperamos aprender mucho de la primera temporada.
      </p>
      <p>
        <strong>
          Las mejores colaboraciones seguirán empezando por la confianza. El objetivo es que encontrar al guía adecuado deje de depender de que ya lo conozcas.
        </strong>
      </p>

      <h2>Fuentes</h2>
      <ul>
        <li><Ext href={EDIRECT}>eDirect: procedimiento de acreditación de guías de turismo (en rumano)</Ext></li>
        <li><Ext href={REGISTER}>Ministerio de Economía, Digitalización, Emprendimiento y Turismo de Rumanía: acreditación de guía (en rumano)</Ext></li>
        <li><Ext href={DIGI24}>Digi24: el ministerio cambia las normas para los guías (en rumano)</Ext></li>
        <li><Ext href={SPOTMEDIA}>SpotMedia: los guías acusan a las autoridades de abandonarlos, febrero de 2021 (en rumano)</Ext></li>
        <li><Ext href={WFTGA}>WFTGA: tourist guide vs tour guide (en inglés)</Ext></li>
        <li><Ext href={FEG}>FEG: Looking for a tourist guide in Europe (en inglés)</Ext></li>
        <li><Ext href={GUIDE_LONDON}>Guide London: Find a guide (en inglés)</Ext></li>
      </ul>
    </>
  );
}

export const bodies: Record<BlogLocale, () => JSX.Element> = { en: BodyEn, ro: BodyRo, es: BodyEs };

import type { ReactNode } from "react";
import type { BlogLocale } from "@/i18n/config";
import styles from "@/app/blog/travel-agency-website-is-not-a-brochure/page.module.css";

export const PUBLISHED = "2026-12-08";
const ALVIREYA_URL = "https://alvireya.webbinghub.io/";
const BAYMARD = "https://baymard.com/research-articles/travel-site-ux-best-practices";
const CBI = "https://www.cbi.eu/market-information/tourism/tutorial-successful-tourism-company-online";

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
    seoTitle: "A Travel Agency Website Is Part of the Service, Not a Brochure",
    description:
      "Most travel agencies don't need a prettier website. They need one that helps people choose, trust the agency and take the next step. Here is what that means.",
    h1: "Your Travel Agency's Website Is Not a Brochure",
    lead: "Most agencies don't need a prettier website. They need one that helps people choose, trust them and book.",
    section: "Travel websites",
    crumb: "Travel agency website",
    homeName: "Home",
    keywords: ["travel agency website", "travel website design", "travel agency website UX", "travel agency enquiries"],
    date: "8 December 2026",
    read: "5 min read",
    reviewed: "Checked 8 December 2026.",
    reviewedNote: "Linked pages change.",
    wordCount: 1080,
  },
  ro: {
    seoTitle: "Site-ul agenției de turism face parte din serviciu. Nu e o broșură",
    description:
      "Majoritatea agențiilor de turism nu au nevoie de un site mai frumos. Au nevoie de unul care îi ajută pe oameni să aleagă, să aibă încredere și să facă pasul următor.",
    h1: "Site-ul agenției tale de turism nu e o broșură",
    lead: "Majoritatea agențiilor nu au nevoie de un site mai frumos. Au nevoie de unul care îi ajută pe oameni să aleagă, să aibă încredere și să rezerve.",
    section: "Site-uri de turism",
    crumb: "Site pentru agenția de turism",
    homeName: "Acasă",
    keywords: ["site agenție de turism", "design site de turism", "UX site agenție de turism", "cereri de ofertă turism"],
    date: "8 decembrie 2026",
    read: "5 min de citit",
    reviewed: "Verificat pe 8 decembrie 2026.",
    reviewedNote: "Paginile din linkuri se schimbă.",
    wordCount: 1110,
  },
  es: {
    seoTitle: "La web de una agencia de viajes es parte del servicio, no un folleto",
    description:
      "La mayoría de las agencias de viajes no necesitan una web más bonita. Necesitan una que ayude a elegir, a confiar en la agencia y a dar el siguiente paso.",
    h1: "La web de tu agencia de viajes no es un folleto",
    lead: "La mayoría de las agencias no necesitan una web más bonita. Necesitan una que ayude a la gente a elegir, a confiar en ellas y a reservar.",
    section: "Webs de viajes",
    crumb: "Web de agencia de viajes",
    homeName: "Home",
    keywords: ["web de agencia de viajes", "diseño web de viajes", "UX de web de agencia de viajes", "solicitudes de agencia de viajes"],
    date: "8 de diciembre de 2026",
    read: "5 min de lectura",
    reviewed: "Comprobado el 8 de diciembre de 2026.",
    reviewedNote: "Las páginas enlazadas cambian.",
    wordCount: 1150,
  },
};

function BodyEn() {
  return (
    <>
      <p>
        A familiar pattern: an agency pays for a new website. Modern design, a destination photo on the homepage, some packages, a contact form. Everyone likes how it looks. A few months later it still does what the old site did. It shows information and waits for someone to get in touch.
      </p>
      <p>
        The design is rarely the problem. The assumption is. The site was built as a brochure, and a brochure has one job: show what is available. A website can do more. It can help a visitor work out what they want, see why this agency is worth trusting, compare options, settle doubts and take a next step. That makes it part of how the agency sells.
      </p>

      <h2>People arrive at different points in a decision</h2>
      <p>
        Some know what they want: a week in Greece, a city break in Italy, a family holiday in the school break. Some only know they need a holiday. They don&apos;t know the destination, the budget, or whether an organised tour beats travelling on their own.
      </p>
      <p>Many agency sites treat both the same way: a list of offers, destination pages and a generic &ldquo;Contact us&rdquo;.</p>
      <p>
        A better site serves three visitors. One needs ideas. One needs facts. One is comparing two offers and wants reassurance before spending several thousand euros. That doesn&apos;t mean building a large booking platform. It means knowing what each of them needs and putting it where they look.
      </p>

      <h2>A photograph is not a reason to book with you</h2>
      <p>
        Travel is emotional, and photography matters. But a photo doesn&apos;t say why someone should book through you rather than anyone else.
      </p>
      <aside className={styles.hypothetical}>
        <p>
          <strong>Illustrative example.</strong> Two agencies promote the Amalfi Coast. The first shows a photo and the line &ldquo;Discover the beauty of Italy.&rdquo; The second says who the trip suits, what makes the itinerary worth it, what is included, how flexible it is and what the agency arranges.
        </p>
      </aside>
      <p>Both look good. Only the second gives the visitor a reason to keep talking.</p>
      <p>
        The site should show what makes the agency valuable: knowledge of the destination, supplier relationships, personal recommendations, attention to detail, and the ability to organise a complicated trip without making it complicated for the customer. Those are part of the product.
      </p>

      <h2>The competition is not only other agencies</h2>
      <p>
        A traveller can find a destination on Instagram, compare hotels on a booking platform, read reviews somewhere else and only then open your site. By then you have a short window to show why you belong in the decision.
      </p>
      <p>
        Repeating the same hotel and destination information doesn&apos;t use that window. Context does: which of twenty hotels suit families, which are quiet, which are close to what the customer wants to see, which are better value for this trip. That is where the agency&apos;s knowledge becomes visible, and the site can show it before anyone speaks to an advisor.
      </p>

      <h2>Every important page should say what happens next</h2>
      <p>
        The right next step depends on the business. A boutique agency selling tailor-made trips wants a conversation with an advisor. A tour operator with fixed departures needs itineraries, dates, availability and booking. An agency with several kinds of travel may need a separate path for each audience.
      </p>
      <p>
        There is no template, but one rule holds: no important page should be a dead end. A destination page points somewhere. An offer states what is included and what isn&apos;t. An enquiry form says what happens after it is sent. A booking flow shows the price, the steps and the conditions.
      </p>
      <p>
        Small usability choices become commercial ones here. In a{" "}
        <Ext href={BAYMARD}>July 2025 article</Ext> drawing on its testing of accommodation and tour sites, Baymard Institute reported that 40% of the sites lacked the industry-specific filters users expect, up to 83% did not always give full tour details, 57% did not always show a map of the meeting point, and 85% did not always link to third-party reviews.
      </p>
      <p>
        Not every agency needs every feature. But missing information leaves doubt, and doubt rarely helps when someone is deciding whether to spend money on a trip.
      </p>

      <h2>Technology should make the agency more personal</h2>
      <p>
        A modern site can connect search, supplier information, availability, enquiries, customer data and internal workflows. It can help visitors find relevant offers and move from ideas to planning without starting over.
      </p>
      <p>
        AI can add better discovery, recommendations and conversation. It should not become the attraction. A chatbot that gives generic answers is not an improvement. Recommending the wrong holidays is not personalisation. A search with more filters is not progress if it is harder to use.
      </p>
      <p>
        The test is simple: does it make the customer&apos;s decision easier, or does it only add a feature? The advisor still matters. The site makes their expertise available earlier, more consistently and to more people.
      </p>

      <h2>The work continues after the visitor leaves</h2>
      <p>
        A visitor sends an enquiry. Then what? Does it reach the right person? Does the advisor have enough to understand the request? Does the customer know when to expect an answer? Can the agency follow up without losing the thread?
      </p>
      <p>
        The site should connect to how the agency works. Enquiries should become leads that someone manages, not loose emails. What the customer said they prefer should reach the advisor. Booking details should not be copied by hand between systems.
      </p>
      <p>
        This is where a website and travel technology meet. Customers see the front end. The systems behind it decide how well the agency can respond. A good-looking site on top of slow internal processes will show those processes up.
      </p>

      <h2>Selling confidence, not only holidays</h2>
      <p>
        An agency doesn&apos;t only sell a room, a flight or a package. It sells confidence that the trip is right, that the details are handled and that someone will help if something goes wrong.
      </p>
      <p>
        The site should carry that. It should make the specialisation clear, show real expertise instead of slogans, present offers so they can be compared, make the next step obvious, and connect what happens online with the service the agency actually gives.
      </p>

      <h2>Where ALVIREYA fits</h2>
      <p>
        ALVIREYA is a concept we built to explore these ideas: an interactive website for a travel agency, with a guided trip planner and a booking flow. It is not a real agency. The hotels and prices are fictional. The trip planner is a simulated demo that runs fixed rules in your browser, with no AI model involved, and nothing gets booked.
      </p>
      <p>
        What it shows is a direction: a site that helps people decide, not only one that displays offers. The goal isn&apos;t to make every agency look like a large booking platform. It&apos;s to give each agency a site that shows what makes it different, and makes that difference easy to see.
      </p>
      <p>
        <strong>
          The best travel agency website isn&apos;t the one with the most impressive homepage. It&apos;s the one that takes the right customer from &ldquo;I&apos;m thinking about travelling&rdquo; to &ldquo;These are the people I want to plan this trip with.&rdquo;
        </strong>
      </p>
      <p>
        You can <Ext href={ALVIREYA_URL}>try the ALVIREYA concept</Ext>.
      </p>

      <h2>Further reading</h2>
      <ul>
        <li>
          <Ext href={BAYMARD}>Baymard Institute: 5 UX best practices for travel accommodation and tours &amp; experiences sites</Ext>
        </li>
        <li>
          <Ext href={CBI}>CBI: Tutorial on how to be a successful tourism company online</Ext>
        </li>
      </ul>
    </>
  );
}

function BodyRo() {
  return (
    <>
      <p>
        Un tipar cunoscut: o agenție plătește un site nou. Design modern, o fotografie cu o destinație pe prima pagină, câteva pachete, un formular de contact. Tuturor le place cum arată. După câteva luni, face tot ce făcea și site-ul vechi. Arată informații și așteaptă să-l contacteze cineva.
      </p>
      <p>
        Rareori problema e designul. Problema e presupunerea de la care s-a pornit. Site-ul a fost construit ca o broșură, iar o broșură are un singur rost: să arate ce există. Un site poate face mai mult. Îl poate ajuta pe vizitator să-și dea seama ce vrea, să vadă de ce merită să aibă încredere în agenție, să compare variante, să-și lămurească îndoielile și să facă un pas mai departe. Asta îl face parte din felul în care vinde agenția.
      </p>

      <h2>Oamenii ajung în puncte diferite ale unei decizii</h2>
      <p>
        Unii știu ce vor: o săptămână în Grecia, un city break în Italia, o vacanță cu familia în vacanța școlară. Alții știu doar că au nevoie de concediu. Nu știu destinația, bugetul sau dacă un circuit organizat e mai bun decât o călătorie pe cont propriu.
      </p>
      <p>Multe site-uri de agenție îi tratează pe toți la fel: o listă de oferte, pagini de destinații și un „Contactează-ne” generic.</p>
      <p>
        Un site mai bun servește trei vizitatori. Unul are nevoie de idei. Unul are nevoie de informații concrete. Unul compară două oferte și vrea să fie liniștit înainte să cheltuiască câteva mii de euro. Asta nu înseamnă o platformă mare de rezervări. Înseamnă să știi de ce are nevoie fiecare și să pui informația acolo unde o caută.
      </p>

      <h2>O fotografie nu e un motiv să rezerve la tine</h2>
      <p>
        Călătoriile țin de emoție, iar fotografia contează. Dar o fotografie nu spune de ce ar rezerva cineva prin agenția ta și nu prin altcineva.
      </p>
      <aside className={styles.hypothetical}>
        <p>
          <strong>Exemplu ilustrativ.</strong> Două agenții promovează Coasta Amalfi. Prima arată o fotografie și titlul „Descoperă frumusețea Italiei.” A doua spune pentru cine e potrivită călătoria, de ce merită itinerariul, ce e inclus, cât de flexibil e și ce organizează agenția.
        </p>
      </aside>
      <p>Amândouă arată bine. Doar a doua îi dă vizitatorului un motiv să continue discuția.</p>
      <p>
        Site-ul ar trebui să arate ce face agenția valoroasă: cunoașterea destinației, relațiile cu furnizorii, recomandările personale, atenția la detalii și capacitatea de a organiza o călătorie complicată fără s-o facă complicată pentru client. Toate fac parte din produs.
      </p>

      <h2>Concurența nu sunt doar alte agenții</h2>
      <p>
        Un călător poate găsi o destinație pe Instagram, poate compara hoteluri pe o platformă de rezervări, poate citi recenzii în altă parte și abia apoi să-ți deschidă site-ul. Atunci ai puțin timp să arăți de ce meriți un loc în decizie.
      </p>
      <p>
        Aceleași informații despre hoteluri și destinații nu folosesc acest timp. Contextul, da: care dintre douăzeci de hoteluri sunt bune pentru familii, care sunt liniștite, care sunt aproape de ce vrea clientul să vadă, care oferă mai mult pentru banii acestei călătorii. Acolo devin vizibile cunoștințele agenției, iar site-ul le poate arăta înainte ca cineva să vorbească cu un consultant.
      </p>

      <h2>Fiecare pagină importantă ar trebui să spună ce urmează</h2>
      <p>
        Pasul potrivit depinde de afacere. O agenție boutique care vinde călătorii la comandă vrea o discuție cu un consultant. Un tour operator cu plecări fixe are nevoie de itinerarii, date, disponibilitate și rezervare. O agenție cu mai multe tipuri de călătorii poate avea nevoie de câte un drum pentru fiecare public.
      </p>
      <p>
        Nu există un șablon, dar o regulă rămâne: nicio pagină importantă nu ar trebui să fie o fundătură. O pagină de destinație duce undeva. O ofertă spune ce e inclus și ce nu. Un formular de cerere spune ce se întâmplă după trimitere. Un flux de rezervare arată prețul, pașii și condițiile.
      </p>
      <p>
        Aici, deciziile mici de utilizabilitate devin decizii comerciale. Într-un{" "}
        <Ext href={BAYMARD}>articol din iulie 2025</Ext>, bazat pe testele sale pe site-uri de cazare și de tururi, Baymard Institute arăta că 40% dintre site-uri nu aveau filtrele specifice domeniului pe care le așteaptă utilizatorii, până la 83% nu dădeau mereu detalii complete despre tururi, 57% nu arătau mereu o hartă a punctului de întâlnire, iar 85% nu trimiteau mereu către recenzii independente.
      </p>
      <p>
        Nu orice agenție are nevoie de toate. Dar informația care lipsește lasă loc de îndoială, iar îndoiala rar ajută când cineva decide dacă dă bani pe o călătorie.
      </p>

      <h2>Tehnologia ar trebui să facă agenția mai personală</h2>
      <p>
        Un site modern poate lega căutarea, informațiile de la furnizori, disponibilitatea, cererile, datele clienților și fluxurile interne. Îi poate ajuta pe vizitatori să găsească oferte relevante și să treacă de la idei la planificare fără s-o ia de la capăt.
      </p>
      <p>
        AI-ul poate aduce descoperire mai bună, recomandări și conversație. Nu trebuie să devină atracția principală. Un chatbot cu răspunsuri generice nu e un progres. Să recomanzi vacanțele greșite nu e personalizare. O căutare cu mai multe filtre nu e un progres dacă e mai greu de folosit.
      </p>
      <p>
        Testul e simplu: îi ușurează clientului decizia sau doar mai adaugă o funcție? Consultantul contează în continuare. Site-ul face ca experiența lui să fie disponibilă mai devreme, mai constant și pentru mai mulți oameni.
      </p>

      <h2>Munca nu se oprește când vizitatorul pleacă</h2>
      <p>
        Un vizitator trimite o cerere. Și apoi? Ajunge la persoana potrivită? Are consultantul destule informații ca să înțeleagă ce se cere? Știe clientul când să aștepte un răspuns? Poate agenția să revină fără să piardă firul?
      </p>
      <p>
        Site-ul ar trebui să se lege de felul în care lucrează agenția. Cererile ar trebui să devină lead-uri de care se ocupă cineva, nu emailuri rătăcite. Ce a spus clientul că preferă ar trebui să ajungă la consultant. Detaliile rezervării nu ar trebui copiate de mână dintr-un sistem în altul.
      </p>
      <p>
        Aici se întâlnesc site-ul și tehnologia de turism. Clienții văd partea din față. Sistemele din spate decid cât de bine poate răspunde agenția. Un site arătos peste procese interne lente va scoate la iveală acele procese.
      </p>

      <h2>Vinzi încredere, nu doar vacanțe</h2>
      <p>
        O agenție nu vinde doar o cameră, un zbor sau un pachet. Vinde încrederea că vacanța e cea potrivită, că detaliile sunt rezolvate și că cineva te ajută dacă ceva nu merge cum trebuie.
      </p>
      <p>
        Site-ul ar trebui să transmită asta. Să arate clar specializarea, să arate experiență reală în loc de sloganuri, să prezinte ofertele astfel încât să poată fi comparate, să facă evident pasul următor și să lege ce se întâmplă online de serviciul pe care agenția îl oferă de fapt.
      </p>

      <h2>Unde intră ALVIREYA</h2>
      <p>
        ALVIREYA e un concept pe care l-am construit ca să explorăm aceste idei: un site interactiv pentru o agenție de turism, cu un planificator de călătorii ghidat și un flux de rezervare. Nu e o agenție reală. Hotelurile și prețurile sunt inventate. Planificatorul e o demonstrație simulată care rulează reguli fixe în browserul tău, fără vreun model AI, și nu se rezervă nimic.
      </p>
      <p>
        Ce arată e o direcție: un site care îi ajută pe oameni să decidă, nu doar unul care afișează oferte. Scopul nu e ca fiecare agenție să arate ca o platformă mare de rezervări. Scopul e ca fiecare agenție să aibă un site care arată ce o face diferită și face diferența ușor de văzut.
      </p>
      <p>
        <strong>
          Cel mai bun site de agenție de turism nu e cel cu cea mai impresionantă primă pagină. E cel care duce clientul potrivit de la „Mă gândesc să plec undeva” la „Cu oamenii ăștia vreau să-mi plănuiesc călătoria.”
        </strong>
      </p>
      <p>
        Poți <Ext href={ALVIREYA_URL}>încerca conceptul ALVIREYA</Ext>.
      </p>

      <h2>Lecturi suplimentare</h2>
      <ul>
        <li>
          <Ext href={BAYMARD}>Baymard Institute: 5 bune practici UX pentru site-uri de cazare și de tururi (în engleză)</Ext>
        </li>
        <li>
          <Ext href={CBI}>CBI: cum să ai succes online ca firmă de turism (în engleză)</Ext>
        </li>
      </ul>
    </>
  );
}

function BodyEs() {
  return (
    <>
      <p>
        Un patrón conocido: una agencia paga una web nueva. Diseño moderno, una foto de destino en la portada, algunos paquetes, un formulario de contacto. A todos les gusta cómo se ve. Unos meses después sigue haciendo lo mismo que la web anterior. Muestra información y espera a que alguien escriba.
      </p>
      <p>
        El problema rara vez es el diseño. Es la idea de partida. La web se hizo como un folleto, y un folleto tiene una sola función: mostrar lo que hay. Una web puede hacer más. Puede ayudar a un visitante a saber qué quiere, ver por qué esta agencia merece su confianza, comparar opciones, resolver dudas y dar el siguiente paso. Eso la convierte en parte de cómo vende la agencia.
      </p>

      <h2>La gente llega en momentos distintos de una decisión</h2>
      <p>
        Algunos saben lo que quieren: una semana en Grecia, una escapada a Italia, unas vacaciones en familia durante las vacaciones escolares. Otros solo saben que necesitan unas vacaciones. No saben el destino, el presupuesto ni si un circuito organizado es mejor que viajar por su cuenta.
      </p>
      <p>Muchas webs de agencia tratan a todos igual: una lista de ofertas, páginas de destino y un «Contáctanos» genérico.</p>
      <p>
        Una web mejor atiende a tres visitantes. Uno necesita ideas. Otro necesita datos. Otro compara dos ofertas y quiere tranquilidad antes de gastar varios miles de euros. Eso no significa construir una gran plataforma de reservas. Significa saber qué necesita cada uno y ponerlo donde lo busca.
      </p>

      <h2>Una foto no es un motivo para reservar contigo</h2>
      <p>
        Viajar es emocional y la fotografía importa. Pero una foto no explica por qué alguien debería reservar contigo y no con otro.
      </p>
      <aside className={styles.hypothetical}>
        <p>
          <strong>Ejemplo ilustrativo.</strong> Dos agencias promocionan la Costa Amalfitana. La primera muestra una foto y la frase «Descubre la belleza de Italia». La segunda explica para quién es el viaje, qué hace interesante el itinerario, qué incluye, cuánta flexibilidad tiene y qué organiza la agencia.
        </p>
      </aside>
      <p>Las dos se ven bien. Solo la segunda le da al visitante un motivo para seguir hablando.</p>
      <p>
        La web debería mostrar lo que hace valiosa a la agencia: conocimiento del destino, relación con los proveedores, recomendaciones personales, atención al detalle y la capacidad de organizar un viaje complicado sin complicárselo al cliente. Todo eso forma parte del producto.
      </p>

      <h2>La competencia no son solo otras agencias</h2>
      <p>
        Un viajero puede descubrir un destino en Instagram, comparar hoteles en una plataforma de reservas, leer opiniones en otro sitio y solo entonces abrir tu web. En ese momento tienes poco tiempo para demostrar por qué mereces un lugar en la decisión.
      </p>
      <p>
        Repetir la misma información de hoteles y destinos no aprovecha ese momento. El contexto sí: cuáles de veinte hoteles van bien para familias, cuáles son tranquilos, cuáles están cerca de lo que el cliente quiere ver, cuáles salen mejor para este viaje. Ahí se ve el conocimiento de la agencia, y la web puede mostrarlo antes de que nadie hable con un asesor.
      </p>

      <h2>Cada página importante debería decir qué viene después</h2>
      <p>
        El siguiente paso adecuado depende del negocio. Una agencia boutique de viajes a medida quiere una conversación con un asesor. Un turoperador con salidas fijas necesita itinerarios, fechas, disponibilidad y reserva. Una agencia con varios tipos de viaje puede necesitar un camino distinto para cada público.
      </p>
      <p>
        No hay plantilla, pero hay una regla: ninguna página importante debería ser un callejón sin salida. Una página de destino lleva a algún sitio. Una oferta dice qué incluye y qué no. Un formulario de solicitud explica qué pasa después de enviarlo. Un proceso de reserva muestra el precio, los pasos y las condiciones.
      </p>
      <p>
        Aquí las pequeñas decisiones de usabilidad se vuelven comerciales. En un{" "}
        <Ext href={BAYMARD}>artículo de julio de 2025</Ext> basado en sus pruebas de webs de alojamiento y de tours, Baymard Institute señalaba que el 40% de las webs no tenía los filtros específicos del sector que los usuarios esperan, hasta el 83% no siempre daba todos los detalles del tour, el 57% no siempre mostraba un mapa del punto de encuentro y el 85% no siempre enlazaba a opiniones de terceros.
      </p>
      <p>
        No todas las agencias necesitan todo. Pero la información que falta deja dudas, y las dudas rara vez ayudan cuando alguien decide si gastar dinero en un viaje.
      </p>

      <h2>La tecnología debería hacer la agencia más cercana</h2>
      <p>
        Una web moderna puede conectar la búsqueda, la información de proveedores, la disponibilidad, las solicitudes, los datos de clientes y los flujos internos. Puede ayudar a los visitantes a encontrar ofertas relevantes y pasar de las ideas a la planificación sin empezar de cero.
      </p>
      <p>
        La IA puede aportar mejor descubrimiento, recomendaciones y conversación. No debería convertirse en el reclamo principal. Un chatbot con respuestas genéricas no es una mejora. Recomendar las vacaciones equivocadas no es personalización. Una búsqueda con más filtros no es un avance si cuesta más usarla.
      </p>
      <p>
        La prueba es sencilla: ¿hace más fácil la decisión del cliente o solo añade una función? El asesor sigue importando. La web pone su experiencia al alcance antes, de forma más constante y para más personas.
      </p>

      <h2>El trabajo sigue cuando el visitante se va</h2>
      <p>
        Un visitante envía una solicitud. ¿Y luego? ¿Llega a la persona adecuada? ¿Tiene el asesor información suficiente para entender lo que se pide? ¿Sabe el cliente cuándo esperar una respuesta? ¿Puede la agencia hacer seguimiento sin perder el hilo?
      </p>
      <p>
        La web debería conectarse con la forma de trabajar de la agencia. Las solicitudes deberían convertirse en contactos que alguien gestiona, no en correos sueltos. Lo que el cliente dijo que prefiere debería llegar al asesor. Los datos de la reserva no deberían copiarse a mano de un sistema a otro.
      </p>
      <p>
        Aquí se encuentran la web y la tecnología de viajes. Los clientes ven la parte visible. Los sistemas de detrás deciden lo bien que puede responder la agencia. Una web bonita sobre procesos internos lentos acabará dejando esos procesos en evidencia.
      </p>

      <h2>Vender confianza, no solo vacaciones</h2>
      <p>
        Una agencia no vende solo una habitación, un vuelo o un paquete. Vende la confianza de que el viaje es el adecuado, de que los detalles están resueltos y de que alguien ayudará si algo sale mal.
      </p>
      <p>
        La web debería transmitir eso. Dejar clara la especialización, mostrar experiencia real en lugar de eslóganes, presentar las ofertas para que se puedan comparar, hacer evidente el siguiente paso y conectar lo que pasa en línea con el servicio que la agencia da de verdad.
      </p>

      <h2>Dónde encaja ALVIREYA</h2>
      <p>
        ALVIREYA es un concepto que construimos para explorar estas ideas: una web interactiva para una agencia de viajes, con un planificador de viajes guiado y un proceso de reserva. No es una agencia real. Los hoteles y los precios son ficticios. El planificador es una demo simulada que ejecuta reglas fijas en tu navegador, sin ningún modelo de IA, y no se reserva nada.
      </p>
      <p>
        Lo que muestra es una dirección: una web que ayuda a decidir, no solo una que muestra ofertas. El objetivo no es que todas las agencias parezcan una gran plataforma de reservas. Es que cada agencia tenga una web que muestre lo que la hace distinta y haga que esa diferencia se vea fácilmente.
      </p>
      <p>
        <strong>
          La mejor web de agencia de viajes no es la que tiene la portada más impresionante. Es la que lleva al cliente adecuado de «Estoy pensando en viajar» a «Con esta gente quiero planificar mi viaje».
        </strong>
      </p>
      <p>
        Puedes <Ext href={ALVIREYA_URL}>probar el concepto ALVIREYA</Ext>.
      </p>

      <h2>Lecturas recomendadas</h2>
      <ul>
        <li>
          <Ext href={BAYMARD}>Baymard Institute: 5 buenas prácticas de UX para webs de alojamiento y de tours (en inglés)</Ext>
        </li>
        <li>
          <Ext href={CBI}>CBI: cómo tener éxito en línea como empresa de turismo (en inglés)</Ext>
        </li>
      </ul>
    </>
  );
}

export const bodies: Record<BlogLocale, () => JSX.Element> = { en: BodyEn, ro: BodyRo, es: BodyEs };

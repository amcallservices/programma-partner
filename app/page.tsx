import "./home.css";
import SiteSlider from "./SiteSlider";
import Ring3D from "./Ring3D";
import Tilt from "./Tilt";
import Simulator from "./Simulator";
import Glow from "./Glow";
import Brand from "./Brand";
import { SITE_URL } from "@/lib/siteUrl";
import { SITES } from "@/lib/sites";

const FAQ: [string, string][] = [
  ["Cosa devo fare per iniziare?", "Scrivici: fissiamo una call in cui ti spieghiamo come funziona tutto, rispondiamo alle tue domande e, se vuoi iniziare, ti diamo accesso al tuo pannello personale con i link da condividere."],
  ["Perché il compenso matura dopo 30 giorni?", "È il tempo in cui un cliente può chiedere il rimborso. Se non c'è rimborso, il compenso diventa pagabile; se c'è, viene ridotto o annullato in proporzione."],
  ["E se un cliente compra con un'email diversa?", "Scrivici: controlliamo a mano e, se è una tua segnalazione, assegniamo la vendita al tuo pannello."],
  ["Come mi pagate?", "Una volta al mese, con bonifico sull'IBAN che inserisci nel tuo profilo, quando il maturato raggiunge i 20 €. Sotto quella cifra l'importo si accumula."],
  ["Posso vedere cosa ho guadagnato?", "Sì. Nel tuo pannello vedi click, email raccolte, vendite e compensi in tempo reale, con gli stati in attesa, maturato e pagato."],
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: "Programma partner - Ecosistema Self Publishing", url: SITE_URL, logo: `${SITE_URL}/logo-mark.svg` },
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: "Programma partner", inLanguage: "it-IT", publisher: { "@id": `${SITE_URL}/#org` } },
    {
      "@type": "WebPage", "@id": `${SITE_URL}/#page`, url: SITE_URL, isPartOf: { "@id": `${SITE_URL}/#site` }, inLanguage: "it-IT",
      name: "Programma partner: guadagna il 15% portando utenti ai siti Self Publishing",
      about: SITES.map((x) => ({ "@type": "WebSite", name: x.name, url: x.url })),
    },
    {
      "@type": "Service", name: "Programma di affiliazione dell'ecosistema Self Publishing", serviceType: "Programma di affiliazione", provider: { "@id": `${SITE_URL}/#org` }, areaServed: "IT",
      description: "Il partner condivide un link personale per ciascuno degli otto siti e riceve il 15% sul netto di ogni acquisto. Il compenso matura dopo 30 giorni e viene pagato ogni mese con bonifico dai 20 €.",
    },
    { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

const WA = `https://wa.me/393282693777?text=${encodeURIComponent("Ti scrivo dal sito partner, voglio collaborare.")}`;
const PASSI: [string, string][] = [
  ["Chiedi l'accesso", "Ci scrivi su WhatsApp e ricevi il tuo pannello personale, con i tuoi link già pronti."],
  ["Pubblica il tuo link", "Su social, forum e gruppi. Immagini, video e testi sono già pronti nel pannello."],
  ["Incassi il 15%", "Il compenso matura dopo 30 giorni e arriva ogni mese con bonifico, da 20 €."],
];
const REGOLE: [string, string][] = [
  ["Compenso", "Il 15% sul netto di ogni acquisto, cioè dopo le commissioni di pagamento."],
  ["Maturazione", "Dopo 30 giorni, il tempo in cui un cliente può chiedere il rimborso."],
  ["Pagamento", "Una volta al mese con bonifico, quando il maturato arriva a 20 €."],
  ["Attribuzione", "Vale il primo partner che ha portato quella persona, per 12 mesi."],
  ["Costi", "Nessun investimento e nessun acquisto obbligatorio."],
  ["Cosa vedi", "Click, email raccolte, vendite e compensi in tempo reale nel tuo pannello."],
];

export default function Home() {
  return (
    <div className="wrap hm-page">
      <Glow />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <div className="hm-top">
      <nav className="hm-nav" aria-label="Principale">
        <Brand />
        <div className="hm-links">
          <a href="#come">Come funziona</a>
          <a href="#siti">Gli 8 siti</a>
          <a href="#calcolo">Guadagni</a>
          <a href="#domande">Domande</a>
          <a className="btn small" href={WA} target="_blank" rel="noopener noreferrer">Scrivici<span className="hm-lg">&nbsp;su WhatsApp</span></a>
        </div>
      </nav>

      <header className="hm-hero">
        <div>
          <h1>Condividi un link. Guadagni il <span className="hm-gain">15%</span> su ogni vendita.</h1>
          <p className="lead">Ricevi un link personale per ognuno degli 8 siti. Quando chi lo apre acquista, il 15% è tuo.</p>
          <p className="hm-cta">
            <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">Scrivici su WhatsApp</a>
            <a className="btn ghost" href="/demo">Guarda il pannello di prova</a>
          </p>
          <p className="hm-ex"><b className="hm-exl">Un esempio:</b> un cliente acquista a 39 €, a te vanno <b className="hm-gain">5,72 €</b>. Vedi ogni vendita nel pannello.</p>
        </div>
        <div className="hm-r3"><Ring3D /><p className="hm-r3-cap">Trascina l&apos;anello e clicca un sito per vederlo.</p></div>
      </header>
      </div>

      <section className="hm-sec" id="come" aria-labelledby="come-t">
        <h2 id="come-t">Come funziona</h2>
        <p className="sub">Tre passi, nessun costo. Il resto lo fa il tuo link.</p>
        <div className="hm-how">
          <ol className="hm-steps">
            {PASSI.map(([t, d], i) => (
              <li key={t}><span className="n" aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
          <Tilt className="hm-tilt">
            <figure className="hm-shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/panel-demo.png" width={1000} height={976} alt="I link personali nel pannello del partner: un link per ogni sito, con i pulsanti Copia il link e Condividi" loading="lazy" />
              <figcaption>Dal tuo pannello copi il link e lo pubblichi dove vuoi.</figcaption>
            </figure>
          </Tilt>
        </div>
      </section>

      <section className="hero-home hm-stage" id="siti" data-glow>
        <div className="ss-intro">
          <h2>Gli 8 siti che puoi promuovere con il tuo link</h2>
          <p>Scegli quelli più adatti al tuo pubblico: per ognuno vedi a chi serve, cosa offre e quanto puoi guadagnare.</p>
        </div>
        <SiteSlider />
      </section>

      <section className="promo-hl" id="promuovi" aria-labelledby="promuovi-t" style={{ marginTop: 72 }}>
        <h2 id="promuovi-t">Guadagni solo se promuovi il tuo link personale</h2>
        <p>
          Il link è tuo e lo diffondi tu, dove ci sono persone interessate. Più lo pubblichi, più persone arrivano e più acquisti si
          collegano a te.
        </p>
        <ul className="chips" aria-label="Dove pubblicare il tuo link">
          {["Facebook", "Instagram", "TikTok", "YouTube", "Gruppi e pagine", "Forum", "WhatsApp e Telegram", "Blog e newsletter", "Commenti e community"].map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p className="promo-sub">Ti diamo anche immagini, video e testi già pronti: li scarichi dal tuo pannello e li pubblichi con il tuo link.</p>
      </section>

      <h2 className="hm-h" id="calcolo">Quanto puoi guadagnare</h2>
      <div className="card" data-glow><Simulator /></div>

      <section className="hm-sec" aria-labelledby="regole-t" style={{ marginTop: 72 }}>
        <h2 id="regole-t">Le regole, in breve</h2>
        <dl className="hm-rules">
          {REGOLE.map(([t, d]) => (
            <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
          ))}
        </dl>
      </section>

      <h2 className="hm-h" id="domande">Domande frequenti</h2>
      {FAQ.map(([q, a]) => (
        <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}

      <section className="hm-end" aria-labelledby="fine-t">
        <h2 id="fine-t">Inizia oggi: ti basta un messaggio</h2>
        <p>Scrivici su WhatsApp. Ti spieghiamo tutto e, se vuoi partire, ti diamo il tuo pannello con i link da condividere.</p>
        <p className="hm-cta">
          <a className="btn cta" href={WA} target="_blank" rel="noopener noreferrer">Scrivici su WhatsApp</a>
          <a className="btn ghost" href="/demo">Guarda il pannello di prova</a>
        </p>
      </section>

      <p className="foot">
        Programma partner dell&apos;ecosistema Self Publishing. Collaborazione indipendente a commissione: nessuno stipendio fisso e nessun guadagno garantito.
      </p>
    </div>
  );
}

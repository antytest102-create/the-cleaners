import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Menu,
  X,
  Plus,
  Phone,
  Mail,
  Check,
} from "lucide-react";
import "@fontsource/barlow-condensed/latin-800-italic.css";
import { Experience, Shine, Process } from "./Experience";
import { Legal, pages, Page, Preferences, read, write } from "./Privacy";
import "./design.css";

const wa = "https://wa.me/237678995591";
const services = [
  [
    "Maison et appartement",
    "room",
    "Un grand ménage avant de recevoir ou un entretien régulier ? Indiquez le nombre de pièces et les zones à privilégier, de la cuisine aux sanitaires.",
    "Nombre de pièces et priorités",
  ],
  [
    "Canapés et tapis",
    "sofa",
    "Précisez la matière, le nombre de places ou les dimensions du tapis. Une photo de la tache et de l’étiquette nous aidera à choisir le traitement.",
    "Dimensions ou nombre de places",
  ],
  [
    "Bureaux et locaux",
    "07",
    "Open space, salle de réunion ou boutique, précisez les espaces concernés et les créneaux où le nettoyage gênera le moins votre activité.",
    "Surface et fréquence souhaitée",
  ],
  [
    "Sols et carrelage",
    "06",
    "Le type de sol détermine le matériel à utiliser. Pour les grandes surfaces, indiquez les zones de passage et les traces qui persistent.",
    "Type de sol et surface",
  ],
  [
    "Vitres et baies",
    "01",
    "Indiquez combien de fenêtres sont à nettoyer et si les deux faces sont accessibles depuis le sol.",
    "Nombre de vitres et accès",
  ],
  [
    "Intérieur de véhicule",
    "08",
    "Sièges, tapis ou habitacle complet, indiquez le modèle de votre véhicule et les zones à traiter.",
    "Modèle et zones à nettoyer",
  ],
];
const faq = [
  [
    "Comment est calculé le prix ?",
    "Le devis dépend des dimensions, du support et de son état. Pour une estimation, décrivez les surfaces et ajoutez une photo dans WhatsApp.",
  ],
  [
    "Pouvez-vous venir dans mon quartier ?",
    "Indiquez votre quartier à Douala. L’équipe vous confirmera le déplacement et les créneaux possibles.",
  ],
  [
    "Comment préparer la visite ?",
    "Libérez les surfaces à nettoyer et mettez les objets fragiles à l’abri. Pour les textiles, gardez les étiquettes d’entretien accessibles.",
  ],
  [
    "Ma demande confirme-t-elle une réservation ?",
    "Non. Vous convenez du tarif et du créneau avec The Cleaners après avoir envoyé votre message.",
  ],
];
function Quote({ initial, close }: { initial: number; close: () => void }) {
  const [id, set] = useState(initial),
    [area, locate] = useState(""),
    [info, edit] = useState(""),
    [step, go] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  const message = [
    "Bonjour The Cleaners, je souhaite un devis pour la prestation " +
      services[id][0] +
      ".",
    "Quartier à Douala : " + area.trim(),
    info.trim(),
    "Quelles sont vos disponibilités ?",
  ]
    .filter(Boolean)
    .join("\n");
  return (
    <dialog aria-labelledby="quote-title" ref={ref} onCancel={close}>
      <button className="close" aria-label="Fermer le devis" onClick={close}>
        <X />
      </button>
      <small>Étape {step ? "2" : "1"} sur 2</small>
      <h2 id="quote-title">{step ? "Mon message" : "Mon devis"}</h2>
      {step ? (
        <>
          <p className="message">{message}</p>
          <p>
            Le lien transmet ce brouillon à WhatsApp. Ajoutez vos photos et
            confirmez l’envoi dans l’application.
          </p>
          <a
            className="btn"
            href={wa + "?text=" + encodeURIComponent(message)}
            target="_blank"
            rel="noreferrer"
          >
            Ouvrir WhatsApp <ArrowUpRight />
          </a>
          <button className="back" onClick={() => go(false)}>
            Modifier ma demande
          </button>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!area.trim()) return;
            if (read("tc_choice") === "yes")
              write("tc_service", String(id), 30);
            go(true);
          }}
        >
          <label>
            Prestation
            <select
              value={id}
              onChange={(e) => {
                set(+e.target.value);
                edit("");
              }}
            >
              {services.map(([s], i) => (
                <option key={s} value={i}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label>
            Quartier à Douala
            <input
              required
              maxLength={70}
              pattern={".*\\S.*"}
              placeholder="Exemple : Bonapriso"
              value={area}
              onChange={(e) => locate(e.target.value)}
            />
          </label>
          <label>
            {services[id][3]} (facultatif)
            <textarea
              maxLength={450}
              value={info}
              onChange={(e) => edit(e.target.value)}
            />
          </label>
          <button className="btn">
            Vérifier ma demande <ArrowRight />
          </button>
          <p>Vous choisissez quand envoyer le message</p>
        </form>
      )}
    </dialog>
  );
}
function Catalog({ quote }: { quote: (id: number) => void }) {
  const [id, set] = useState(0);
  return (
    <section className="block catalog" id="services">
      <small>Services à Douala</small>
      <h2>
        Quel espace <i>nettoyer ?</i>
      </h2>
      <div className="pair">
        <div className="serviceImg">
          <img
            key={id}
            loading="lazy"
            src={"./assets/" + services[id][1] + ".webp"}
            alt={services[id][0]}
          />
        </div>
        <div>
          {services.map(([title, , body], i) => (
            <div className="service" key={title}>
              <button aria-expanded={i === id} onClick={() => set(i)}>
                <span>0{i + 1}</span>
                {title}
                {id === i ? <Check /> : <Plus />}
              </button>
              {i === id && (
                <div>
                  <p>{body}</p>
                  <button className="link" onClick={() => quote(i)}>
                    Choisir ce service <ArrowUpRight />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function App() {
  const [hash, route] = useState(location.hash.slice(1)),
    [menu, toggle] = useState(false),
    [cookies, ask] = useState(false),
    [id, quote] = useState<number | null>(null);
  const [notice, dismiss] = useState(!read("tc_choice"));
  const legal = Object.hasOwn(pages, hash) ? (hash as Page) : null;
  function start() {
    const saved = Number(read("tc_service"));
    quote(read("tc_choice") === "yes" && services[saved] ? saved : 0);
    toggle(false);
  }
  useEffect(() => {
    const move = () => {
      route(location.hash.slice(1));
      toggle(false);
      quote(null);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    window.addEventListener("hashchange", move);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("hashchange", move);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
    if (!legal) {
      document.title = "The Cleaners | Nettoyage à Douala";
      if (hash)
        requestAnimationFrame(() =>
          document.getElementById(hash)?.scrollIntoView(),
        );
    }
  }, [hash, legal]);
  return (
    <>
      <header>
        <a href="#accueil" onClick={() => toggle(false)}>
          <img src="./assets/logo.svg" alt="The Cleaners" />
        </a>
        <nav className={menu ? "open" : ""} onClick={() => toggle(false)}>
          <a href="#services">Services</a>
          <a href="#demarche">Comment ça marche</a>
          <a href="#questions">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        <button onClick={start} className="btn navy">
          Mon devis <ArrowUpRight />
        </button>
        <button
          className="menu"
          aria-expanded={menu}
          aria-label="Menu"
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      {legal ? (
        <Legal page={legal} settings={() => ask(true)} />
      ) : (
        <main>
          <Experience quote={start} />
          {notice && !cookies && (
            <div className="notice">
              <Preferences close={() => dismiss(false)} />
            </div>
          )}
          <Catalog quote={quote} />
          <Process quote={start} />
          <section className="questions block" id="questions">
            <h2>
              Vos questions <Shine />
            </h2>
            <div>
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <Plus />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        </main>
      )}
      <footer id="contact">
        <img src="./assets/inverse.svg" alt="The Cleaners" />
        <div className="contact">
          <a href="tel:+237678995591">
            <Phone />
            +237 678 995 591
          </a>
          <a href="mailto:thecleaners005@gmail.com">
            <Mail />
            thecleaners005@gmail.com
          </a>
          <a href="#accueil">
            Accueil <ArrowUp />
          </a>
        </div>
        <div className="links">
          {Object.entries(pages).map(([key, [title]]) => (
            <a key={key} href={"#" + key}>
              {title}
            </a>
          ))}
          <button onClick={() => ask(true)}>Gérer mes cookies</button>
        </div>
        <p>
          Concept CoomDev pour The Cleaners à Douala
          <br />
          Visuels de démonstration générés par IA
        </p>
      </footer>
      <a
        className="whatsapp"
        aria-label="Contacter The Cleaners sur WhatsApp"
        href={wa}
        target="_blank"
        rel="noreferrer"
      >
        <svg viewBox="0 0 32 32" fill="white" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M16 2a14 14 0 1 1-6.7 26.3L2 30l1.9-7A14 14 0 0 1 16 2Zm0 2.5A11.5 11.5 0 0 0 6.5 22.6L5.4 26.7l4.3-1.1A11.5 11.5 0 1 0 16 4.5Z"
          />
          <path d="M10 9c-4 3 1 12 9 14 2 .5 5-1 5-3 0-.7-4-2.7-4.6-2.4l-1.8 2c-2-1-4.3-3-5.1-5l1.4-1.8c.3-.7-1.4-4-2-4Z" />
        </svg>
      </a>
      {cookies && (
        <Preferences
          close={() => {
            ask(false);
            dismiss(false);
          }}
        />
      )}
      {id !== null && <Quote initial={id} close={() => quote(null)} />}
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

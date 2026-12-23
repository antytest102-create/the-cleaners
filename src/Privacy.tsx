import { useEffect, useState } from "react";
import { ArrowLeft, X } from "lucide-react";

export const pages = {
  confidentialite: [
    "Politique de confidentialité",
    [
      [
        "Votre demande de devis",
        "Les champs de la demande restent dans la page pendant la préparation. Ce site ne les enregistre pas sur son serveur. Quand vous choisissez de continuer, le texte préparé est transmis à WhatsApp dans le lien et peut apparaître dans votre historique. Vous décidez ensuite de l’envoyer à The Cleaners. Ne saisissez aucune donnée sensible.",
      ],
      [
        "Destinataires",
        "The Cleaners utilise les informations que vous envoyez pour répondre à votre demande et organiser le service. WhatsApp, votre service de messagerie et votre opérateur appliquent leurs propres conditions. L’hébergeur peut traiter des données techniques comme votre adresse IP pour servir les pages.",
      ],
      [
        "Durée et demandes",
        "Le formulaire est effacé à sa fermeture. Les délais de conservation des échanges commerciaux et des journaux techniques doivent être précisés par l’entreprise et son hébergeur avant la mise en service. Pour demander l’accès, la correction ou la suppression de données transmises, écrivez à The Cleaners.",
      ],
      [
        "Mesure d’audience",
        "Cette version ne charge aucun outil publicitaire ou de suivi statistique. Les photos, logos et polices sont hébergés avec le site.",
      ],
    ],
  ],
  cookies: [
    "Politique des cookies",
    [
      [
        "Votre choix",
        "Le cookie tc_choice conserve votre réponse pendant 180 jours afin de ne pas répéter la demande. Si vous fermez la bannière sans répondre, aucune préférence n’est enregistrée.",
      ],
      [
        "Préférence facultative",
        "Avec votre accord, tc_service mémorise pendant 30 jours le dernier service choisi dans le devis. Il ne contient ni nom, ni adresse, ni message. Le refus supprime ce cookie et laisse le devis accessible.",
      ],
      [
        "Modifier vos préférences",
        "Utilisez Gérer mes cookies pour revoir ce choix. Vous pouvez aussi effacer les cookies dans votre navigateur. WhatsApp applique ses propres règles lorsque vous ouvrez son site.",
      ],
    ],
  ],
  "mentions-legales": [
    "Mentions légales",
    [
      [
        "Entreprise présentée",
        "The Cleaners, nettoyage professionnel à Douala, Cameroun. Téléphone +237 678 995 591. Les documents de référence présentent deux adresses différentes.",
      ],
      [
        "Informations à confirmer",
        "Cette maquette a été conçue par CoomDev. La raison sociale, la forme juridique, les références d’immatriculation, le siège, le responsable de publication et les coordonnées de l’hébergeur devront être validés avant diffusion commerciale.",
      ],
      [
        "Crédits et illustrations",
        "Les visuels générés pour cette démonstration illustrent les services. Ils ne constituent pas des photographies de salariés, de chantiers ou de matériel attestés. La reproduction des créations est soumise à l’autorisation des titulaires des droits.",
      ],
    ],
  ],
  conditions: [
    "Conditions d’utilisation",
    [
      [
        "Demande de service",
        "Le formulaire prépare une demande de devis. Il ne crée aucune commande et ne déclenche aucun paiement. Les prestations, le tarif, le lieu et le créneau doivent être confirmés avec The Cleaners.",
      ],
      [
        "Disponibilité",
        "Les interventions dépendent de la zone et des disponibilités de l’équipe. Le résultat varie selon le support et son état. Signalez tout matériau fragile ou traitement antérieur.",
      ],
      [
        "Liens externes",
        "Le bouton WhatsApp ouvre un service externe. Si vous préférez, vous pouvez joindre The Cleaners par téléphone ou par e-mail.",
      ],
    ],
  ],
} as const;
export type Page = keyof typeof pages;
export function Legal({
  page,
  settings,
}: {
  page: Page;
  settings: () => void;
}) {
  const [title, sections] = pages[page];
  useEffect(() => {
    document.title = title + " | The Cleaners";
    window.scrollTo(0, 0);
  }, [title]);
  return (
    <main className="legal">
      <a href="#accueil">
        <ArrowLeft /> Retour à l’accueil
      </a>
      <h1>{title}</h1>
      {sections.map(([h, p]) => (
        <section key={h}>
          <h2>{h}</h2>
          <p>{p}</p>
        </section>
      ))}
      <a href="mailto:thecleaners005@gmail.com">thecleaners005@gmail.com</a>
      <button className="btn" onClick={settings}>
        Gérer mes cookies
      </button>
    </main>
  );
}
export const read = (key: string) =>
  document.cookie
    .split("; ")
    .find((x) => x.startsWith(key + "="))
    ?.split("=")[1];
export const write = (key: string, value: string, days: number) => {
  document.cookie =
    key +
    "=" +
    value +
    ";Max-Age=" +
    days * 86400 +
    ";Path=/;SameSite=Lax" +
    (location.protocol === "https:" ? ";Secure" : "");
};
export function Preferences({ close }: { close: () => void }) {
  const [error, setError] = useState(false);
  function save(ok: boolean) {
    try {
      write("tc_choice", ok ? "yes" : "no", 180);
      if (!ok) write("tc_service", "", 0);
      if (read("tc_choice") !== (ok ? "yes" : "no")) throw Error();
      close();
    } catch {
      setError(true);
    }
  }
  return (
    <aside aria-label="Préférences de cookies" className="cookies">
      <button
        className="close"
        aria-label="Fermer les préférences"
        onClick={close}
      >
        <X size={18} />
      </button>
      <strong>Mémoriser votre service préféré ?</strong>
      <p>
        {error
          ? "Cookies bloqués par ce navigateur. Le devis reste accessible."
          : "Un cookie peut retenir votre choix de prestation pendant 30 jours."}{" "}
        <a href="#cookies" onClick={close}>
          En savoir plus
        </a>
      </p>
      <div>
        <button onClick={() => save(false)}>Refuser</button>
        <button onClick={() => save(true)}>Accepter</button>
      </div>
    </aside>
  );
}

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ArrowDown, ArrowUpRight, MapPin, ChevronsDown } from "lucide-react";
gsap.registerPlugin(useGSAP, ScrollTrigger, MorphSVGPlugin);

const star = "M50 0 Q53 46 100 50 Q53 54 50 100 Q47 54 0 50 Q47 46 50 0Z";
export function Shine() {
  return (
    <svg viewBox="0 0 100 100" className="shine" aria-hidden="true">
      <path d={star} />
    </svg>
  );
}
export function Experience({ quote }: { quote: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      observer.observe(document.body);
      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const enter = gsap.timeline({
            defaults: { ease: "power3.out", duration: 0.92 },
          });
          enter
            .from(".portrait", { scale: 1.055, duration: 1.5 })
            .from(
              ".copy h1 span",
              { yPercent: 95, opacity: 0, stagger: 0.1 },
              0,
            )
            .from(
              ".copy>p,.copy .actions,.local",
              { opacity: 0, y: 16, stagger: 0.06 },
              0.24,
            )
            .from(".glints", { rotation: -75, scale: 0 }, 0.45);
          gsap.to(".portrait", {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to(".glints .shine:first-child path", {
            morphSVG:
              "M50 0 Q75 25 100 50 Q75 75 50 100 Q25 75 0 50 Q25 25 50 0Z",
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "70% top",
              scrub: 1,
            },
          });
          const wash = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: ".sequence",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.38,
              invalidateOnRefresh: true,
            },
          });
          wash
            .fromTo(".room", { scale: 1.16 }, { scale: 1, duration: 1 }, 0)
            .fromTo(
              ".mist",
              { clipPath: "inset(0 0 0 0)" },
              { clipPath: "inset(0 0 0 100%)", duration: 0.7 },
              0.08,
            )
            .fromTo(
              ".wiper",
              { x: () => -innerWidth * 0.06, autoAlpha: 1 },
              { x: () => innerWidth * 1.06, duration: 0.784 },
              0.038,
            )
            .fromTo(
              ".wiper div",
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.07 },
              0.06,
            )
            .to(".after", { autoAlpha: 1, y: 0, duration: 0.18 }, 0.78)
            .to(".line", { scaleX: 1, duration: 1 }, 0);
          gsap.to(".rail", {
            xPercent: -28,
            ease: "none",
            scrollTrigger: {
              trigger: ".ribbon",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          });
          document.fonts.ready.then(() => ScrollTrigger.refresh());
        },
        root,
      );
      return () => {
        observer.disconnect();
        mm.revert();
      };
    },
    { scope: root },
  );
  return (
    <div ref={root}>
      <section className="hero" id="accueil">
        <picture>
          <img
            className="portrait"
            src="./assets/hero.webp"
            alt="Nettoyage d’une baie vitrée à la microfibre"
            fetchPriority="high"
          />
        </picture>
        <div className="copy">
          <div className="local">
            <MapPin size={17} /> Nettoyage professionnel à Douala
          </div>
          <h1>
            <b>
              <span>On nettoie</span>
            </b>
            <b>
              <span>Vous brillez</span>
            </b>
            <i className="glints">
              <Shine />
              <Shine />
            </i>
          </h1>
          <p>
            Du canapé du salon aux vitres du bureau, choisissez ce que vous
            voulez faire nettoyer
          </p>
          <div className="actions">
            <button className="btn" onClick={quote}>
              Demander un devis <ArrowUpRight />
            </button>
            <a href="#services">
              Nos services <ArrowDown size={17} />
            </a>
          </div>
        </div>
        <a className="explore" href="#experience">
          <ChevronsDown size={19} /> Faites défiler pour nettoyer la vitre
        </a>
      </section>
      <div className="ribbon" aria-hidden="true">
        <div className="rail">
          {Array.from({ length: 3 }, () => [
            "Maisons",
            "Bureaux",
            "Canapés",
            "Vitres",
            "Véhicules",
            "Tapis",
            "Sols",
          ])
            .flat()
            .map((s, i) => (
              <span key={i}>
                {s} <Shine />
              </span>
            ))}
        </div>
      </div>
      <section
        className="sequence"
        id="experience"
        aria-label="Démonstration du nettoyage d’une vitre"
      >
        <div className="glass">
          <img
            className="room"
            src="./assets/room.webp"
            alt="Salon lumineux derrière une baie vitrée"
          />
          <div className="mist">
            <div className="condensation" />
            <div className="drops">
              {Array.from({ length: 115 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    left: ((i * 73.45) % 100) + "%",
                    top: ((i * i * 7.24) % 100) + "%",
                    width: 4 + (i % 15),
                    height: 6 + (i % 21),
                  }}
                />
              ))}
            </div>
            <div className="before">
              <small>Le geste en images</small>
              <h2>
                Faites entrer
                <br />
                la lumière
              </h2>
              <ChevronsDown />
            </div>
          </div>
          <div className="wiper" aria-hidden="true">
            <div />
          </div>
          <div className="after">
            <h2>Vue dégagée</h2>
            <a className="btn" href="#services">
              Explorer les services <ArrowDown />
            </a>
          </div>
          <div className="line" />
        </div>
      </section>
    </div>
  );
}

export function Process({ quote }: { quote: () => void }) {
  const scope = useRef<HTMLElement>(null);
  const steps = [
    [
      "Choisissez une prestation",
      "Indiquez votre quartier et les surfaces à nettoyer",
      "04",
      "Pulvérisateur pour le nettoyage des vitres",
    ],
    [
      "Précisez votre demande",
      "Ajoutez vos photos dans WhatsApp avant l’envoi",
      "sofa",
      "Nettoyage du tissu d’un canapé",
    ],
    [
      "Convenez du rendez-vous",
      "Confirmez le prix et le créneau avec notre équipe",
      "08",
      "Illustration du véhicule d’intervention",
    ],
  ];
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-height: 620px)",
        () => {
          const el = scope.current!;
          const trigger = {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.38,
          };
          const tl = gsap.timeline({
            scrollTrigger: trigger,
            defaults: { ease: "power1.inOut" },
          });
          const rows = el.querySelectorAll(".step");
          const scenes = el.querySelectorAll(".frame");
          tl.set([rows[1], rows[2]], { opacity: 0.5 }, 0);
          for (let i = 1; i < 3; i++) {
            const at = i - 0.42;
            tl.fromTo(
              scenes[i],
              { clipPath: "circle(0% at 50% 100%)" },
              { clipPath: "circle(116% at 50% 100%)", duration: 0.75 },
              at,
            )
              .to(rows[i - 1], { opacity: 0.5, duration: 0.32 }, at)
              .to(rows[i], { opacity: 1, duration: 0.32 }, at + 0.1);
          }
          tl.fromTo(
            ".frames img",
            { scale: 1.13 },
            { scale: 1, ease: "none", duration: 2.9 },
            0,
          );
          tl.fromTo(
            ".frames",
            { borderRadius: "50% 50% 2% 2%" },
            {
              borderRadius: "2% 2% 50% 50%",
              duration: 1.45,
              yoyo: true,
              repeat: 1,
            },
            0,
          );
        },
        scope,
      );
      return () => mm.revert();
    },
    { scope },
  );
  return (
    <section ref={scope} id="demarche">
      <div className="process block">
        <div>
          <small>Comment ça marche</small>
          <h2>
            De votre message
            <br />à notre visite
          </h2>
          {steps.map(([name, desc], i) => (
            <div key={name} className="step">
              <strong>0{i + 1}</strong>
              <div>
                <b>{name}</b>
                {desc}
              </div>
            </div>
          ))}
          <button className="btn" onClick={quote}>
            Préparer mon devis <ArrowUpRight />
          </button>
        </div>
        <div className="frames">
          {steps.map(([name, , img, alt]) => (
            <div className="frame" key={name}>
              <img loading="lazy" src={"./assets/" + img + ".webp"} alt={alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

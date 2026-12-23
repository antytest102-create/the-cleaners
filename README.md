# The Cleaners

Site vitrine React 19, TypeScript, Vite et GSAP. Interface et contenus en français, avec parcours WhatsApp sans serveur applicatif.

## Lancer le projet

Utiliser Node 22.12 ou plus récent avec npm. Exécuter `npm ci`, puis `npm run dev`. La commande `npm run build` vérifie TypeScript et crée dist. Pour contrôler cette version, lancer `npm run preview`.

## Déployer

Importer la branche main sur un hébergeur compatible Vite. Utiliser la racine du dépôt, `npm run build` et le répertoire de sortie `dist`. Les liens internes par fragment fonctionnent sans réécriture d’URL. Servir en HTTPS. Les ressources graphiques, scripts et polices sont locaux.

## Repères

- src/Experience.tsx pilote les séquences avec useGSAP, ScrollTrigger et MorphSVGPlugin. Les animations respectent la préférence de mouvement réduit.
- src/main.tsx regroupe les prestations, le devis et le bouton WhatsApp. Le visiteur confirme lui-même le message. Pour changer de numéro, vérifier également index.html et src/Privacy.tsx.
- src/Privacy.tsx contient les textes d’information et les préférences. tc_choice retient le choix pendant 180 jours. tc_service contient uniquement un index de prestation pour 30 jours après accord et passage à la vérification. Le refus le supprime. Aucun outil publicitaire.
- src/design.css définit les adaptations mobiles. Polices Inter et Barlow Condensed distribuées sous OFL dans public/assets.

## Contrôles avant diffusion commerciale

Confirmer la raison sociale, le siège, les références d’immatriculation, le responsable de publication, les coordonnées de l’hébergeur, les durées de conservation et les engagements commerciaux. Faire relire les textes et valider les visuels de démonstration par l’entreprise. Deux localisations différentes ont été fournies. Seule la ville de Douala apparaît.

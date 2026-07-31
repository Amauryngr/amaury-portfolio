# Portfolio — Amaury Nogueira

Portfolio personnel (Data Analytics & Digital Marketing) construit avec Next.js 16,
React 19, TypeScript, Tailwind CSS v4 et Motion. Design system : Taste Skill
(anti-slop), accent cobalt verrouillé, mode clair/sombre, animations respectant
`prefers-reduced-motion`, accessibilité WCAG AA.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
```

Build de production et lancement :

```bash
npm run build
npm run start
```

## Structure

```
app/
  layout.tsx            metadata SEO + Open Graph, fonts, ThemeProvider, JSON-LD
  page.tsx              assemble les sections
  globals.css           tokens de design (palette, radius, ombres, grain)
  opengraph-image.tsx   carte OG générée pour le partage
  icon.svg              favicon monogramme AN
  robots.ts / sitemap.ts
components/
  hero.tsx              hero zoom-au-scroll (useScroll/useTransform)
  nav.tsx               navigation sticky + toggle thème + menu mobile
  teaser.tsx            3 piliers (grille asymétrique)
  about.tsx             "Qui suis-je" + compétences + langues + certifications
  formation.tsx         timeline
  experience.tsx        cartes dépliables
  vision.tsx            intérêts + aspirations
  contact.tsx           contact + footer
  reveal.tsx / use-reveal.ts   animations d'apparition au scroll (avec fallback)
lib/data.ts             TOUT le contenu éditable est ici
```

Le site est en **anglais**, **dark-first** (accent bleu électrique), avec un
toggle clair/sombre.

## À remplacer (placeholders)

| Élément | Où | Détail |
|---|---|---|
| **Portrait** | `public/portrait.jpg` | ⚠️ placeholder temporaire (recadrage du hero, très sombre). Déposez votre vraie photo ici, même nom. |
| Image hero | `public/hero.png` | déjà intégrée (votre image cinématique). Pour une vidéo : déposez un `.mp4` dans `/public` et remplacez le `<Image>` par un `<video>` dans `components/hero.tsx`. |
| CV PDF | `public/cv-amaury-nogueira.pdf` | remplacez par votre vrai CV. |
| Coordonnées | `lib/data.ts` | email, téléphone, LinkedIn. |

Tout le texte se modifie dans `lib/data.ts` uniquement.

## Logos des marquees / timeline

Dans `lib/data.ts` (`toolLogos`, `companyLogos`) et les sections Education /
Experience, chaque marque a un `mark` :
- `svg` : un fichier dans `public/logos/` peint en monochrome (Claude, Google
  Analytics, VitalityX sont de vrais logos).
- `mono` : un monogramme typographique (EDHEC, ORSYS, EICAR, HEC, Gamekult...).
  Pour un vrai logo vectoriel, déposez le `.svg` dans `public/logos/` et passez
  la marque en `{ mark: "svg", src: "/logos/xxx.svg" }`.

## Variables d'environnement (optionnel)

Créer `.env.local` :

```
NEXT_PUBLIC_SITE_URL=https://votre-domaine.com   # pour OG/sitemap/canonical
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX                    # active Google Analytics 4
```

## Déploiement

Compatible Vercel en un clic (importer le dépôt, framework détecté
automatiquement). Fonctionne aussi sur Netlify ou tout hébergeur Node.

# 📁 Structure du projet Portfolio John DOE

```
portfolio-john-doe/
│
├── public/                          # Fichiers statiques publics
│   ├── favicon.svg                  # Icône du site (à personnaliser)
│   ├── robots.txt                   # Instructions pour les robots d'indexation
│   ├── sitemap.xml                  # Plan du site pour le SEO
│   └── _redirects                   # Redirections pour Netlify
│
├── src/                             # Code source de l'application
│   ├── components/                  # Composants React réutilisables
│   │   ├── Header.jsx              # Barre de navigation
│   │   ├── Footer.jsx              # Pied de page
│   │   └── GitHubModal.jsx         # Modale avec API GitHub
│   │
│   ├── pages/                       # Pages de l'application
│   │   ├── Home.jsx                # Page d'accueil (Hero + À propos + Compétences)
│   │   ├── Services.jsx            # Page des services proposés
│   │   ├── Portfolio.jsx           # Page portfolio avec projets
│   │   ├── Contact.jsx             # Page de contact avec formulaire
│   │   └── LegalNotice.jsx         # Page mentions légales
│   │
│   ├── styles/                      # Fichiers CSS
│   │   └── custom.css              # Styles personnalisés
│   │
│   ├── App.jsx                      # Composant principal avec routage
│   └── main.jsx                     # Point d'entrée de l'application
│
├── index.html                       # Fichier HTML principal
├── package.json                     # Dépendances et scripts npm
├── vite.config.js                   # Configuration Vite
├── .gitignore                       # Fichiers à ignorer par Git
│
├── README.md                        # Documentation principale
├── PERSONNALISATION.md              # Guide de personnalisation
├── PROCHAINES_ETAPES.md            # Étapes suivantes à réaliser
└── STRUCTURE_PROJET.md             # Ce fichier (structure du projet)
```

## 📄 Description des fichiers principaux

### Configuration

- **package.json** : Contient toutes les dépendances (React, Bootstrap, etc.) et les scripts npm
- **vite.config.js** : Configuration de Vite (serveur de dev et build)
- **.gitignore** : Spécifie les fichiers à ne pas versionner (node_modules, .env, etc.)

### HTML de base

- **index.html** : 
  - Point d'entrée HTML
  - Contient les meta tags SEO
  - Charge la police Google Fonts (Nunito Sans)
  - Référence le favicon

### Composants React

#### Header.jsx
- Barre de navigation responsive
- Logo "JOHN DOE"
- Menu hamburger sur mobile
- NavLink avec classe active

#### Footer.jsx
- Trois colonnes (coordonnées, liens, réalisations)
- Icônes réseaux sociaux cliquables
- Liens vers toutes les pages
- Copyright dynamique

#### GitHubModal.jsx
- Modale Bootstrap
- Appel API GitHub avec useEffect
- Affichage des informations du profil
- Gestion du loading et des erreurs

### Pages

#### Home.jsx (Page d'accueil)
- **Hero Section** : Image pleine page avec titre et CTA
- **Section À propos** : Présentation avec photo
- **Section Compétences** : Progress bars Bootstrap
- Intégration de la modale GitHub

#### Services.jsx
- En-tête avec titre
- Grille de 3 services en Cards Bootstrap
- Icônes Bootstrap Icons
- Effets hover personnalisés

#### Portfolio.jsx
- En-tête avec titre
- Grille de 6+ projets minimum
- Cards avec image, description, technologies
- Boutons vers les projets
- Section call-to-action

#### Contact.jsx
- Formulaire avec validation (tous champs obligatoires)
- Section coordonnées complètes
- Google Maps intégré
- Messages de succès/erreur

#### LegalNotice.jsx
- Accordéon Bootstrap
- Sections : éditeur, hébergeur, crédits, propriété intellectuelle, RGPD, cookies
- Meta tag noindex pour ne pas être indexé

### Styles

#### custom.css
- Police Nunito Sans
- Styles pour le Hero
- Effets hover (Cards, boutons, liens)
- Transitions CSS
- Responsive design
- Animations

### Fichiers publics

#### robots.txt
- Instructions pour les moteurs de recherche
- Autorise l'indexation sauf /mentions-legales
- Référence au sitemap

#### sitemap.xml
- Plan du site pour le SEO
- Liste toutes les pages importantes
- Priorités et fréquences de mise à jour

#### _redirects
- Gestion du routing côté serveur pour Netlify
- Redirige toutes les routes vers index.html (SPA)

## 🔄 Flux de navigation

```
┌─────────────────┐
│   index.html    │
│   (+ main.jsx)  │
└────────┬────────┘
         │
         ▼
    ┌────────┐
    │ App.jsx│
    └───┬────┘
        │
        ├─────────┬─────────┬──────────┬──────────┬─────────────┐
        │         │         │          │          │             │
        ▼         ▼         ▼          ▼          ▼             ▼
     Home    Services  Portfolio   Contact   LegalNotice   (404)
        │
        └──> GitHubModal (modale)
```

## 🎨 Technologies et dépendances

### Principales
- **React 18.2** : Bibliothèque UI
- **React Router 6.20** : Gestion du routing
- **Bootstrap 5.3** : Framework CSS
- **Vite 5.0** : Build tool moderne

### Complémentaires
- **Bootstrap Icons** : Icônes
- **React Bootstrap** : Composants React pour Bootstrap
- **Google Fonts (Nunito Sans)** : Police de caractères

## 📱 Responsive Design

Le site s'adapte à trois breakpoints principaux :
- **Mobile** : < 768px (1 colonne)
- **Tablette** : 768px - 1024px (2 colonnes)
- **Desktop** : > 1024px (3 colonnes)

## 🔐 Sécurité et bonnes pratiques

- Attributs `rel="noopener noreferrer nofollow"` sur les liens externes
- Validation des formulaires côté client
- Meta robots noindex sur mentions légales
- HTTPS forcé (via Netlify)
- Pas de données sensibles dans le code

## 🚀 Scripts npm disponibles

```bash
npm run dev      # Démarre le serveur de développement
npm run build    # Construit l'application pour la production
npm run preview  # Prévisualise la version de production
```

## 💡 Points d'attention pour le développement

1. **Composants** : Tous les composants utilisent des hooks fonctionnels React
2. **Routing** : Utilise React Router v6 avec composant NavLink
3. **État** : Gestion locale avec useState et useEffect
4. **Styling** : Combinaison de classes Bootstrap + CSS personnalisé
5. **Images** : Actuellement en URLs externes (à remplacer par images locales)

## 🔄 Workflow de développement suggéré

1. Créer une branche pour chaque fonctionnalité
2. Faire des commits atomiques et descriptifs
3. Tester localement avant de pousser
4. Merger dans main via Pull Request
5. Le déploiement Netlify se fait automatiquement

## 📊 Métriques de qualité attendues

- **Lighthouse Performance** : > 90
- **Lighthouse Accessibility** : > 90
- **Lighthouse Best Practices** : > 90
- **Lighthouse SEO** : > 90
- **Validation W3C** : 0 erreurs

## 🎯 Prochaines évolutions possibles

- [ ] Mode sombre/clair
- [ ] Blog/Articles
- [ ] Système de commentaires
- [ ] Internationalisation (i18n)
- [ ] Tests unitaires (Jest/Vitest)
- [ ] Tests E2E (Cypress/Playwright)
- [ ] PWA (Progressive Web App)
- [ ] Backend pour le formulaire de contact

---

**Ce projet respecte toutes les exigences du brief et est prêt pour le déploiement !** 🎉


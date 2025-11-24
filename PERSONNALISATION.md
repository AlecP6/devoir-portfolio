# Guide de personnalisation du Portfolio

Ce guide vous explique comment personnaliser le portfolio selon vos besoins.

## 📝 Informations personnelles

### Coordonnées
Modifiez les coordonnées dans les fichiers suivants :

**Footer.jsx** (`src/components/Footer.jsx`) :
```jsx
<h5>John DOE</h5>
<p>40 Rue Laure Diebold, 69009 Lyon, France</p>
<p>+33 6 20 30 40 50</p>
```

**Contact.jsx** (`src/pages/Contact.jsx`) :
- Adresse
- Téléphone
- Email
- URL Google Maps

**LegalNotice.jsx** (`src/pages/LegalNotice.jsx`) :
- Informations éditeur
- Informations hébergeur

### Réseaux sociaux
Modifiez les liens dans `Footer.jsx` :
```jsx
<a href="https://github.com/VOTRE-USERNAME">
<a href="https://twitter.com/VOTRE-USERNAME">
<a href="https://www.linkedin.com/in/VOTRE-USERNAME">
```

## 🎨 Images et médias

### Photo de profil
Remplacez l'URL dans `Home.jsx` :
```jsx
<img src="VOTRE_IMAGE_URL" alt="Votre nom" />
```

### Hero image
Modifiez l'image de fond dans `Home.jsx` :
```jsx
style={{ backgroundImage: `url('VOTRE_IMAGE_URL')` }}
```

### Images de projets
Modifiez les URLs des images dans `Portfolio.jsx` :
```jsx
const projects = [
  {
    image: 'URL_DE_VOTRE_IMAGE',
    // ...
  }
]
```

### Favicon
Remplacez `public/favicon.svg` par votre propre favicon ou utilisez un fichier .png/.ico.

## 💼 Compétences

Modifiez la liste des compétences dans `Home.jsx` :
```jsx
const skills = [
  { name: 'HTML5', level: 95 },
  { name: 'CSS3', level: 90 },
  // Ajoutez ou modifiez selon vos compétences
]
```

## 🛠️ Services

Modifiez les services proposés dans `Services.jsx` :
```jsx
const services = [
  {
    icon: 'bi-brush',  // Icône Bootstrap Icons
    title: 'Votre service',
    description: 'Description de votre service'
  },
  // Ajoutez d'autres services
]
```

Trouvez d'autres icônes sur : https://icons.getbootstrap.com/

## 🎯 Portfolio/Réalisations

Ajoutez vos propres projets dans `Portfolio.jsx` :
```jsx
const projects = [
  {
    title: 'Nom du projet',
    image: 'URL_IMAGE',
    description: 'Description du projet',
    technologies: ['React', 'Node.js'],
    link: 'URL_DU_PROJET'
  },
  // Ajoutez d'autres projets
]
```

## 🎨 Couleurs et styles

### Couleurs Bootstrap
Le projet utilise les couleurs par défaut de Bootstrap. Pour les personnaliser, créez un fichier `src/styles/bootstrap-custom.scss` :

```scss
// Couleurs personnalisées
$primary: #votre-couleur;
$secondary: #votre-couleur;

// Importer Bootstrap
@import "bootstrap/scss/bootstrap";
```

### CSS personnalisé
Modifiez `src/styles/custom.css` pour ajuster :
- Police de caractères
- Espacements
- Effets hover
- Animations

## 🌐 Modale GitHub

### Utiliser votre propre profil GitHub
Modifiez l'URL dans `GitHubModal.jsx` :
```jsx
const response = await fetch('https://api.github.com/users/VOTRE-USERNAME')
```

Ou utilisez une variable d'environnement :
1. Créez un fichier `.env` à la racine
2. Ajoutez : `VITE_GITHUB_USERNAME=votre-username`
3. Dans `GitHubModal.jsx` :
```jsx
const username = import.meta.env.VITE_GITHUB_USERNAME || 'github-john-doe'
const response = await fetch(`https://api.github.com/users/${username}`)
```

## 📄 Contenu textuel

### Page d'accueil
Modifiez le texte dans `Home.jsx` :
- Titre Hero (H1)
- Sous-titre Hero (H2)
- Section "À propos"

### Mentions légales
Adaptez le contenu dans `LegalNotice.jsx` selon votre situation :
- Statut juridique
- Informations hébergeur
- Crédits

## 🔧 Configuration du formulaire de contact

Le formulaire est actuellement configuré pour afficher un message de succès sans envoyer réellement les données.

### Pour connecter à un service d'envoi d'email :

**Option 1 : EmailJS**
```jsx
import emailjs from '@emailjs/browser'

const handleSubmit = (e) => {
  e.preventDefault()
  
  emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
    .then((result) => {
      setShowSuccess(true)
    }, (error) => {
      console.error(error)
    })
}
```

**Option 2 : Netlify Forms**
Ajoutez `data-netlify="true"` au formulaire :
```jsx
<Form data-netlify="true" name="contact">
```

**Option 3 : Votre propre API**
Modifiez la fonction `handleSubmit` dans `Contact.jsx` pour envoyer à votre API.

## 🗺️ Google Maps

Remplacez l'URL de la carte dans `Contact.jsx` :

1. Allez sur Google Maps
2. Cherchez votre adresse
3. Cliquez sur "Partager" > "Intégrer une carte"
4. Copiez l'URL src de l'iframe
5. Remplacez dans le code

## 📱 Meta tags et SEO

Modifiez les meta tags dans `index.html` :
```html
<meta name="description" content="Votre description" />
<meta name="keywords" content="vos, mots, clés" />
<meta name="author" content="Votre nom" />
<title>Votre nom - Développeur Web</title>
```

Mettez à jour `sitemap.xml` et `robots.txt` avec votre domaine.

## 🔤 Police de caractères

Pour changer la police :

1. Choisissez une police sur [Google Fonts](https://fonts.google.com/)
2. Ajoutez le lien dans `index.html`
3. Modifiez `src/styles/custom.css` :
```css
body {
  font-family: 'Votre-Police', sans-serif;
}
```

## 🌍 Langue du site

Le site est en français par défaut. Pour changer la langue :
1. Modifiez `lang="fr"` dans `index.html`
2. Traduisez tous les textes dans les composants
3. Mettez à jour les formats de date si nécessaire

## 📊 Analytics (optionnel)

### Google Analytics
Ajoutez dans `index.html` (avant `</head>`) :
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🧪 Tests avant déploiement

1. **Validation W3C** : https://validator.w3.org/
2. **Lighthouse** : Outils de développement Chrome
3. **Responsive** : Testez sur différents appareils
4. **Navigation** : Vérifiez tous les liens
5. **Formulaire** : Testez la validation

## 💾 Sauvegarde

Avant de faire des modifications importantes :
```bash
git checkout -b nom-de-votre-branche
git add .
git commit -m "Description des modifications"
git push origin nom-de-votre-branche
```

Vous pourrez toujours revenir en arrière si nécessaire !

## 🆘 Besoin d'aide ?

- [Documentation React](https://react.dev/)
- [Documentation Bootstrap](https://getbootstrap.com/docs/)
- [Documentation React Router](https://reactrouter.com/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [Google Fonts](https://fonts.google.com/)

Bon développement ! 🚀


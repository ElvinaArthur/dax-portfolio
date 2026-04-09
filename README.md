# Portfolio — Ravoavy Andriamanantena Hery

Portfolio personnel de sociologue, développé en React JS.  
Design luxueux : bleu nuit · or · gris ardoise · noir.

---

## 🚀 Installation locale

```bash
# 1. Cloner le dépôt
git clone https://github.com/VOTRE_USERNAME/portfolio-ravoavy.git
cd portfolio-ravoavy

# 2. Installer les dépendances
npm install

# 3. Lancer en développement
npm start
# → http://localhost:3000
```

---

## 📸 Ajouter votre photo

Placez votre photo dans `/public/photo.jpg`  
(format recommandé : portrait 400×520px minimum, JPG/WebP)

---

## 📤 Déploiement GitHub + Vercel

### Étape 1 — Initialiser Git et pousser sur GitHub

```bash
cd portfolio-ravoavy

git init
git add .
git commit -m "Initial commit — portfolio Ravoavy Hery"

# Créer un repo sur github.com, puis :
git remote add origin https://github.com/VOTRE_USERNAME/portfolio-ravoavy.git
git branch -M main
git push -u origin main
```

### Étape 2 — Déployer sur Vercel

1. Aller sur [vercel.com](https://vercel.com) et se connecter
2. Cliquer **"Add New Project"**
3. Importer le repo GitHub `portfolio-ravoavy`
4. Vercel détecte automatiquement React (Create React App)
5. Laisser les paramètres par défaut :
   - **Framework Preset** : Create React App
   - **Build Command** : `npm run build`
   - **Output Directory** : `build`
6. Cliquer **"Deploy"** ✅

Le site sera disponible sur `https://portfolio-ravoavy.vercel.app` (ou votre domaine custom).

### Étape 3 — Mises à jour futures

```bash
# Après modification du code :
git add .
git commit -m "Update portfolio"
git push

# Vercel redéploie automatiquement à chaque push sur main
```

---

## 🎨 Personnalisation

| Fichier | Ce que vous pouvez modifier |
|---|---|
| `src/components/Hero.js` | Nom, titre, liens |
| `src/components/About.js` | Bio, stats, intérêts |
| `src/components/Education.js` | Formations |
| `src/components/Experience.js` | Expériences pro |
| `src/components/Skills.js` | Compétences, langues |
| `src/components/Contact.js` | Email, téléphone, adresse |
| `src/App.css` | Variables couleurs CSS |
| `public/photo.jpg` | Votre photo de profil |
| `public/index.html` | Meta tags, titre de page |

### Changer les couleurs principales

Dans `src/App.css`, modifier les variables `:root` :

```css
:root {
  --gold:       #c9a84c;  /* Couleur dorée principale */
  --blue-royal: #1f3b8a;  /* Bleu royal */
  --blue-glow:  #3d6eff;  /* Bleu lumineux */
}
```

---

## 📁 Structure du projet

```
portfolio-ravoavy/
├── public/
│   ├── index.html
│   └── photo.jpg          ← Votre photo ici
├── src/
│   ├── components/
│   │   ├── Navbar.js / .css
│   │   ├── Hero.js / .css
│   │   ├── About.js / .css
│   │   ├── Education.js / .css
│   │   ├── Experience.js / .css
│   │   ├── Skills.js / .css
│   │   ├── Contact.js / .css
│   │   ├── Footer.js / .css
│   │   └── useReveal.js   ← Hook animations scroll
│   ├── App.js
│   ├── App.css            ← Variables & styles globaux
│   └── index.js
├── vercel.json
├── .gitignore
└── package.json
```

---

## ✅ Fonctionnalités

- ✅ Design luxueux bleu nuit + or + gris
- ✅ Animations au scroll (Intersection Observer)
- ✅ Hero avec orbes lumineux animés et effet grain
- ✅ Timeline de formation
- ✅ Cartes d'expériences professionnelles
- ✅ Barres de compétences animées
- ✅ Section contact (aucun backend requis)
- ✅ 100% responsive (mobile, tablette, desktop)
- ✅ Navbar fixe avec effet blur au scroll
- ✅ Polices Google Fonts (Cormorant Garamond + Montserrat)
- ✅ Prêt pour GitHub Pages ou Vercel

---

*Portfolio développé sans backend — déployable directement sur Vercel.*

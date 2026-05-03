# 🌿 AL-AMĀNA INVEST — Guide de déploiement complet

## ✅ Ce dont vous avez besoin
- Un ordinateur ou téléphone avec internet
- Une adresse email
- 20 minutes de votre temps

---

## 📋 ÉTAPE 1 — Créer un compte GitHub (gratuit)

GitHub est l'endroit où on va stocker les fichiers du projet.

1. Allez sur → https://github.com
2. Cliquez **"Sign up"**
3. Entrez votre email, créez un mot de passe
4. Vérifiez votre email
5. ✅ Compte GitHub créé

---

## 📋 ÉTAPE 2 — Créer le projet sur GitHub

1. Une fois connecté sur GitHub, cliquez le bouton **"+"** en haut à droite
2. Cliquez **"New repository"**
3. Dans "Repository name" tapez : `al-amana-invest`
4. Laissez sur **"Public"**
5. Cliquez **"Create repository"**
6. ✅ Projet créé

---

## 📋 ÉTAPE 3 — Ajouter les fichiers

Sur la page de votre projet GitHub :

1. Cliquez **"creating a new file"**
2. Dans le champ "Name your file" tapez : `package.json`
3. Copiez-collez le contenu du fichier `package.json` fourni
4. Cliquez **"Commit new file"**
5. Répétez pour chaque fichier :
   - `next.config.js`
   - `pages/_app.js`
   - `pages/_document.js`
   - `pages/globals.css`
   - `pages/index.js`
   - `public/manifest.json`

> ⚠️ Pour créer un fichier dans un sous-dossier (pages/ ou public/),
> tapez le nom avec le dossier : `pages/index.js`

---

## 📋 ÉTAPE 4 — Créer un compte Vercel (gratuit)

Vercel va mettre votre application en ligne.

1. Allez sur → https://vercel.com
2. Cliquez **"Sign Up"**
3. Choisissez **"Continue with GitHub"**
4. Autorisez la connexion
5. ✅ Compte Vercel créé et lié à GitHub

---

## 📋 ÉTAPE 5 — Déployer l'application

1. Sur Vercel, cliquez **"Add New Project"**
2. Vous verrez votre projet `al-amana-invest` dans la liste
3. Cliquez **"Import"**
4. Laissez tous les paramètres par défaut
5. Cliquez **"Deploy"**
6. Attendez 2-3 minutes...
7. ✅ Votre application est en ligne !

Vercel vous donne une URL comme :
`https://al-amana-invest.vercel.app`

---

## 📱 ÉTAPE 6 — Installer sur Android

Envoyez ce message sur votre groupe WhatsApp :

```
Assalamu Alaikum famille AL-AMĀNA 🌿

Notre application est maintenant disponible !

👉 https://al-amana-invest.vercel.app

Pour l'installer sur votre téléphone Android :
1. Ouvrez le lien dans Google Chrome
2. Appuyez sur les 3 points ⋮ en haut à droite
3. Appuyez sur "Ajouter à l'écran d'accueil"
4. Confirmez en appuyant "Ajouter"
✅ L'application est installée !

Code Admin (réservé au responsable) : AMANA2024
```

---

## 🔐 Informations importantes

| Élément | Valeur |
|---------|--------|
| Code Administrateur | AMANA2024 |
| Cotisation mensuelle | 10 000 FCFA |
| Compte dépôt | BF-CIB-2024-00147 |
| Banque | Coris Bank International |

> ⚠️ IMPORTANT : Changez le code admin avant de partager !
> Dans le fichier `pages/index.js`, ligne 4 :
> `const ADMIN_CODE = "VOTRENOUVELLECODE"`

---

## 🔄 Modifier l'application plus tard

1. Allez sur GitHub → votre projet
2. Cliquez sur le fichier à modifier
3. Cliquez l'icône ✏️ (crayon)
4. Faites vos modifications
5. Cliquez **"Commit changes"**
6. Vercel met à jour automatiquement en 2 minutes !
7. ✅ Tous les membres voient la mise à jour

---

## 💾 Sauvegarde des données

Actuellement l'application sauvegarde les données dans le téléphone
de chaque utilisateur (localStorage). Pour une vraie base de données
partagée entre tous les membres, l'étape suivante est d'ajouter
**Supabase** (gratuit). Contactez-nous pour ce guide.

---

## 🆘 Problèmes fréquents

**❌ "Page not found" après déploiement**
→ Vérifiez que le fichier `pages/index.js` est bien présent

**❌ L'app ne s'installe pas sur Android**
→ Utilisez Google Chrome (pas Firefox ni Samsung Browser)

**❌ Les données disparaissent**
→ Normal sans base de données. La prochaine étape est Supabase.

**❌ Code admin oublié**
→ Modifiez la ligne `ADMIN_CODE` dans `pages/index.js` sur GitHub

---

## 📞 Structure des fichiers

```
al-amana-invest/
├── package.json          ← Configuration du projet
├── next.config.js        ← Configuration Next.js
├── pages/
│   ├── _app.js           ← Point d'entrée
│   ├── _document.js      ← En-tête HTML + PWA
│   ├── globals.css       ← Styles globaux
│   └── index.js          ← APPLICATION PRINCIPALE ⭐
└── public/
    └── manifest.json     ← Configuration PWA (icône, nom...)
```

---

*AL-AMĀNA INVEST — S'unir pour bâtir, ensemble dans la confiance. 🇧🇫*

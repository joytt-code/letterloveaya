# pour toi.

Un petit site personnel, pensé pour être découvert depuis un QR code sur
téléphone : un accueil discret, une lettre qui se lit page par page, des
photos, et quelques surprises à ouvrir.

## Structure

```
index.html      structure de la page (à ne presque jamais toucher)
style.css       couleurs, typographie, mise en page, animations
script.js       navigation entre les écrans, logique (à ne presque jamais toucher)
content.js      *** tous les textes, la lettre, les photos, la musique ***
assets/images/  tes photos
assets/audio/   ta musique (optionnelle)
```

## Personnaliser

Tout se passe dans **content.js**. Chaque partie est commentée :

- `landing.title` — le texte de l'écran d'accueil ("pour toi.")
- `intro` — les deux phrases avant la lettre
- `letterPages` — un tableau, une entrée par page de la lettre. Pour
  ajouter ou enlever une page, ajoute ou supprime simplement un objet
  dans ce tableau.
- `ending` — le message final et la photo de fin
- `music.src` — le chemin vers ta musique, si tu en ajoutes une

Pour ajouter une photo à une page de la lettre, remplis son champ
`photo: { src: "assets/images/....jpg", alt: "..." }`. Mets le fichier
correspondant dans `assets/images/` (voir la notice dans ce dossier).

Aucune photo ni musique n'est fournie par défaut : le site fonctionne
très bien sans, tu peux les ajouter au fur et à mesure.

## Tester en local

Comme le site charge plusieurs fichiers séparés, ouvrir `index.html`
directement dans le navigateur peut être bloqué par certains
navigateurs. Le plus simple, si tu as Python installé :

```
cd lettre-site
python3 -m http.server 8000
```

puis ouvre `http://localhost:8000` sur ton téléphone (même réseau Wi-Fi)
ou ton ordinateur.

## Héberger gratuitement

Le site est 100% statique (pas de backend, pas de base de données), il
se dépose tel quel sur n'importe lequel de ces services :

**Cloudflare Pages** (recommandé, rapide et simple)
1. Crée un compte sur pages.cloudflare.com
2. "Create a project" → "Direct upload"
3. Dépose le dossier `lettre-site` (ou son .zip dézippé)
4. Tu obtiens une URL en quelques secondes

**Netlify**
1. netlify.com → glisse-dépose le dossier `lettre-site` sur la page
   d'accueil (Netlify Drop)
2. Tu obtiens une URL immédiatement

**GitHub Pages**
1. Crée un dépôt GitHub, ajoute les fichiers du dossier `lettre-site`
   à la racine
2. Settings → Pages → active GitHub Pages sur la branche principale

## QR code

Une fois le site en ligne, génère un QR code qui contient simplement
son URL (pas le contenu de la lettre). Des outils comme qr-code-
generator.com ou l'extension QR de Canva permettent ensuite de le
personnaliser en rose et de lui donner une forme inspirée d'un cœur —
teste toujours le résultat avec plusieurs téléphones avant de l'imprimer,
pour être sûr qu'il reste bien scannable.

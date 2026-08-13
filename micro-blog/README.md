# Micro-Blog

Micro-blog permettant de **consulter** et **publier** des articles.
Le projet contient deux parties :

| Dossier   | Rôle                    | Stack                        |
| --------- | ----------------------- | ---------------------------- |
| `server/` | API REST des articles   | Node.js + Express            |
| `client/` | Interface responsive    | React 19 + TypeScript + Vite |

Aucun article n'est codé en dur dans le HTML : la liste est récupérée dynamiquement via `GET /articles`.

## Fonctionnalités

- Header collant avec compteur d'articles et raccourci vers le formulaire.
- Liste d'articles affichée sous forme de **cartes** (image, catégorie, date, extrait, temps de lecture).
- Formulaire de publication : **Titre**, **Catégorie**, **Contenu**, **Image URL** (optionnel).
- Validation des champs obligatoires côté client **et** côté serveur (messages d'erreur par champ).
- Gestion des états : chargement (skeletons), erreur réseau avec bouton « Réessayer », liste vide, succès (toast).
- Design responsive (mobile → desktop), thème sombre, accessibilité de base (labels, `aria-*`, `role="alert"`).
- Bonus : recherche plein texte, filtre par catégorie, persistance des articles sur disque, tests unitaires de validation.

## Prérequis

- Node.js >= 20.19 (voir `.nvmrc`)
- npm >= 10

## Installation

```bash
git clone <url-du-depot>
cd micro-blog
npm install          # dépendances racine (concurrently)
npm run install:all  # dépendances server/ et client/
```

## Lancement

Tout lancer en une commande (API sur `http://localhost:4000`, client sur `http://localhost:5173`) :

```bash
npm run dev
```

Ou séparément, dans deux terminaux :

```bash
npm --prefix server run dev   # API   → http://localhost:4000
npm --prefix client run dev   # Client → http://localhost:5173
```

## Configuration

| Variable       | Emplacement | Défaut                  | Description                       |
| -------------- | ----------- | ----------------------- | --------------------------------- |
| `PORT`         | `server/`   | `4000`                  | Port d'écoute de l'API            |
| `VITE_API_URL` | `client/`   | `http://localhost:4000` | URL de l'API consommée par le front |

Des fichiers `.env.example` sont fournis dans `client/` et `server/` : copiez-les en `.env` si besoin.

## Build de production

```bash
npm run build             # génère client/dist
npm --prefix client run preview
npm run start:api         # API en mode production
```

## Tests et lint

```bash
npm test    # tests unitaires de validation (node:test)
npm run lint
```

## API

Base URL : `http://localhost:4000`

### `GET /articles`

Retourne la liste des articles, du plus récent au plus ancien.
Paramètres optionnels : `?category=Design`, `?search=react`.

```json
[
  {
    "id": "0f1c…",
    "title": "Bienvenue sur Micro-Blog",
    "category": "Annonce",
    "content": "Micro-Blog est un espace minimaliste…",
    "imageUrl": "https://…",
    "createdAt": "2026-01-05T09:00:00.000Z"
  }
]
```

### `POST /articles`

Crée un article. Corps attendu :

```json
{
  "title": "Mon titre",
  "category": "Frontend",
  "content": "Le contenu de l'article…",
  "imageUrl": "https://exemple.com/image.jpg"
}
```

- `201 Created` → l'article créé.
- `422 Unprocessable Entity` → `{ "message": "…", "errors": { "title": "Ce champ est obligatoire." } }`

Règles de validation : `title` 3–120 caractères, `category` 2–40, `content` 10–5000, `imageUrl` optionnel mais doit être une URL `http(s)`.

### Autres routes

- `GET /categories` : liste des catégories existantes.
- `GET /health` : état de l'API.

Exemple avec curl :

```bash
curl http://localhost:4000/articles
curl -X POST http://localhost:4000/articles \
  -H 'Content-Type: application/json' \
  -d '{"title":"Mon article","category":"Tech","content":"Un contenu suffisamment long."}'
```

## Persistance

Les articles sont stockés dans `server/data/articles.json` (créé automatiquement avec trois articles de démonstration au premier démarrage). Supprimez ce fichier pour réinitialiser les données.

## Déploiement

- **Client** : `npm --prefix client run build` puis déployer `client/dist` sur un hébergeur statique (Vercel, Netlify, GitHub Pages) en définissant `VITE_API_URL` sur l'URL publique de l'API.
- **API** : `npm --prefix server start` sur un hébergeur Node (Render, Railway, Fly.io). Le port est lu depuis `PORT`.

## Structure

```
micro-blog/
├── client/
│   └── src/
│       ├── components/   Header, ArticleCard, ArticleForm
│       ├── api.ts        appels GET/POST + gestion d'erreurs
│       ├── validation.ts validation des champs
│       └── App.tsx       états chargement/erreur, filtres
└── server/
    └── src/
        ├── app.js        routes Express
        ├── store.js      persistance JSON + données de départ
        └── validation.js règles de validation
```

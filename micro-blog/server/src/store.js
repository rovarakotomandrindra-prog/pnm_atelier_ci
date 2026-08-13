import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dataDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');
const dataFile = join(dataDir, 'articles.json');

const seed = [
  {
    id: randomUUID(),
    title: 'Bienvenue sur Micro-Blog',
    category: 'Annonce',
    content:
      "Micro-Blog est un espace minimaliste pour publier et consulter des articles. Utilisez le formulaire de publication pour ajouter votre premier article : il apparaîtra immédiatement en haut de la liste.",
    imageUrl:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=60',
    createdAt: new Date('2026-01-05T09:00:00.000Z').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Composer une API REST simple avec Express',
    category: 'Backend',
    content:
      "Une API REST se résume souvent à quelques routes bien nommées. Ici, GET /articles renvoie la collection triée du plus récent au plus ancien, et POST /articles crée une ressource après validation des champs obligatoires.",
    imageUrl:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=60',
    createdAt: new Date('2026-01-12T14:30:00.000Z').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Penser une interface responsive dès le départ',
    category: 'Design',
    content:
      "Une grille fluide, des cartes qui se réorganisent et des cibles tactiles suffisamment grandes suffisent à couvrir la majorité des usages mobiles. Le reste est une affaire de hiérarchie visuelle et de contraste.",
    imageUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=60',
    createdAt: new Date('2026-02-02T08:15:00.000Z').toISOString(),
  },
];

function load() {
  if (!existsSync(dataFile)) {
    mkdirSync(dataDir, { recursive: true });
    writeFileSync(dataFile, JSON.stringify(seed, null, 2));
    return [...seed];
  }
  try {
    const parsed = JSON.parse(readFileSync(dataFile, 'utf8'));
    return Array.isArray(parsed) ? parsed : [...seed];
  } catch {
    return [...seed];
  }
}

let articles = load();

function persist() {
  mkdirSync(dataDir, { recursive: true });
  writeFileSync(dataFile, JSON.stringify(articles, null, 2));
}

export function listArticles({ category, search } = {}) {
  let result = [...articles];
  if (category) {
    result = result.filter(
      (article) => article.category.toLowerCase() === category.toLowerCase(),
    );
  }
  if (search) {
    const needle = search.toLowerCase();
    result = result.filter(
      (article) =>
        article.title.toLowerCase().includes(needle) ||
        article.content.toLowerCase().includes(needle),
    );
  }
  return result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createArticle({ title, category, content, imageUrl }) {
  const article = {
    id: randomUUID(),
    title,
    category,
    content,
    imageUrl: imageUrl || null,
    createdAt: new Date().toISOString(),
  };
  articles.push(article);
  persist();
  return article;
}

export function listCategories() {
  return [...new Set(articles.map((article) => article.category))].sort();
}

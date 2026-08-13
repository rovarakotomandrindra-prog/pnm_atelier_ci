import cors from 'cors';
import express from 'express';
import { createArticle, listArticles, listCategories } from './store.js';
import { validateArticle } from './validation.js';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/articles', (req, res) => {
    const { category, search } = req.query;
    res.json(
      listArticles({
        category: typeof category === 'string' ? category : undefined,
        search: typeof search === 'string' ? search : undefined,
      }),
    );
  });

  app.get('/categories', (_req, res) => {
    res.json(listCategories());
  });

  app.post('/articles', (req, res) => {
    const { valid, errors, values } = validateArticle(req.body);
    if (!valid) {
      return res.status(422).json({
        message: 'Certains champs sont invalides.',
        errors,
      });
    }
    res.status(201).json(createArticle(values));
  });

  app.use((_req, res) => {
    res.status(404).json({ message: 'Ressource introuvable.' });
  });

  return app;
}

import type { Article, ArticleDraft, FieldErrors } from './types';

const baseUrl = (import.meta.env.VITE_API_URL ?? 'http://localhost:4000').replace(/\/$/, '');

export class ApiError extends Error {
  fieldErrors: FieldErrors;

  constructor(message: string, fieldErrors: FieldErrors = {}) {
    super(message);
    this.name = 'ApiError';
    this.fieldErrors = fieldErrors;
  }
}

async function parseError(response: Response): Promise<never> {
  let message = `Erreur ${response.status} lors de l'appel à l'API.`;
  let fieldErrors: FieldErrors = {};
  try {
    const body = await response.json();
    if (typeof body?.message === 'string') message = body.message;
    if (body?.errors && typeof body.errors === 'object') fieldErrors = body.errors;
  } catch {
    // réponse non JSON : on garde le message par défaut
  }
  throw new ApiError(message, fieldErrors);
}

export async function fetchArticles(signal?: AbortSignal): Promise<Article[]> {
  let response: Response;
  try {
    response = await fetch(`${baseUrl}/articles`, { signal });
  } catch {
    throw new ApiError("Impossible de joindre l'API. Vérifiez qu'elle est démarrée.");
  }
  if (!response.ok) await parseError(response);
  return response.json();
}

export async function createArticle(draft: ArticleDraft): Promise<Article> {
  let response: Response;
  try {
    response = await fetch(`${baseUrl}/articles`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(draft),
    });
  } catch {
    throw new ApiError("Impossible de joindre l'API. Vérifiez qu'elle est démarrée.");
  }
  if (!response.ok) await parseError(response);
  return response.json();
}

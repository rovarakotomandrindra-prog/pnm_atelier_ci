import type { ArticleDraft, FieldErrors } from './types';

const LIMITS = {
  title: { min: 3, max: 120 },
  category: { min: 2, max: 40 },
  content: { min: 10, max: 5000 },
} as const;

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateDraft(draft: ArticleDraft): FieldErrors {
  const errors: FieldErrors = {};

  for (const field of ['title', 'category', 'content'] as const) {
    const value = draft[field].trim();
    const { min, max } = LIMITS[field];
    if (!value) {
      errors[field] = 'Ce champ est obligatoire.';
    } else if (value.length < min) {
      errors[field] = `Minimum ${min} caractères.`;
    } else if (value.length > max) {
      errors[field] = `Maximum ${max} caractères.`;
    }
  }

  const imageUrl = draft.imageUrl.trim();
  if (imageUrl && !isHttpUrl(imageUrl)) {
    errors.imageUrl = "L'URL doit commencer par http:// ou https://.";
  }

  return errors;
}

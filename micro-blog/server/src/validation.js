const LIMITS = {
  title: { min: 3, max: 120 },
  category: { min: 2, max: 40 },
  content: { min: 10, max: 5000 },
};

function asTrimmedString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateArticle(payload) {
  const body = payload && typeof payload === 'object' ? payload : {};
  const errors = {};
  const values = {
    title: asTrimmedString(body.title),
    category: asTrimmedString(body.category),
    content: asTrimmedString(body.content),
    imageUrl: asTrimmedString(body.imageUrl),
  };

  for (const field of ['title', 'category', 'content']) {
    const { min, max } = LIMITS[field];
    if (!values[field]) {
      errors[field] = 'Ce champ est obligatoire.';
    } else if (values[field].length < min) {
      errors[field] = `Minimum ${min} caractères.`;
    } else if (values[field].length > max) {
      errors[field] = `Maximum ${max} caractères.`;
    }
  }

  if (values.imageUrl && !isHttpUrl(values.imageUrl)) {
    errors.imageUrl = "L'URL doit commencer par http:// ou https://.";
  }

  return { errors, values, valid: Object.keys(errors).length === 0 };
}

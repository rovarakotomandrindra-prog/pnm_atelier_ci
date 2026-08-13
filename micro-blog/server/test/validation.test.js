import assert from 'node:assert/strict';
import test from 'node:test';
import { validateArticle } from '../src/validation.js';

test('rejette les champs obligatoires manquants', () => {
  const { valid, errors } = validateArticle({});
  assert.equal(valid, false);
  assert.deepEqual(Object.keys(errors).sort(), ['category', 'content', 'title']);
});

test("rejette une URL d'image non http(s)", () => {
  const { valid, errors } = validateArticle({
    title: 'Un titre valide',
    category: 'Tech',
    content: 'Un contenu suffisamment long pour passer la validation.',
    imageUrl: 'javascript:alert(1)',
  });
  assert.equal(valid, false);
  assert.ok(errors.imageUrl);
});

test('accepte un article valide et normalise les espaces', () => {
  const { valid, values } = validateArticle({
    title: '  Un titre valide  ',
    category: ' Tech ',
    content: '  Un contenu suffisamment long pour passer la validation.  ',
  });
  assert.equal(valid, true);
  assert.equal(values.title, 'Un titre valide');
  assert.equal(values.category, 'Tech');
});

import { useId, useState } from 'react';
import type { ArticleDraft, FieldErrors } from '../types';
import { validateDraft } from '../validation';

const EMPTY_DRAFT: ArticleDraft = { title: '', category: '', content: '', imageUrl: '' };

const SUGGESTED_CATEGORIES = ['Annonce', 'Backend', 'Frontend', 'Design', 'Culture'];

type ArticleFormProps = {
  categories: string[];
  submitting: boolean;
  serverErrors: FieldErrors;
  onSubmit: (draft: ArticleDraft) => Promise<boolean>;
};

export function ArticleForm({ categories, submitting, serverErrors, onSubmit }: ArticleFormProps) {
  const formId = useId();
  const [draft, setDraft] = useState<ArticleDraft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState(false);

  const listId = `${formId}-categories`;
  const allErrors: FieldErrors = { ...serverErrors, ...errors };
  const options = [...new Set([...categories, ...SUGGESTED_CATEGORIES])].sort();

  function update<K extends keyof ArticleDraft>(field: K, value: string) {
    const next = { ...draft, [field]: value };
    setDraft(next);
    if (touched) setErrors(validateDraft(next));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    const nextErrors = validateDraft(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const created = await onSubmit({
      title: draft.title.trim(),
      category: draft.category.trim(),
      content: draft.content.trim(),
      imageUrl: draft.imageUrl.trim(),
    });
    if (created) {
      setDraft(EMPTY_DRAFT);
      setErrors({});
      setTouched(false);
    }
  }

  function fieldProps(field: keyof ArticleDraft) {
    const error = allErrors[field];
    return {
      id: `${formId}-${field}`,
      name: field,
      value: draft[field],
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${formId}-${field}-error` : undefined,
      className: error ? 'field__input field__input--error' : 'field__input',
    };
  }

  function errorFor(field: keyof ArticleDraft) {
    const error = allErrors[field];
    if (!error) return null;
    return (
      <p className="field__error" id={`${formId}-${field}-error`} role="alert">
        {error}
      </p>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h2 className="form__title">Nouvel article</h2>
      <p className="form__hint">Les champs marqués d'un astérisque sont obligatoires.</p>

      <div className="field">
        <label className="field__label" htmlFor={`${formId}-title`}>
          Titre *
        </label>
        <input
          {...fieldProps('title')}
          type="text"
          placeholder="Un titre accrocheur"
          onChange={(event) => update('title', event.target.value)}
        />
        {errorFor('title')}
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${formId}-category`}>
          Catégorie *
        </label>
        <input
          {...fieldProps('category')}
          type="text"
          list={listId}
          placeholder="Frontend, Design…"
          onChange={(event) => update('category', event.target.value)}
        />
        <datalist id={listId}>
          {options.map((category) => (
            <option key={category} value={category} />
          ))}
        </datalist>
        {errorFor('category')}
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${formId}-content`}>
          Contenu *
        </label>
        <textarea
          {...fieldProps('content')}
          rows={6}
          placeholder="Écrivez votre article…"
          onChange={(event) => update('content', event.target.value)}
        />
        {errorFor('content')}
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${formId}-imageUrl`}>
          Image URL <span className="field__optional">(optionnel)</span>
        </label>
        <input
          {...fieldProps('imageUrl')}
          type="url"
          placeholder="https://exemple.com/image.jpg"
          onChange={(event) => update('imageUrl', event.target.value)}
        />
        {errorFor('imageUrl')}
      </div>

      <button type="submit" className="button button--primary button--block" disabled={submitting}>
        {submitting ? 'Publication…' : "Publier l'article"}
      </button>
    </form>
  );
}

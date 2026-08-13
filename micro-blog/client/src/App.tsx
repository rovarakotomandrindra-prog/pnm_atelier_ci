import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import { ApiError, createArticle, fetchArticles } from './api';
import { ArticleCard } from './components/ArticleCard';
import { ArticleForm } from './components/ArticleForm';
import { Header } from './components/Header';
import type { Article, ArticleDraft, FieldErrors } from './types';

const ALL_CATEGORIES = 'Toutes';

export default function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const formRef = useRef<HTMLDivElement>(null);

  const loadArticles = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setLoadError(null);
    try {
      setArticles(await fetchArticles(signal));
    } catch (error) {
      if (signal?.aborted) return;
      setLoadError(error instanceof Error ? error.message : 'Erreur inconnue.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadArticles(controller.signal);
    return () => controller.abort();
  }, [loadArticles]);

  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(timeout);
  }, [notice]);

  const categories = useMemo(
    () => [...new Set(articles.map((article) => article.category))].sort(),
    [articles],
  );

  const visibleArticles = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory = category === ALL_CATEGORIES || article.category === category;
      const matchesSearch =
        !needle ||
        article.title.toLowerCase().includes(needle) ||
        article.content.toLowerCase().includes(needle);
      return matchesCategory && matchesSearch;
    });
  }, [articles, category, search]);

  async function handleSubmit(draft: ArticleDraft) {
    setSubmitting(true);
    setSubmitError(null);
    setFieldErrors({});
    try {
      const article = await createArticle(draft);
      setArticles((current) => [article, ...current]);
      setNotice('Article publié avec succès.');
      return true;
    } catch (error) {
      if (error instanceof ApiError) {
        setSubmitError(error.message);
        setFieldErrors(error.fieldErrors);
      } else {
        setSubmitError('Une erreur inattendue est survenue.');
      }
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="app">
      <Header
        articleCount={articles.length}
        onPublishClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })}
      />

      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}

      <main className="layout">
        <section className="feed" aria-label="Liste des articles">
          <div className="feed__filters">
            <input
              type="search"
              className="field__input"
              placeholder="Rechercher un article…"
              value={search}
              aria-label="Rechercher un article"
              onChange={(event) => setSearch(event.target.value)}
            />
            <select
              className="field__input"
              value={category}
              aria-label="Filtrer par catégorie"
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value={ALL_CATEGORIES}>{ALL_CATEGORIES}</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {loading && (
            <div className="grid" aria-busy="true" aria-live="polite">
              {[0, 1, 2, 3].map((index) => (
                <div className="card card--skeleton" key={index}>
                  <div className="skeleton skeleton--image" />
                  <div className="card__body">
                    <div className="skeleton skeleton--line skeleton--short" />
                    <div className="skeleton skeleton--line" />
                    <div className="skeleton skeleton--line" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && loadError && (
            <div className="state state--error" role="alert">
              <p>{loadError}</p>
              <button type="button" className="button" onClick={() => void loadArticles()}>
                Réessayer
              </button>
            </div>
          )}

          {!loading && !loadError && visibleArticles.length === 0 && (
            <div className="state">
              <p>Aucun article ne correspond à votre recherche.</p>
            </div>
          )}

          {!loading && !loadError && visibleArticles.length > 0 && (
            <div className="grid">
              {visibleArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </section>

        <aside className="sidebar" ref={formRef}>
          {submitError && (
            <div className="state state--error" role="alert">
              <p>{submitError}</p>
            </div>
          )}
          <ArticleForm
            categories={categories}
            submitting={submitting}
            serverErrors={fieldErrors}
            onSubmit={handleSubmit}
          />
        </aside>
      </main>

      <footer className="footer">
        <p>Micro-Blog — React + Vite &amp; API Express</p>
      </footer>
    </div>
  );
}

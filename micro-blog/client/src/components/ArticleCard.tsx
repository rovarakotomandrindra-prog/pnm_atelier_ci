import type { Article } from '../types';

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

function readingTime(content: string) {
  return Math.max(1, Math.round(content.split(/\s+/).length / 200));
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card">
      {article.imageUrl ? (
        <img
          className="card__image"
          src={article.imageUrl}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />
      ) : (
        <div className="card__image card__image--placeholder" aria-hidden="true">
          {article.title.slice(0, 1).toUpperCase()}
        </div>
      )}
      <div className="card__body">
        <div className="card__meta">
          <span className="badge">{article.category}</span>
          <span>{dateFormatter.format(new Date(article.createdAt))}</span>
        </div>
        <h2 className="card__title">{article.title}</h2>
        <p className="card__content">{article.content}</p>
        <p className="card__footer">{readingTime(article.content)} min de lecture</p>
      </div>
    </article>
  );
}

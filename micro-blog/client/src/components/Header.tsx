type HeaderProps = {
  articleCount: number;
  onPublishClick: () => void;
};

export function Header({ articleCount, onPublishClick }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">
          <span className="header__logo" aria-hidden="true">
            µ
          </span>
          <div>
            <p className="header__title">Micro-Blog</p>
            <p className="header__subtitle">
              {articleCount} article{articleCount > 1 ? 's' : ''} publié
              {articleCount > 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <button type="button" className="button button--primary" onClick={onPublishClick}>
          Publier un article
        </button>
      </div>
    </header>
  );
}

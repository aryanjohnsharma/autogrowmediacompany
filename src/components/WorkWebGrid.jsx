import './WorkWebGrid.css';

export function WorkWebGrid({ items }) {
  return (
    <div className="work-web-grid">
      {items.map((item) => {
        if (item.nda) {
          return (
            <article className="work-web-card work-web-card--nda" key={item.id}>
              <div className="work-web-nda-inner">
                <span className="work-web-nda-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="11" width="16" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </span>
                <h4>{item.title}</h4>
                <p>{item.subtitle}</p>
              </div>
            </article>
          );
        }

        return (
          <a
            key={item.id}
            className="work-web-card work-web-card--link"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${item.title}`}
          >
            <img
              className="work-web-img"
              src={item.src}
              alt={item.title}
              loading="eager"
              decoding="async"
              draggable={false}
            />
            <span className="work-web-overlay">
              <span className="work-web-meta">
                <span className="work-web-title">{item.title}</span>
                <span className="work-web-domain">{item.domain}</span>
              </span>
              <span className="work-web-arrow" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
          </a>
        );
      })}
    </div>
  );
}

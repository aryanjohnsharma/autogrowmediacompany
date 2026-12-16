import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { InstagramIcon } from '@hugeicons/core-free-icons';
import { RimButton } from './rim-button';
import './ClientShowcasePage.css';

function VideoCard({ video, index }) {
  const [playing, setPlaying] = useState(false);
  const src = `https://www.youtube-nocookie.com/embed/${video.id}?${
    video.si ? `si=${encodeURIComponent(video.si)}&` : ''
  }autoplay=1&rel=0`;
  const thumb = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
  const num = String(index + 1).padStart(2, '0');

  return (
    <article className="client-video-card">
      <div className="client-video-frame">
        {playing ? (
          <iframe
            className="client-video-iframe"
            src={src}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="client-video-facade"
            aria-label={`Play ${video.title}`}
            onClick={() => setPlaying(true)}
          >
            <img
              className="client-video-thumb"
              src={thumb}
              alt={video.title}
              loading={index < 4 ? 'eager' : 'lazy'}
            />
            <span className="client-video-scrim" aria-hidden="true" />
            <span className="client-video-play" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4.5 3.2L12.5 8L4.5 12.8V3.2Z" />
              </svg>
            </span>
            <span className="client-video-overlay">
              <span className="client-video-num">{num}</span>
              <span className="client-video-title">{video.title}</span>
            </span>
          </button>
        )}
      </div>
    </article>
  );
}

export function ClientShowcasePage({ client, allClients, onBack, onSelectClient }) {
  const otherClients = allClients.filter(
    (c) => c.id !== client.id && Array.isArray(c.videos) && c.videos.length > 0,
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [client.id]);

  return (
    <main className="client-page" id="top">
      <section className="client-page-inner section-pad">
        <button type="button" className="client-page-back" onClick={onBack}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20 12H4M10 18L4 12L10 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Back to Our Clientele</span>
        </button>

        <header className="client-page-hero">
          <div className="client-page-identity">
            <img
              className="client-page-avatar"
              src={client.avatar}
              alt={client.name}
            />
            <div className="client-page-copy">
              <h1>{client.name}</h1>
              <p>{client.background}</p>
              <span className="client-page-count">
                {client.videos.length} {client.videos.length === 1 ? 'video' : 'videos'}
              </span>
            </div>
          </div>
          <div className="client-page-actions">
            <RimButton
              white
              withArrow
              onClick={() => window.open(client.url, '_blank', 'noopener,noreferrer')}
            >
              <HugeiconsIcon icon={InstagramIcon} size={16} strokeWidth={1.8} aria-hidden="true" />
              Instagram
            </RimButton>
          </div>
        </header>

        <div className="client-video-grid">
          {client.videos.map((video, index) => (
            <VideoCard key={video.id} video={video} index={index} />
          ))}
        </div>

        {otherClients.length > 0 && (
          <section className="client-page-more">
            <h2>More Clientele</h2>
            <div className="client-page-more-grid">
              {otherClients.map((other) => (
                <a
                  key={other.id}
                  href={`#client/${other.id}`}
                  className="work-clientele-card"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectClient(other.id);
                  }}
                >
                  <img
                    className="work-clientele-avatar"
                    src={other.avatar}
                    alt={other.name}
                    loading="lazy"
                  />
                  <div className="work-clientele-meta">
                    <h4>{other.name}</h4>
                    <p>{other.background}</p>
                    <span className="work-clientele-count">
                      {other.videos.length} {other.videos.length === 1 ? 'video' : 'videos'}
                    </span>
                  </div>
                  <svg
                    className="work-clientele-arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7 17L17 7M17 7H8M17 7V16"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

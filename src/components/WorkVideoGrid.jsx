import { useEffect, useState } from 'react';
import './WorkVideoGrid.css';

function buildEmbedUrl(item) {
  if (item.provider === 'vimeo') {
    const params = new URLSearchParams();
    if (item.hash) params.set('h', item.hash);
    params.set('autoplay', '1');
    params.set('muted', '0');
    params.set('controls', '1');
    params.set('playsinline', '1');
    params.set('title', '0');
    params.set('byline', '0');
    params.set('portrait', '0');
    params.set('dnt', '1');
    params.set('app_id', '58479');
    return `https://player.vimeo.com/video/${item.videoId}?${params.toString()}`;
  }

  const siPart = item.si ? `si=${encodeURIComponent(item.si)}&` : '';
  return `https://www.youtube-nocookie.com/embed/${item.videoId}?${siPart}autoplay=1&rel=0&playsinline=1`;
}

function getThumbUrl(item) {
  if (item.thumb) return item.thumb;
  return `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`;
}

function WorkVideoCard({ item, isPlaying, onPlay }) {
  const thumb = getThumbUrl(item);
  const label = item.ariaLabel || item.title || 'Play video';

  return (
    <article
      className={`work-video-card is-${item.kind || 'portrait'}${isPlaying ? ' is-playing' : ''}`}
    >
      <div className="work-video-frame">
        {isPlaying ? (
          <iframe
            className="work-video-iframe"
            src={buildEmbedUrl(item)}
            title={label}
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="work-video-facade"
            aria-label={`Play ${label}`}
            onClick={() => onPlay(item.id)}
          >
            <img
              className="work-video-thumb"
              src={thumb}
              alt={label}
              loading="eager"
              decoding="async"
            />
            <span className="work-video-scrim" aria-hidden="true" />
            <span className="work-video-play" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4.5 3.2L12.5 8L4.5 12.8V3.2Z" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </article>
  );
}

export function WorkVideoGrid({ items, preloadUrls = [] }) {
  const [playingId, setPlayingId] = useState(null);

  // Stop playback when switching subsection tabs.
  const signature = items.map((i) => i.id).join(',');
  useEffect(() => {
    setPlayingId(null);
  }, [signature]);

  // Warm the browser cache for sibling Video subsection thumbnails so tab switches feel instant.
  useEffect(() => {
    if (!preloadUrls.length) return;
    preloadUrls.forEach((url) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
    });
  }, [preloadUrls]);

  const landscapeItems = items.filter((item) => item.kind === 'landscape');
  const portraitItems = items.filter((item) => item.kind !== 'landscape');

  return (
    <div className="work-video-shell">
      {landscapeItems.length > 0 && (
        <div
          className="work-video-row work-video-row--landscape"
          data-count={landscapeItems.length}
        >
          {landscapeItems.map((item) => (
            <WorkVideoCard
              key={item.id}
              item={item}
              isPlaying={playingId === item.id}
              onPlay={setPlayingId}
            />
          ))}
        </div>
      )}
      {portraitItems.length > 0 && (
        <div
          className="work-video-row work-video-row--portrait"
          data-count={portraitItems.length}
        >
          {portraitItems.map((item) => (
            <WorkVideoCard
              key={item.id}
              item={item}
              isPlaying={playingId === item.id}
              onPlay={setPlayingId}
            />
          ))}
        </div>
      )}
    </div>
  );
}

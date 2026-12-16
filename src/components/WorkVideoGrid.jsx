import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { WorkMarquee } from './WorkMarquee';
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

function WorkVideoModal({ item, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  if (!item) return null;

  const label = item.ariaLabel || item.title || 'Video preview';

  return createPortal(
    <div
      className="work-video-modal"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="work-video-modal__close"
        aria-label="Close video"
        onClick={onClose}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      <div className="work-video-modal__stage" data-format={item.kind || 'portrait'}>
        <iframe
          className="work-video-modal__iframe"
          src={buildEmbedUrl(item)}
          title={label}
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>,
    document.body,
  );
}

export function WorkVideoGrid({ items, preloadUrls = [] }) {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const signature = items.map((i) => i.id).join(',');
  useEffect(() => {
    setSelectedVideo(null);
  }, [signature]);

  // Warm browser cache for sibling Video subsection thumbnails so tab switches feel instant.
  useEffect(() => {
    if (!preloadUrls.length) return;
    preloadUrls.forEach((url) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
    });
  }, [preloadUrls]);

  return (
    <>
      <WorkMarquee
        items={items}
        ariaLabel="Our Work video showcase"
        modalOpen={Boolean(selectedVideo)}
        renderItem={(item, _idx, consumeDragClick) => {
          const thumb = getThumbUrl(item);
          const label = item.ariaLabel || item.title || 'Play video';

          return (
            <article className={`work-video-card is-${item.kind || 'portrait'}`}>
              <div className="work-video-frame">
                <button
                  type="button"
                  className="work-video-facade"
                  aria-label={`Play ${label}`}
                  onClick={() => {
                    if (consumeDragClick()) return;
                    setSelectedVideo(item);
                  }}
                >
                  <img
                    className="work-video-thumb"
                    src={thumb}
                    alt={label}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                  />
                  <span className="work-video-scrim" aria-hidden="true" />
                  <span className="work-video-play" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M4.5 3.2L12.5 8L4.5 12.8V3.2Z" />
                    </svg>
                  </span>
                  {item.vibe && (
                    <span className="work-video-vibe">
                      <span>{item.vibe}</span>
                    </span>
                  )}
                </button>
              </div>
            </article>
          );
        }}
      />

      {selectedVideo && (
        <WorkVideoModal
          item={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </>
  );
}

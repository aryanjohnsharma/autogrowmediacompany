import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { WorkMarquee } from './WorkMarquee';
import './WorkGraphicsGrid.css';

function GraphicLightbox({ items, activeIndex, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const item = items[activeIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (!item) return null;

  const preventContext = (event) => event.preventDefault();

  return createPortal(
    <div
      className="work-graphic-modal"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      onContextMenu={preventContext}
      onDragStart={preventContext}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="work-graphic-modal__close"
        aria-label="Close graphic preview"
        onClick={onClose}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      <div className="work-graphic-modal__stage">
        <button
          type="button"
          className="work-graphic-modal__nav is-prev"
          aria-label="Previous graphic"
          onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
        >
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10.5 3.5L6 8l4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="work-graphic-modal__frame">
          <img
            className="work-graphic-modal__img"
            src={encodeURI(item.src)}
            alt={item.alt}
            draggable={false}
          />
        </div>

        <button
          type="button"
          className="work-graphic-modal__nav is-next"
          aria-label="Next graphic"
          onClick={() => onNavigate((activeIndex + 1) % items.length)}
        >
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M5.5 3.5L10 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>,
    document.body,
  );
}

export function WorkGraphicsGrid({ items }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const preventContext = (event) => event.preventDefault();

  return (
    <>
      <WorkMarquee
        items={items}
        ariaLabel="Our Work graphics showcase"
        modalOpen={activeIndex !== null}
        onContextMenu={preventContext}
        onDragStart={preventContext}
        renderItem={(item, index, consumeDragClick) => (
          <article className="work-graphic-card">
            <button
              type="button"
              className="work-graphic-trigger"
              aria-label={`View ${item.alt}`}
              onClick={() => {
                if (consumeDragClick()) return;
                setActiveIndex(index);
              }}
            >
              <img
                className="work-graphic-img"
                src={encodeURI(item.src)}
                alt={item.alt}
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </button>
          </article>
        )}
      />

      {activeIndex !== null && (
        <GraphicLightbox
          items={items}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </>
  );
}

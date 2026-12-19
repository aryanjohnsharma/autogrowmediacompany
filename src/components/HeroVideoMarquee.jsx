import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './HeroVideoMarquee.css';

const MARQUEE_SPEED_PX = 48;
const FAST_HOLD_SPEED_PX = 340;
const STEP_JUMP_PX = 360;
const CARD_GAP_PX = 16;
const INITIAL_EAGER_COUNT = 6;
const INITIAL_EAGER_COUNT_MOBILE = 2;

function getInitialEagerCount() {
  if (typeof window === 'undefined') return INITIAL_EAGER_COUNT;
  return window.innerWidth <= 768 ? INITIAL_EAGER_COUNT_MOBILE : INITIAL_EAGER_COUNT;
}

let vimeoApiPromise = null;

function ensureVimeoApi() {
  if (window.Vimeo?.Player) return Promise.resolve(window.Vimeo.Player);
  if (vimeoApiPromise) return vimeoApiPromise;

  vimeoApiPromise = new Promise((resolve) => {
    const existing = document.querySelector('script[src*="player.vimeo.com/api/player.js"]');
    if (existing) {
      if (window.Vimeo?.Player) {
        resolve(window.Vimeo.Player);
        return;
      }
      existing.addEventListener('load', () => resolve(window.Vimeo?.Player || null), { once: true });
      existing.addEventListener('error', () => resolve(null), { once: true });
      window.setTimeout(() => resolve(window.Vimeo?.Player || null), 3000);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://player.vimeo.com/api/player.js';
    script.async = true;
    script.onload = () => resolve(window.Vimeo?.Player || null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });

  return vimeoApiPromise;
}

function buildVimeoUrl(video, { preview }) {
  const params = new URLSearchParams();
  if (video.hash) params.set('h', video.hash);
  if (preview) {
    params.set('muted', '1');
    params.set('quality', '360p');
    params.set('pip', '0');
  } else {
    params.set('muted', '0');
  }
  params.set('autoplay', '1');
  params.set('loop', '1');
  params.set('controls', '0');
  params.set('autopause', '0');
  params.set('playsinline', '1');
  params.set('title', '0');
  params.set('byline', '0');
  params.set('portrait', '0');
  params.set('dnt', '1');
  params.set('app_id', '58479');
  return `https://player.vimeo.com/video/${video.id}?${params.toString()}`;
}

function buildOriginUrl(video) {
  return video.hash
    ? `https://vimeo.com/${video.id}/${video.hash}`
    : `https://vimeo.com/${video.id}`;
}

function SoundIcon({ unmuted }) {
  if (unmuted) {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M2.5 6.2H5.2L8.6 3.3V12.7L5.2 9.8H2.5V6.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M11.2 5.4C12 6.2 12.4 7.1 12.4 8C12.4 8.9 12 9.8 11.2 10.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M13.2 3.8C14.4 5 15 6.4 15 8C15 9.6 14.4 11 13.2 12.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 6.2H5.2L8.6 3.3V12.7L5.2 9.8H2.5V6.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M11.2 6L14.6 10M14.6 6L11.2 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function ExpandedVideoModal({ video, onClose }) {
  const iframeRef = useRef(null);
  const playerRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (playerRef.current) {
        playerRef.current.destroy().catch(() => {});
        playerRef.current = null;
      }
    };
  }, []);

  const handleIframeLoad = async () => {
    const iframe = iframeRef.current;
    const VimeoPlayer = await ensureVimeoApi();
    if (!iframe || !VimeoPlayer) return;

    const player = new VimeoPlayer(iframe);
    playerRef.current = player;

    player.on('play', () => setIsPlaying(true));
    player.on('pause', () => setIsPlaying(false));
    player.on('volumechange', (data) => {
      if (typeof data?.muted === 'boolean') setIsMuted(data.muted);
    });

    player
      .setMuted(false)
      .then(() => player.setVolume(1))
      .then(() => player.play())
      .then(() => {
        setIsMuted(false);
        setIsPlaying(true);
      })
      .catch(() => {
        player
          .setMuted(true)
          .then(() => player.play())
          .then(() => {
            setIsMuted(true);
            setIsPlaying(true);
          })
          .catch(() => {});
      });
  };

  const togglePlayback = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) {
      player.pause().catch(() => {});
    } else {
      player.play().catch(() => {});
    }
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;
    const nextMuted = !isMuted;
    player
      .setMuted(nextMuted)
      .then(() => {
        if (!nextMuted) return player.setVolume(1);
        return undefined;
      })
      .then(() => {
        setIsMuted(nextMuted);
        if (!isPlaying) return player.play();
        return undefined;
      })
      .catch(() => {});
  };

  return createPortal(
    <div
      className="hero-video-modal"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="hero-video-modal__close"
        aria-label="Close video"
        onClick={onClose}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      <div className="hero-video-modal__dialog">
        <div
          className="hero-video-modal__stage"
          data-format={video.format}
          onClick={togglePlayback}
        >
          <iframe
            ref={iframeRef}
            className="hero-video-modal__iframe"
            src={buildVimeoUrl(video, { preview: false })}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={handleIframeLoad}
          />
          {!isPlaying && (
            <span className="hero-video-modal__paused-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4.5 3.2L12.5 8L4.5 12.8V3.2Z" />
              </svg>
            </span>
          )}
        </div>

        <div className="hero-video-modal__bar">
          <button type="button" className="hero-video-modal__btn" onClick={togglePlayback}>
            {isPlaying ? (
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <rect x="3.5" y="3" width="3" height="10" rx="0.8" />
                <rect x="9.5" y="3" width="3" height="10" rx="0.8" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4.5 3.2L12.5 8L4.5 12.8V3.2Z" />
              </svg>
            )}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            className={!isMuted ? 'hero-video-modal__btn is-active' : 'hero-video-modal__btn'}
            onClick={toggleMute}
          >
            <SoundIcon unmuted={!isMuted} />
            <span>{isMuted ? 'Unmute' : 'Sound on'}</span>
          </button>
          <span className="hero-video-modal__sep" aria-hidden="true" />
          <a
            className="hero-video-modal__btn hero-video-modal__btn--link"
            href={buildOriginUrl(video)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Vimeo</span>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/**
 * Infinite horizontal marquee of looping Vimeo embeds.
 * Loads initial visible cards first for speed, includes per-card sound toggle,
 * and opens a minimal aspect-matched audio modal on click.
 */
export function HeroVideoMarquee({ videos, enabled = true, onInitialReady }) {
  const viewportRef = useRef(null);
  const cardRefs = useRef([]);
  const previewPlayersRef = useRef([]);
  const cardInViewRef = useRef([]);
  const readyIndicesRef = useRef(new Set());
  const reportedReadyRef = useRef(false);
  const triggerRef = useRef(null);
  const openedByKeyboardRef = useRef(false);
  const usedKeyboardRef = useRef(false);
  const lastDragMovedRef = useRef(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [manualPaused, setManualPaused] = useState(false);
  const [unmutedIndex, setUnmutedIndex] = useState(null);
  const [mountLimit, setMountLimit] = useState(0);

  const stateRef = useRef({
    scrollX: 0,
    targetScrollX: 0,
    velocity: 0,
    boost: 0,
    holdDir: 0,
    totalWidth: 0,
    offsets: [],
    widths: [],
    hovered: false,
    focused: false,
    manualPaused: false,
    modalOpen: false,
    drag: null,
  });

  stateRef.current.manualPaused = manualPaused;
  stateRef.current.modalOpen = Boolean(selectedVideo);

  // Wait until hero background video is ready before mounting marquee Vimeo streams.
  useEffect(() => {
    if (!enabled) return undefined;
    if (mountLimit === 0) {
      setMountLimit(getInitialEagerCount());
      return undefined;
    }
    if (mountLimit >= videos.length) return undefined;
    const timer = window.setTimeout(() => setMountLimit(videos.length), 1100);
    return () => window.clearTimeout(timer);
  }, [enabled, mountLimit, videos.length]);

  const markCardReady = (index) => {
    const card = cardRefs.current[index];
    if (card && card.getAttribute('data-video-ready') !== 'true') {
      card.setAttribute('data-video-ready', 'true');
    }
    readyIndicesRef.current.add(index);
    const threshold = Math.min(window.innerWidth <= 768 ? 1 : 3, videos.length);
    if (!reportedReadyRef.current && readyIndicesRef.current.size >= threshold) {
      reportedReadyRef.current = true;
      onInitialReady?.();
    }
  };

  const handlePreviewLoad = async (index, iframeEl) => {
    if (!iframeEl) return;
    if (index < INITIAL_EAGER_COUNT && mountLimit < videos.length) {
      setMountLimit(videos.length);
    }

    const VimeoPlayer = await ensureVimeoApi();
    if (!VimeoPlayer) {
      markCardReady(index);
      return;
    }

    if (previewPlayersRef.current[index]) {
      previewPlayersRef.current[index].destroy().catch(() => {});
    }

    const player = new VimeoPlayer(iframeEl);
    previewPlayersRef.current[index] = player;

    const revealOnFrame = () => markCardReady(index);
    player.on('timeupdate', (data) => {
      if (data?.seconds > 0.04) revealOnFrame();
    });
    player.on('bufferstart', () => {
      // Keep crisp poster visible underneath if a stream stalls, instead of showing Vimeo's spinner.
      const card = cardRefs.current[index];
      if (card && card.getAttribute('data-video-ready') === 'true') {
        card.removeAttribute('data-video-ready');
      }
    });

    player.setMuted(true).catch(() => {});
    if (cardInViewRef.current[index] !== false) {
      player.play().catch(() => {});
    } else {
      player.pause().catch(() => {});
    }

    // Ensure the page preloader settles promptly even if Vimeo buffers slowly.
    window.setTimeout(() => {
      if (!reportedReadyRef.current) {
        reportedReadyRef.current = true;
        onInitialReady?.();
      }
    }, 1500);
  };

  const muteAllPreviews = () => {
    previewPlayersRef.current.forEach((player) => {
      player?.setMuted?.(true).catch(() => {});
    });
    setUnmutedIndex(null);
  };

  const handleToggleCardSound = async (index, event) => {
    event.stopPropagation();
    let player = previewPlayersRef.current[index];
    if (!player) {
      const iframeEl = cardRefs.current[index]?.querySelector('iframe');
      const VimeoPlayer = await ensureVimeoApi();
      if (iframeEl && VimeoPlayer) {
        player = new VimeoPlayer(iframeEl);
        previewPlayersRef.current[index] = player;
      }
    }
    if (!player) return;

    if (unmutedIndex === index) {
      setUnmutedIndex(null);
      player.setMuted(true).catch(() => {});
      return;
    }

    previewPlayersRef.current.forEach((p, idx) => {
      if (idx !== index) p?.setMuted?.(true).catch(() => {});
    });

    setUnmutedIndex(index);
    try {
      await player.setMuted(false);
      await player.setVolume(1).catch(() => {});
      await player.play().catch(() => {});
    } catch {
      setUnmutedIndex(null);
      player.setMuted(true).catch(() => {});
    }
  };

  useEffect(() => {
    const players = previewPlayersRef.current;
    return () => {
      players.forEach((player) => player?.destroy?.().catch(() => {}));
    };
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reducedMotion) return undefined;

    const measure = () => {
      const state = stateRef.current;
      const widths = [];
      const offsets = [];
      let cursor = 0;

      for (let i = 0; i < videos.length; i += 1) {
        const el = cardRefs.current[i];
        const width = el ? el.offsetWidth : 200;
        widths.push(width);
        offsets.push(cursor);
        cursor += width + CARD_GAP_PX;
      }

      state.widths = widths;
      state.offsets = offsets;
      state.totalWidth = Math.max(1, cursor);
    };

    const positionCards = () => {
      const state = stateRef.current;
      const total = state.totalWidth;
      if (!total) return;

      const viewportWidth = viewport.clientWidth || window.innerWidth;
      for (let i = 0; i < videos.length; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const width = state.widths[i] || 0;
        const base = state.offsets[i] || 0;
        let x = (((base - state.scrollX) % total) + total) % total;
        if (x > total - width - CARD_GAP_PX) {
          x -= total;
        }
        el.style.transform = `translate3d(${x}px, -50%, 0)`;

        // Only decode/play cards near or inside the viewport so 15 streams don't starve each other.
        const inView = x > -width - 240 && x < viewportWidth + 240;
        const wasInView = cardInViewRef.current[i];
        if (inView !== wasInView) {
          cardInViewRef.current[i] = inView;
          const player = previewPlayersRef.current[i];
          if (player) {
            if (inView) {
              player.play().catch(() => {});
            } else {
              player.pause().catch(() => {});
            }
          }
        }
      }
    };

    measure();
    positionCards();

    const resizeObserver = new ResizeObserver(() => {
      measure();
      positionCards();
    });
    resizeObserver.observe(viewport);

    let raf = 0;
    let last = 0;
    let visible = true;

    const intersectionObserver = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) last = 0;
    });
    intersectionObserver.observe(viewport);

    const frame = (now) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;

      const state = stateRef.current;
      const shouldAdvance =
        visible &&
        !document.hidden &&
        !state.hovered &&
        !state.focused &&
        !state.manualPaused &&
        !state.modalOpen &&
        !state.drag;

      if (dt > 0) {
        if (state.drag) {
          // Elastic spring ease toward pointer target while dragging.
          const follow = 1 - Math.exp(-dt * 26);
          state.scrollX += (state.targetScrollX - state.scrollX) * follow;
        } else {
          if (state.holdDir !== 0 && !state.modalOpen) {
            state.scrollX += state.holdDir * FAST_HOLD_SPEED_PX * dt;
            state.velocity = 0;
          } else if (Math.abs(state.velocity) > 6) {
            // Apple-style inertial ease-out glide on release, blending smoothly into auto-scroll.
            state.scrollX += state.velocity * dt;
            state.velocity *= Math.exp(-dt * 4.2);
            if (shouldAdvance) {
              const autoBlend = Math.max(0, 1 - Math.min(1, Math.abs(state.velocity) / 180));
              state.scrollX += MARQUEE_SPEED_PX * autoBlend * dt;
            }
          } else {
            state.velocity = 0;
            if (shouldAdvance) {
              state.scrollX += MARQUEE_SPEED_PX * dt;
            }
          }
          if (Math.abs(state.boost) > 0.25) {
            const step = state.boost * (1 - Math.exp(-dt * 10));
            state.scrollX += step;
            state.boost -= step;
          } else {
            state.boost = 0;
          }
          state.targetScrollX = state.scrollX;
        }
      }

      positionCards();
      raf = window.requestAnimationFrame(frame);
    };

    raf = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [videos]);

  const handlePointerDown = (event) => {
    usedKeyboardRef.current = false;
    if (event.button !== 0 || event.target.closest('[data-marquee-toggle], .hero-marquee__sound')) return;
    stateRef.current.velocity = 0;
    stateRef.current.boost = 0;
    stateRef.current.targetScrollX = stateRef.current.scrollX;
    stateRef.current.drag = {
      id: event.pointerId,
      x0: event.clientX,
      y0: event.clientY,
      startScroll: stateRef.current.scrollX,
      lastX: event.clientX,
      lastTime: performance.now(),
      vel: 0,
      moved: false,
    };
  };

  const handlePointerMove = (event) => {
    const drag = stateRef.current.drag;
    if (!drag || drag.id !== event.pointerId) return;
    const now = performance.now();
    const dx = event.clientX - drag.x0;
    const dy = event.clientY - drag.y0;
    if (!drag.moved && Math.hypot(dx, dy) > 6) {
      if (Math.abs(dy) > Math.abs(dx) && event.pointerType !== 'mouse') {
        stateRef.current.drag = null;
        return;
      }
      drag.moved = true;
      viewportRef.current?.setPointerCapture?.(event.pointerId);
      viewportRef.current?.classList.add('is-dragging');
    }
    if (drag.moved) {
      const stepDt = Math.max(0.004, (now - drag.lastTime) / 1000);
      const instantVel = -(event.clientX - drag.lastX) / stepDt;
      // Exponentially smoothed release velocity for Apple-like inertia.
      drag.vel = drag.vel * 0.55 + instantVel * 0.45;
      drag.lastX = event.clientX;
      drag.lastTime = now;
      stateRef.current.targetScrollX = drag.startScroll - dx;
    }
  };

  const finishDrag = (event) => {
    const drag = stateRef.current.drag;
    if (!drag || drag.id !== event.pointerId) return;
    lastDragMovedRef.current = drag.moved;
    const stale = performance.now() - drag.lastTime > 90;
    stateRef.current.velocity = drag.moved && !stale ? Math.max(-2400, Math.min(2400, drag.vel)) : 0;
    stateRef.current.drag = null;
    viewportRef.current?.classList.remove('is-dragging');
    if (viewportRef.current?.hasPointerCapture?.(event.pointerId)) {
      viewportRef.current.releasePointerCapture(event.pointerId);
    }
  };

  const handleCardClick = (video, event) => {
    if (lastDragMovedRef.current) {
      lastDragMovedRef.current = false;
      return;
    }
    openedByKeyboardRef.current = event.detail === 0;
    triggerRef.current = event.currentTarget;
    muteAllPreviews();
    setSelectedVideo(video);
  };

  const handleCloseModal = () => {
    stateRef.current.focused = false;
    stateRef.current.hovered = false;
    setSelectedVideo(null);
    if (openedByKeyboardRef.current && usedKeyboardRef.current) {
      window.requestAnimationFrame(() => {
        triggerRef.current?.focus({ preventScroll: true });
      });
    }
  };

  return (
    <div
      className="hero-marquee"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client video work"
      onKeyDownCapture={() => {
        usedKeyboardRef.current = true;
      }}
    >
      <div
        ref={viewportRef}
        className="hero-marquee__viewport"
        onMouseEnter={() => {
          stateRef.current.hovered = true;
        }}
        onMouseLeave={() => {
          stateRef.current.hovered = false;
        }}
        onFocusCapture={(event) => {
          if (usedKeyboardRef.current && event.target.matches(':focus-visible')) {
            stateRef.current.focused = true;
          }
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            stateRef.current.focused = false;
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onWheel={(event) => {
          const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : 0;
          if (!delta) return;
          event.preventDefault();
          stateRef.current.scrollX += delta;
        }}
      >
        <div className="hero-marquee__track">
          {videos.map((video, index) => {
            const isUnmuted = unmutedIndex === index;
            return (
              <div
                key={video.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="hero-marquee__card"
                data-format={video.format}
              >
                {video.poster && (
                  <img
                    className="hero-marquee__poster"
                    src={video.poster}
                    alt=""
                    aria-hidden="true"
                    loading={index < 6 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                  />
                )}
                {index < mountLimit && (
                  <iframe
                    className="hero-marquee__iframe"
                    src={buildVimeoUrl(video, { preview: true })}
                    title={video.title}
                    tabIndex={-1}
                    aria-hidden="true"
                    loading="eager"
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    onLoad={(event) => handlePreviewLoad(index, event.currentTarget)}
                  />
                )}
                <button
                  type="button"
                  className="hero-marquee__hit"
                  aria-label={`Expand ${video.title} with sound`}
                  onClick={(event) => handleCardClick(video, event)}
                />
                <button
                  type="button"
                  className="hero-marquee__sound"
                  aria-pressed={isUnmuted}
                  aria-label={isUnmuted ? `Mute ${video.title}` : `Unmute ${video.title}`}
                  onClick={(event) => handleToggleCardSound(index, event)}
                >
                  <SoundIcon unmuted={isUnmuted} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="hero-marquee__nav is-prev"
        aria-label="Scroll slideshow backward"
        onPointerDown={(e) => {
          e.stopPropagation();
          stateRef.current.holdDir = -1;
        }}
        onPointerUp={() => {
          stateRef.current.holdDir = 0;
        }}
        onPointerLeave={() => {
          stateRef.current.holdDir = 0;
        }}
        onPointerCancel={() => {
          stateRef.current.holdDir = 0;
        }}
        onClick={() => {
          stateRef.current.boost -= STEP_JUMP_PX;
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M10.5 3.5L6 8l4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <button
        type="button"
        className="hero-marquee__nav is-next"
        aria-label="Scroll slideshow forward"
        onPointerDown={(e) => {
          e.stopPropagation();
          stateRef.current.holdDir = 1;
        }}
        onPointerUp={() => {
          stateRef.current.holdDir = 0;
        }}
        onPointerLeave={() => {
          stateRef.current.holdDir = 0;
        }}
        onPointerCancel={() => {
          stateRef.current.holdDir = 0;
        }}
        onClick={() => {
          stateRef.current.boost += STEP_JUMP_PX;
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M5.5 3.5L10 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="hero-marquee__controls">
        <button
          type="button"
          className="hero-marquee__toggle"
          data-marquee-toggle=""
          aria-pressed={manualPaused}
          aria-label={manualPaused ? 'Resume video carousel' : 'Pause video carousel'}
          onClick={() => setManualPaused((prev) => !prev)}
        >
          {manualPaused ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d="M3 2.2v7.6L9.5 6 3 2.2Z" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <rect x="2.5" y="2.2" width="2.4" height="7.6" rx="0.6" />
              <rect x="7.1" y="2.2" width="2.4" height="7.6" rx="0.6" />
            </svg>
          )}
        </button>
      </div>

      {selectedVideo && (
        <ExpandedVideoModal video={selectedVideo} onClose={handleCloseModal} />
      )}
    </div>
  );
}

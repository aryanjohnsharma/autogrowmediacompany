import { useEffect, useRef, useState } from 'react';
import './WorkMarquee.css';

const MARQUEE_SPEED_PX = 42;
const FAST_HOLD_SPEED_PX = 320;
const STEP_JUMP_PX = 340;
const CARD_GAP_PX = 18;

/**
 * Continuous left-sliding horizontal marquee shared by Our Work > Video and Graphics.
 * Repeats items cleanly so wide viewports never show empty loop seams, supports pointer drag
 * and wheel scrolling, and pauses automatically when hovered or when a modal is open.
 */
export function WorkMarquee({
  items,
  ariaLabel,
  modalOpen = false,
  renderItem,
  onContextMenu,
  onDragStart,
}) {
  const viewportRef = useRef(null);
  const cardRefs = useRef([]);
  const lastDragMovedRef = useRef(false);
  const [manualPaused, setManualPaused] = useState(false);

  const repeatCount = items.length <= 2 ? 4 : items.length <= 4 ? 3 : 2;
  const repeated = [];
  for (let r = 0; r < repeatCount; r += 1) {
    for (let i = 0; i < items.length; i += 1) {
      repeated.push({ item: items[i], index: i, key: `${r}-${items[i].id}` });
    }
  }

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
    manualPaused: false,
    modalOpen: false,
    drag: null,
  });

  stateRef.current.manualPaused = manualPaused;
  stateRef.current.modalOpen = modalOpen;

  const signature = items.map((i) => i.id).join(',');

  useEffect(() => {
    stateRef.current.scrollX = 0;
    stateRef.current.targetScrollX = 0;
    stateRef.current.velocity = 0;
    stateRef.current.boost = 0;
    cardRefs.current = cardRefs.current.slice(0, repeated.length);
  }, [signature, repeated.length]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const measure = () => {
      const state = stateRef.current;
      const widths = [];
      const offsets = [];
      let cursor = 0;

      for (let i = 0; i < repeated.length; i += 1) {
        const el = cardRefs.current[i];
        const width = el ? el.offsetWidth : 240;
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

      for (let i = 0; i < repeated.length; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const width = state.widths[i] || 0;
        const base = state.offsets[i] || 0;
        let x = (((base - state.scrollX) % total) + total) % total;
        if (x > total - width - CARD_GAP_PX) {
          x -= total;
        }
        el.style.transform = `translate3d(${x}px, -50%, 0)`;
      }
    };

    measure();
    positionCards();

    const resizeObserver = new ResizeObserver(() => {
      measure();
      positionCards();
    });
    resizeObserver.observe(viewport);

    if (reducedMotion) {
      return () => resizeObserver.disconnect();
    }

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
  }, [signature, repeated.length]);

  const handlePointerDown = (event) => {
    if (event.button !== 0 || event.target.closest('.work-marquee__nav, .work-marquee__toggle')) {
      return;
    }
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

  const consumeDragClick = () => {
    if (!lastDragMovedRef.current) return false;
    lastDragMovedRef.current = false;
    return true;
  };

  return (
    <div
      className="work-marquee"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onContextMenu={onContextMenu}
      onDragStart={onDragStart}
    >
      <div
        ref={viewportRef}
        className="work-marquee__viewport"
        onMouseEnter={() => {
          stateRef.current.hovered = true;
        }}
        onMouseLeave={() => {
          stateRef.current.hovered = false;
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
        <div className="work-marquee__track">
          {repeated.map(({ item, index, key }, slot) => (
            <div
              key={key}
              ref={(el) => {
                cardRefs.current[slot] = el;
              }}
              className="work-marquee__slot"
              data-format={item.kind || 'portrait'}
            >
              {renderItem(item, index, consumeDragClick)}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="work-marquee__nav is-prev"
        aria-label="Scroll backward"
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
        className="work-marquee__nav is-next"
        aria-label="Scroll forward"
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

      <div className="work-marquee__controls">
        <button
          type="button"
          className="work-marquee__toggle"
          aria-pressed={manualPaused}
          aria-label={manualPaused ? 'Resume slideshow' : 'Pause slideshow'}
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
    </div>
  );
}

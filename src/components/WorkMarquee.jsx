import { useEffect, useRef, useState } from 'react';
import './WorkMarquee.css';

const AUTO_SPEED_PX = 38;
const FAST_HOLD_SPEED_PX = 320;
const STEP_JUMP_PX = 340;
const CARD_GAP_PX = 18;

/**
 * Bounded horizontal showcase track shared by Our Work > Video and Graphics.
 * Renders each item once with a clear left start and right end, auto-scrolls
 * back and forth (ping-pong) when overflowing, centers cleanly when items fit,
 * and supports Apple-style elastic rubber-band drag + inertial momentum.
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
  const [edgeState, setEdgeState] = useState({ scrollable: false, atStart: true, atEnd: true });

  const stateRef = useRef({
    scrollX: 0,
    targetScrollX: 0,
    velocity: 0,
    boost: 0,
    holdDir: 0,
    autoDir: 1,
    totalWidth: 0,
    maxScroll: 0,
    viewportWidth: 0,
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
    const s = stateRef.current;
    s.scrollX = 0;
    s.targetScrollX = 0;
    s.velocity = 0;
    s.boost = 0;
    s.autoDir = 1;
    cardRefs.current = cardRefs.current.slice(0, items.length);
  }, [signature, items.length]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const measure = () => {
      const state = stateRef.current;
      const vw = viewport.clientWidth || window.innerWidth;
      const widths = [];
      const offsets = [];
      let cursor = 0;

      for (let i = 0; i < items.length; i += 1) {
        const el = cardRefs.current[i];
        const width = el ? el.offsetWidth : 240;
        widths.push(width);
        offsets.push(cursor);
        cursor += width + (i < items.length - 1 ? CARD_GAP_PX : 0);
      }

      state.widths = widths;
      state.offsets = offsets;
      state.viewportWidth = vw;
      state.totalWidth = cursor;
      state.maxScroll = Math.max(0, cursor - vw);
      if (state.scrollX > state.maxScroll) {
        state.scrollX = state.maxScroll;
        state.targetScrollX = state.maxScroll;
      }
    };

    const syncEdges = () => {
      const state = stateRef.current;
      const scrollable = state.maxScroll > 4;
      const atStart = state.scrollX <= 2;
      const atEnd = state.scrollX >= state.maxScroll - 2;
      setEdgeState((prev) =>
        prev.scrollable === scrollable && prev.atStart === atStart && prev.atEnd === atEnd
          ? prev
          : { scrollable, atStart, atEnd },
      );
    };

    const positionCards = () => {
      const state = stateRef.current;
      const centerOffset = state.maxScroll === 0
        ? Math.max(0, (state.viewportWidth - state.totalWidth) / 2)
        : 0;

      for (let i = 0; i < items.length; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const base = state.offsets[i] || 0;
        const x = centerOffset + base - state.scrollX;
        el.style.transform = `translate3d(${x}px, -50%, 0)`;
      }
    };

    measure();
    positionCards();
    syncEdges();

    const resizeObserver = new ResizeObserver(() => {
      measure();
      positionCards();
      syncEdges();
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
      const maxS = state.maxScroll;
      const shouldAdvance =
        maxS > 4 &&
        visible &&
        !document.hidden &&
        !state.hovered &&
        !state.manualPaused &&
        !state.modalOpen &&
        !state.drag;

      if (dt > 0) {
        if (state.drag) {
          // Rubber-band resistance past start/end while dragging.
          let target = state.targetScrollX;
          if (target < 0) target *= 0.28;
          else if (target > maxS) target = maxS + (target - maxS) * 0.28;
          const follow = 1 - Math.exp(-dt * 26);
          state.scrollX += (target - state.scrollX) * follow;
        } else {
          if (state.holdDir !== 0 && !state.modalOpen) {
            state.scrollX = Math.max(0, Math.min(maxS, state.scrollX + state.holdDir * FAST_HOLD_SPEED_PX * dt));
            state.velocity = 0;
          } else if (Math.abs(state.velocity) > 6) {
            state.scrollX += state.velocity * dt;
            state.velocity *= Math.exp(-dt * 4.5);
            if (state.scrollX < 0) {
              state.scrollX = 0;
              state.velocity = 0;
              state.autoDir = 1;
            } else if (state.scrollX > maxS) {
              state.scrollX = maxS;
              state.velocity = 0;
              state.autoDir = -1;
            }
          } else {
            state.velocity = 0;
            // Elastic snap-back if released outside rubber-band bounds.
            if (state.scrollX < 0 || state.scrollX > maxS) {
              const clamped = Math.max(0, Math.min(maxS, state.scrollX));
              const snap = 1 - Math.exp(-dt * 16);
              state.scrollX += (clamped - state.scrollX) * snap;
              if (Math.abs(clamped - state.scrollX) < 0.3) state.scrollX = clamped;
            } else if (shouldAdvance) {
              state.scrollX += state.autoDir * AUTO_SPEED_PX * dt;
              if (state.scrollX >= maxS) {
                state.scrollX = maxS;
                state.autoDir = -1;
              } else if (state.scrollX <= 0) {
                state.scrollX = 0;
                state.autoDir = 1;
              }
            }
          }

          if (Math.abs(state.boost) > 0.25) {
            const step = state.boost * (1 - Math.exp(-dt * 10));
            const next = state.scrollX + step;
            state.scrollX = Math.max(0, Math.min(maxS, next));
            state.boost -= step;
            if (state.scrollX <= 0 || state.scrollX >= maxS) state.boost = 0;
          } else {
            state.boost = 0;
          }
          state.targetScrollX = state.scrollX;
        }
      }

      positionCards();
      syncEdges();
      raf = window.requestAnimationFrame(frame);
    };

    raf = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [signature, items.length]);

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
    if (drag.moved && Math.abs(drag.vel) > 20) {
      stateRef.current.autoDir = drag.vel >= 0 ? 1 : -1;
    }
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
        className={`work-marquee__viewport${edgeState.scrollable ? '' : ' is-static'}`}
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
          if (!edgeState.scrollable) return;
          const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : 0;
          if (!delta) return;
          event.preventDefault();
          const s = stateRef.current;
          s.scrollX = Math.max(0, Math.min(s.maxScroll, s.scrollX + delta));
          s.autoDir = delta >= 0 ? 1 : -1;
        }}
      >
        <div className="work-marquee__track">
          {items.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="work-marquee__slot"
              data-format={item.kind || 'portrait'}
            >
              {renderItem(item, index, consumeDragClick)}
            </div>
          ))}
        </div>
      </div>

      {edgeState.scrollable && (
        <>
          <button
            type="button"
            className="work-marquee__nav is-prev"
            aria-label="Scroll backward"
            disabled={edgeState.atStart}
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
              stateRef.current.autoDir = -1;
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
            disabled={edgeState.atEnd}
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
              stateRef.current.autoDir = 1;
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
        </>
      )}
    </div>
  );
}

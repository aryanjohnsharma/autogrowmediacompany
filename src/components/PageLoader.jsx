import { useEffect, useRef, useState } from 'react';
import { LiquidGlassLogo } from './liquid-glass-logo';
import './PageLoader.css';

const MIN_ANIMATION_MS = 2000;
const MAX_WAIT_MS = 5500;
const FADE_MS = 720;

/**
 * Full-screen preloader curtain backed by LiquidGlassLogo.
 * Waits for the logo sequence (~2s), initial document load, and initial hero
 * video playback before running a blurred fade-out synchronized with the site reveal.
 */
export function PageLoader({ contentReady = false, onRevealStart, onRevealComplete }) {
  const stageRef = useRef(null);
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);
  const stateRef = useRef({
    animDone: false,
    pageLoaded: typeof document !== 'undefined' && document.readyState === 'complete',
    contentReady,
    dismissed: false,
  });

  stateRef.current.contentReady = contentReady;

  const tryDismissRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let fadeTimer = 0;
    let animTimer = 0;

    const dismiss = () => {
      const s = stateRef.current;
      if (s.dismissed) return;
      s.dismissed = true;
      setFading(true);
      document.body.style.overflow = previousOverflow;
      onRevealStart?.();
      fadeTimer = window.setTimeout(() => {
        setMounted(false);
        onRevealComplete?.();
      }, FADE_MS);
    };

    const tryDismiss = () => {
      const s = stateRef.current;
      if (s.animDone && s.pageLoaded && s.contentReady) dismiss();
    };
    tryDismissRef.current = tryDismiss;

    const startAnimCountdown = () => {
      if (animTimer) return;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      animTimer = window.setTimeout(() => {
        stateRef.current.animDone = true;
        tryDismiss();
      }, reduced ? 400 : MIN_ANIMATION_MS);
    };

    const logoNode = stageRef.current?.querySelector('.liquid-glass-logo');
    let observer;
    if (logoNode?.hasAttribute('data-liquid-glass-ready')) {
      startAnimCountdown();
    } else if (logoNode) {
      observer = new MutationObserver(() => {
        if (logoNode.hasAttribute('data-liquid-glass-ready')) {
          observer.disconnect();
          startAnimCountdown();
        }
      });
      observer.observe(logoNode, { attributes: true, attributeFilter: ['data-liquid-glass-ready'] });
    }

    const fallbackAnimTimer = window.setTimeout(startAnimCountdown, 2200);

    const maxTimer = window.setTimeout(() => {
      stateRef.current.pageLoaded = true;
      stateRef.current.animDone = true;
      stateRef.current.contentReady = true;
      dismiss();
    }, MAX_WAIT_MS);

    const handleLoad = () => {
      stateRef.current.pageLoaded = true;
      tryDismiss();
    };

    if (!stateRef.current.pageLoaded) {
      window.addEventListener('load', handleLoad, { once: true });
    }

    return () => {
      observer?.disconnect();
      window.clearTimeout(animTimer);
      window.clearTimeout(fallbackAnimTimer);
      window.clearTimeout(maxTimer);
      window.clearTimeout(fadeTimer);
      window.removeEventListener('load', handleLoad);
      document.body.style.overflow = previousOverflow;
    };
  }, [onRevealStart, onRevealComplete]);

  useEffect(() => {
    if (contentReady) {
      tryDismissRef.current?.();
    }
  }, [contentReady]);

  if (!mounted) return null;

  return (
    <div
      className={fading ? 'page-loader is-fading' : 'page-loader'}
      role="status"
      aria-label="Loading Autogrow Media Company"
      aria-live="polite"
    >
      <div className="page-loader__stage" ref={stageRef}>
        <LiquidGlassLogo
          logo="/autogrow-main-logo.png"
          theme="light"
          background="#f5f8f2"
          tileColor="#eef2ea"
          logoColor="#11120f"
          logoSize={340}
          logoScale={0.68}
          tileHeightRatio={0.38}
          ending="logo"
          style={{ height: 480 }}
        />
      </div>
    </div>
  );
}

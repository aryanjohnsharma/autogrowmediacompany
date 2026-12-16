import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getCalApi } from '@calcom/embed-react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon, PlayIcon } from '@hugeicons/core-free-icons';
import { ClientShowcasePage } from './components/ClientShowcasePage';
import { FaqSection } from './components/FaqSection';
import { FooterGlow } from './components/FooterGlow';
import CardNav from './components/CardNav';
import { RimButton } from './components/rim-button';
import PixelCard from './components/PixelCard';
import { HeroVideoMarquee } from './components/HeroVideoMarquee';
import { PageLoader } from './components/PageLoader';
import './styles.css';

const makeIcon = icon => function SiteIcon({ size = 16, strokeWidth = 1.7, fill, ...props }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} {...props} />;
};
const ArrowUpRight = makeIcon(ArrowUpRight01Icon);
const Play = makeIcon(PlayIcon);
const CAL_BOOKING_LINK = 'autogrow-media-company-2qa4br/15min';
const CAL_NAMESPACE = '15min';
const CAL_CONFIG = '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}';
function CallCta({ label }) {
  return <RimButton withArrow aria-label={label} data-cal-namespace={CAL_NAMESPACE} data-cal-link={CAL_BOOKING_LINK} data-cal-config={CAL_CONFIG}>{label}</RimButton>;
}

const workCategories = [
  {
    id: 'Video',
    label: 'Video',
    priority: true,
    subsections: [
      {
        title: 'Talking Head',
        items: [
          { id: 'v-th-1', title: '[Project name]', kind: 'portrait', color: 'rose', note: 'Add video link' },
          { id: 'v-th-2', title: '[Project name]', kind: 'portrait', color: 'blue', note: 'Add video link' },
          { id: 'v-th-3', title: '[Project name]', kind: 'portrait', color: 'sand', note: 'Add video link' },
          { id: 'v-th-4', title: '[Project name]', kind: 'portrait', color: 'lime', note: 'Add video link' },
        ],
      },
      {
        title: 'Cinematic & Creative',
        items: [
          { id: 'v-cc-1', title: '[Project name]', kind: 'portrait', color: 'blue', note: 'Add video link' },
          { id: 'v-cc-2', title: '[Project name]', kind: 'portrait', color: 'lime', note: 'Add video link' },
          { id: 'v-cc-3', title: '[Project name]', kind: 'portrait', color: 'rose', note: 'Add video link' },
          { id: 'v-cc-4', title: '[Project name]', kind: 'portrait', color: 'sand', note: 'Add video link' },
        ],
      },
      {
        title: 'VSL & Commercial',
        items: [
          { id: 'v-vc-1', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add video link' },
          { id: 'v-vc-2', title: '[Project name]', kind: 'landscape', color: 'rose', note: 'Add video link' },
          { id: 'v-vc-3', title: '[Project name]', kind: 'landscape', color: 'blue', note: 'Add video link' },
          { id: 'v-vc-4', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add video link' },
        ],
      },
      {
        title: 'Story Based Edits',
        items: [
          { id: 'v-sb-1', title: '[Project name]', kind: 'landscape', color: 'blue', note: 'Add video link' },
          { id: 'v-sb-2', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add video link' },
          { id: 'v-sb-3', title: '[Project name]', kind: 'landscape', color: 'rose', note: 'Add video link' },
          { id: 'v-sb-4', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add video link' },
        ],
      },
    ],
  },
  {
    id: 'Graphics',
    label: 'Graphics',
    subsections: [
      {
        title: 'Commercial',
        items: [
          { id: 'g-cm-1', title: '[Project name]', kind: 'portrait', color: 'rose', note: 'Add graphic link' },
          { id: 'g-cm-2', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add graphic link' },
          { id: 'g-cm-3', title: '[Project name]', kind: 'portrait', color: 'blue', note: 'Add graphic link' },
          { id: 'g-cm-4', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add graphic link' },
        ],
      },
      {
        title: 'Creative',
        items: [
          { id: 'g-cr-1', title: '[Project name]', kind: 'portrait', color: 'blue', note: 'Add graphic link' },
          { id: 'g-cr-2', title: '[Project name]', kind: 'portrait', color: 'sand', note: 'Add graphic link' },
          { id: 'g-cr-3', title: '[Project name]', kind: 'landscape', color: 'rose', note: 'Add graphic link' },
          { id: 'g-cr-4', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add graphic link' },
        ],
      },
      {
        title: 'Thumbnails',
        items: [
          { id: 'g-tn-1', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add graphic link' },
          { id: 'g-tn-2', title: '[Project name]', kind: 'landscape', color: 'rose', note: 'Add graphic link' },
          { id: 'g-tn-3', title: '[Project name]', kind: 'landscape', color: 'blue', note: 'Add graphic link' },
          { id: 'g-tn-4', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add graphic link' },
        ],
      },
      {
        title: 'Reel Covers',
        items: [
          { id: 'g-rc-1', title: '[Project name]', kind: 'portrait', color: 'lime', note: 'Add graphic link' },
          { id: 'g-rc-2', title: '[Project name]', kind: 'portrait', color: 'rose', note: 'Add graphic link' },
          { id: 'g-rc-3', title: '[Project name]', kind: 'portrait', color: 'blue', note: 'Add graphic link' },
          { id: 'g-rc-4', title: '[Project name]', kind: 'portrait', color: 'sand', note: 'Add graphic link' },
        ],
      },
    ],
  },
  {
    id: 'Web Design',
    label: 'Web Design',
    items: [
      { id: 'w-fw-1', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add site link' },
      { id: 'w-fw-2', title: '[Project name]', kind: 'landscape', color: 'rose', note: 'Add site link' },
      { id: 'w-ds-1', title: '[Project name]', kind: 'landscape', color: 'blue', note: 'Add site link' },
      { id: 'w-ds-2', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add site link' },
    ],
  },
];

const clientele = [
  {
    id: 'xaviertainment',
    name: 'Xavier Smith',
    background: 'Relationship Coach & Creator',
    avatar: '/clientele/xaviertainment.jpg',
    url: 'https://www.instagram.com/xaviertainment?knvt=MXRxcm1pNXEya2ZyMA==',
  },
  {
    id: 'hardikbhattt',
    name: 'Harddik Hemansu Bhhatt',
    background: 'Pro Footballer, East Bengal FC',
    avatar: '/clientele/hardikbhattt.jpg',
    url: 'https://www.instagram.com/hardikbhattt?avpt=MWh3MWl2b3I4dmo4dA==',
    videos: [
      { id: 'UsSkVpGQU3Y', si: 'ilTJ1ee7syaFpv9d', title: 'Hardik Bhatt 1' },
      { id: 'uaKIp3Sjh1I', si: 'x3C5LQTjDD0NNnQA', title: 'Hardik Bhatt 2' },
      { id: 'nIgBR6ZmDZw', si: 'SU3w5Vr-jztIrUwz', title: 'Hardik Bhatt 3' },
      { id: '_c4ByjLoYe4', si: 'GsgsALaBM3XSFJcN', title: 'Hardik Bhatt 4' },
      { id: 'wZ80EzrSIhc', si: 'XKtmmC9OlFhQPpGW', title: 'Hardik Bhatt 5' },
      { id: 'HasfQzpSJ6A', si: 'pt5-jcSY5UCFa5C0', title: 'Hardik Bhatt 6' },
      { id: 'wqp71k6uRoc', si: 'bweyK1VflWmdDulo', title: 'Hardik Bhatt 7' },
      { id: 'o2eP2ZHzbgQ', si: 'Q3L9DzoFHjsEn69a', title: 'Hardik Bhatt 8' },
      { id: 'YK4c-rOpfZk', si: 'klpMZO36XVhrUKfo', title: 'Hardik Bhatt 9' },
      { id: '_4oHEBG9_9Q', si: 'lxBB_8SCbYAOjwmE', title: 'Hardik Bhatt 10' },
    ],
  },
  {
    id: 'thefutbolistfc',
    name: 'The Futbolist FC',
    background: 'Pro Football Team for Free Agents',
    avatar: '/clientele/thefutbolistfc.jpg',
    url: 'https://www.instagram.com/thefutbolistfc?dmpr=M3ppZGs5dzZucXVr',
    videos: [
      { id: 'zp7oC4YIsdA', si: '1EVFVo98Rh4EturB', title: 'TheFutbolist 1' },
      { id: 'Lf4V36j0Npc', si: 'esjSM7518RyFhFmr', title: 'TheFutbolist 2' },
      { id: '2XsObHTThZ8', si: 'BsurIqHbkq-ofcTn', title: 'TheFutbolist 3' },
      { id: 'P3w79cUpQP0', si: 'EiC9b6Ck3jc8Xtao', title: 'TheFutbolist 4' },
      { id: 'XCb9oAQ93xM', si: '2YUY7eLQ56dI-nGI', title: 'TheFutbolist 5' },
      { id: '6VPKRpX2LDc', si: 'cdPtbgZxnT8YqPZi', title: 'TheFutbolist 6' },
    ],
  },
  {
    id: 'extrashotnyc',
    name: 'EXTRASHOT NYC',
    background: 'NYC Founder Media Series',
    avatar: '/clientele/extrashotnyc.jpg',
    url: 'https://www.instagram.com/extrashotnyc?dmpr=MWxjcHo5Ym1zenZ1eQ==',
    videos: [
      { id: 'SS_YSWoF_Tk', si: '80qUSwMYzYgK76ou', title: 'ExtraShot 1' },
      { id: 'ALW8GWGObnY', si: 'dMK04jltkfFzBRif', title: 'ExtraShot 2' },
      { id: '12Ci9PLKNxI', si: 'xOV_eaTFD0aU_HA8', title: 'ExtraShot 3' },
      { id: 'o6KY1mqkZA8', si: 'Sfyz7MW2amEXTHHt', title: 'ExtraShot 4' },
      { id: 'LrDubSFcWcg', si: 'lrN3UF1A80B8hl5V', title: 'ExtraShot 5' },
      { id: 'HDo6fDshSUQ', si: 'FcNUdtLijGrdHw8i', title: 'ExtraShot 6' },
      { id: 'GPzjfi5jH04', si: '3H2Wbquzx6Dy3V4c', title: 'ExtraShot 7' },
      { id: 'd2RiHQzjVzQ', si: 'z1SLRBgxPkLIUb53', title: 'ExtraShot 8' },
    ],
  },
  {
    id: 'brownboycode',
    name: 'Kunal Dutt',
    background: 'Football & Lifestyle Creator',
    avatar: '/clientele/brownboycode.jpg',
    url: 'https://www.instagram.com/brownboycode?jplx=MWd4a2d1ZjNjOW05ZA==',
  },
  {
    id: 'qwskillzz',
    name: 'Quinton Wilson',
    background: 'D1 Footballer & Creator',
    avatar: '/clientele/qwskillzz.jpg',
    url: 'https://www.instagram.com/qwskillzz?dmpr=MTNnaHpnb2dsbG1oYg==',
  },
  {
    id: 'karanmakkar33',
    name: 'Karan Makkar',
    background: 'Pro Footballer, Indian NT & East Bengal',
    avatar: '/clientele/karanmakkar33.jpg',
    url: 'https://www.instagram.com/karanmakkar33?dmpr=MXYxN3Nid3RxMzh0Mg==',
  },
  {
    id: 'david_karunarathne',
    name: 'David Karunarathne',
    background: 'U23 Pro Footballer & Fitness Coach',
    avatar: '/clientele/david_karunarathne.jpg',
    url: 'https://www.instagram.com/david_karunarathne?fqnt=a3E1eHllNzBiODlj',
  },
];

const heroVideos = [
  { id: '1251955810', title: 'PODCAST CLIPPING 1', format: 'portrait' },
  { id: '1251955809', title: 'Fast Cut Teaser', format: 'landscape' },
  { id: '1251955808', title: 'VSL 2', format: 'landscape' },
  { id: '1251955176', title: 'TALKING HEAD 1', format: 'portrait' },
  { id: '1251955180', title: 'TALKING HEAD 5', format: 'portrait' },
  { id: '1251954984', hash: 'd521eefcbe', title: 'IMG_4706', format: 'portrait' },
  { id: '1251954903', hash: '10431ac07a', title: 'IMG_3873', format: 'portrait' },
  { id: '1251954882', hash: '57b61dd913', title: 'IMG_2368', format: 'portrait' },
  { id: '1251954741', hash: 'd15190001a', title: 'IMG_0080', format: 'portrait' },
  { id: '1251954898', hash: '32276964fc', title: 'IMG_3532', format: 'portrait' },
  { id: '1251954740', hash: 'b9482614f1', title: 'IMG_2281', format: 'portrait' },
  { id: '1251955001', hash: 'd43ce07783', title: 'IMG_9865', format: 'portrait' },
  { id: '1251954744', hash: 'a3e13f0846', title: 'IMG_1491', format: 'portrait' },
  { id: '1251954742', hash: '89aafe0cbc', title: 'IMG_0173', format: 'portrait' },
];

const heroSublines = [
  'We do everything you would ever need to grow your brand online.',
  'We help founders & growing brands plan, create, and manage content that moves their business forward.',
];

function App() {
  const [light, setLight] = useState(true);
  const [heroSubIdx, setHeroSubIdx] = useState(0);
  const [activeClientId, setActiveClientId] = useState(() => {
    const m = window.location.hash.match(/^#client\/([^/?#]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  });
  const [filter, setFilter] = useState('Video');
  const [subFilter, setSubFilter] = useState(0);
  const [videosReady, setVideosReady] = useState(false);
  const [revealPhase, setRevealPhase] = useState('loading');
  const audioContext = useRef(null);
  const handleInitialVideosReady = useCallback(() => setVideosReady(true), []);
  const handleRevealStart = useCallback(() => setRevealPhase('revealing'), []);
  const handleRevealComplete = useCallback(() => setRevealPhase('settled'), []);
  useEffect(() => {
    (async function initializeCalEmbed() {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal('ui', { hideEventTypeDetails: false, layout: 'month_view' });
    })();
  }, []);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => {
      setHeroSubIdx(prev => (prev + 1) % heroSublines.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    const syncHash = () => {
      const m = window.location.hash.match(/^#client\/([^/?#]+)/);
      setActiveClientId(m ? decodeURIComponent(m[1]) : null);
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);
  const activeClient = clientele.find(c => c.id === activeClientId && c.videos?.length) || null;
  const openClientPage = useCallback((clientId) => {
    window.location.hash = `#client/${clientId}`;
    setActiveClientId(clientId);
  }, []);
  const closeClientPage = useCallback(() => {
    window.location.hash = '#clientele';
    setActiveClientId(null);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => document.getElementById('clientele')?.scrollIntoView({ behavior: 'smooth' }), 40);
    });
  }, []);
  const activeCategory = workCategories.find(cat => cat.id === filter) || workCategories[0];
  const visibleItems = activeCategory.subsections?.length
    ? (activeCategory.subsections[subFilter] || activeCategory.subsections[0]).items
    : (activeCategory.items || []);
  const playButtonSound = event => {
    const button = event.target.closest('button');
    if (!button || button.disabled || button.getAttribute('aria-disabled') === 'true') return;

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const context = audioContext.current || (audioContext.current = new AudioContext());
    const play = () => {
      const now = context.currentTime;
      const primary = button.matches('.button-lime, .card-nav__cta, .dh-rim-button:not(.dh-rim-button--white)');
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(primary ? 620 : 780, now);
      oscillator.frequency.exponentialRampToValueAtTime(primary ? 390 : 510, now + 0.045);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(primary ? 0.022 : 0.016, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.06);
    };

    if (context.state === 'suspended') context.resume().then(play).catch(() => {});
    else play();
  };
  const navigationItems = [
    { label: 'How we can help', description: 'Answers to common questions.', links: [{ label: 'Questions & answers', href: '#contact' }, { label: 'Book a discovery call', href: '#contact' }] },
    { label: 'Our work', description: 'Video, graphics, and web design.', links: [{ label: 'Video & portfolio', href: '#work' }, { label: 'Our clientele', href: '#clientele' }] },
    { label: 'What we do', description: 'Strategy, editing, design, and management.', links: [{ label: 'Services', href: '#services' }] }
  ];

  const siteClass = [
    'site',
    light && 'light',
    revealPhase === 'loading' && 'is-preloading',
    revealPhase === 'revealing' && 'is-revealing',
  ].filter(Boolean).join(' ');

  return <>
    <PageLoader contentReady={videosReady || Boolean(activeClient)} onRevealStart={handleRevealStart} onRevealComplete={handleRevealComplete} />
    <div className={siteClass} onClickCapture={playButtonSound}>
    <header className="nav nav-shell">
      <CardNav className="site-card-nav" logo={<img className="brand-logo brand-logo-horizontal" src="/autogrow-main-logo.png" alt="Autogrow Media Company"/>} logoAlt="Autogrow Media Company home" logoHref="#top" items={navigationItems} menuLabel={false} theme={light ? 'light' : 'dark'} surface="solid" cardEffect="fade" openOn="click" bounce={0} accentColor={light ? '#73bd19' : '#b6f24a'} maxWidth={1000} style={{ '--cn-max': '1000px', '--cn-logo': '30px', '--cn-radius': '28px', '--cn-panel': light ? '#f0f0e9' : '#11120f', '--cn-solid': light ? '#f0f0e9' : '#11120f', '--cn-edge': light ? 'rgba(24,25,19,.12)' : 'rgba(255,255,255,.1)', '--cn-highlight': 'transparent', '--cn-tile': light ? '#e6e7de' : '#191a17', '--cn-tile-rim': 'none', '--cn-shadow': 'none', '--cn-cta': light ? '#73bd19' : '#b6f24a', '--cn-cta-ink': '#13150e', '--cn-cta-shadow': 'none' }} />
      <button className="theme-toggle nav-theme-toggle" onClick={() => setLight(!light)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>{light ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>
      ) : (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
      )}</button>
    </header>

    {activeClient ? (
      <ClientShowcasePage client={activeClient} allClients={clientele} onBack={closeClientPage} onSelectClient={openClientPage} />
    ) : (
    <main id="top">
      <section className="hero">
        <div className="hero-bg-video" aria-hidden="true">
          <iframe
            src="https://player.vimeo.com/video/1251955809?background=1&autoplay=1&loop=1&muted=1&controls=0&autopause=0&playsinline=1&title=0&byline=0&portrait=0&quality=540p&dnt=1&app_id=58479"
            title="Hero background showreel"
            tabIndex={-1}
            loading="eager"
            allow="autoplay; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
        <div className="hero-intro">
          <h1 className="reveal delay-1">Your Content Partner</h1>
          <div className="hero-rotating-sub reveal delay-2" aria-live="polite">
            {heroSublines.map((line, idx) => (
              <p
                key={line}
                className={idx === heroSubIdx ? 'hero-rotating-sub-line is-active' : 'hero-rotating-sub-line'}
                aria-hidden={idx !== heroSubIdx}
              >
                {line}
              </p>
            ))}
          </div>
          <div className="hero-actions reveal delay-2">
            <div className="hero-actions-primary">
              <CallCta label="Let’s Talk"/>
            </div>
            <div className="hero-actions-secondary">
              <RimButton white onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>How we can help</RimButton>
              <RimButton white onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>Our Work</RimButton>
            </div>
          </div>
        </div>
        <div className="hero-showcase reveal delay-2" aria-label="Selected video edits">
          <div className="hero-reel-stage">
            <HeroVideoMarquee videos={heroVideos} onInitialReady={handleInitialVideosReady} />
          </div>
        </div>
      </section>

      <FaqSection />

      <section className="work-section section-pad" id="work">
        <div className="section-head work-head-centered reveal"><div><h2>Our work</h2></div></div>
        <div className="work-toolbar work-toolbar-centered reveal">
          <div className="filters" role="group" aria-label="Filter our work">
            {workCategories.map(cat => (
              <button
                key={cat.id}
                type="button"
                className={filter === cat.id ? 'active' : ''}
                aria-pressed={filter === cat.id}
                onClick={() => { setFilter(cat.id); setSubFilter(0); }}
              >
                {cat.label}
              </button>
            ))}
          </div>
          {activeCategory.subsections?.length > 0 && (
            <div className="work-subfilters" role="group" aria-label={`${activeCategory.label} sub-sections`}>
              {activeCategory.subsections.map((sub, idx) => (
                <button
                  key={sub.title}
                  type="button"
                  className={subFilter === idx ? 'active' : ''}
                  aria-pressed={subFilter === idx}
                  onClick={() => setSubFilter(idx)}
                >
                  {sub.title}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="work-grid">
          {visibleItems.map((item, i) => (
            <article className={`work-card ${item.kind} reveal`} key={item.id} style={{ '--delay': `${i * 0.08}s` }}>
              <div className={`work-visual ${item.color}`}>
                <button className="work-play" aria-label={item.note} disabled><Play fill="currentColor" size={16}/></button>
              </div>
              <div className="work-info"><div><h5>{item.title}</h5></div><ArrowUpRight size={16}/></div>
            </article>
          ))}
        </div>

        <div className="work-clients" id="clientele">
          <div className="work-clients-head">
            <h3>Our Clientele</h3>
          </div>
          <div className="work-clientele-grid">
            {clientele.map(client => {
              const hasVideos = Array.isArray(client.videos) && client.videos.length > 0;
              return (
                <a
                  className="work-clientele-card"
                  key={client.id}
                  href={hasVideos ? `#client/${client.id}` : client.url}
                  target={hasVideos ? undefined : '_blank'}
                  rel={hasVideos ? undefined : 'noopener noreferrer'}
                  aria-label={hasVideos ? `View ${client.name} videos (${client.videos.length})` : `${client.name} — ${client.background} on Instagram`}
                  onClick={hasVideos ? (e) => { e.preventDefault(); openClientPage(client.id); } : undefined}
                >
                  <img
                    className="work-clientele-avatar"
                    src={client.avatar}
                    alt={client.name}
                    loading="lazy"
                  />
                  <div className="work-clientele-meta">
                    <h4>{client.name}</h4>
                    <p>{client.background}</p>
                    {hasVideos && (
                      <span className="work-clientele-count">
                        {client.videos.length} {client.videos.length === 1 ? 'video' : 'videos'}
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="work-clientele-arrow" size={16} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="vsl-heading reveal">
          <h2>What we do</h2>
        </div>
        <div className="service-list service-bento">
          {[
            {
              num: '01',
              title: 'Content Strategy & Creative Partnership',
              desc: 'We help you figure out what to say, how to say it, and where to take your content. From research and content planning to scripting, creative direction, and ongoing reviews, we work alongside you to build a content presence that moves your brand forward.',
              delay: 0,
            },
            {
              num: '02',
              title: 'Video Production & Editing',
              desc: 'We turn ideas and raw footage into compelling, high-quality video content. From short-form videos and long-form content to brand campaigns and advertisements, we handle the creative direction and execution that bring your vision to life.',
              delay: 90,
            },
            {
              num: '03',
              title: 'Branding & Graphic Design',
              desc: 'We help shape how your brand looks, feels, and communicates. From visual identities and brand assets to social media creatives and campaign designs, we create visuals that make your brand recognizable and consistent.',
              delay: 180,
            },
            {
              num: '04',
              title: 'Social Media Management',
              desc: 'We help you maintain a consistent and purposeful presence across your social platforms. From content planning and scheduling to publishing and performance tracking, we take care of the ongoing work that keeps your brand active and connected with its audience.',
              delay: 270,
            },
            {
              num: '05',
              title: 'Web Design & Digital Experiences',
              desc: 'We design websites and digital experiences that bring your brand to life online. From landing pages to complete websites, we focus on creating thoughtful, visually engaging experiences that communicate your value and turn visitors into potential customers.',
              delay: 360,
            },
          ].map(srv => (
            <article className="service-row reveal" key={srv.num}>
              <PixelCard
                className="service-pixel-card"
                colors={['#f8fafc', '#f1f5f9', '#38ff00']}
                glowColor="#cbd5e1"
                shape="square"
                origin="center"
                gap={5}
                pixelSize={2}
                speed={35}
                revealDuration={600}
                spotlight={0.5}
                glow={0.5}
                opacity={0.35}
                fade={0.7}
                trigger="hover"
                radius={24}
                clickPulse
                intro
                introDelay={srv.delay}
                theme={light ? 'light' : 'dark'}
              >
                <div className="service-card-content">
                  <div className="service-title">
                    <span className="service-num">{srv.num}</span>
                    <h3>{srv.title}</h3>
                  </div>
                  <div className="service-copy">
                    <p>{srv.desc}</p>
                  </div>
                </div>
              </PixelCard>
            </article>
          ))}
        </div>
        <aside className="service-note-bottom reveal">
          <span>Not sure where to start?</span>
          <p>You don’t have to choose every service. Tell us what’s getting in the way, and we’ll shape the right mix of support together.</p>
          <div className="service-note-cta">
            <CallCta label="Let’s Talk"/>
          </div>
        </aside>
      </section>

    </main>
    )}
    <FooterGlow cta={<CallCta label="Book a Discovery Call" />} />
  </div>
  </>
}

createRoot(document.getElementById('root')).render(<App/>);

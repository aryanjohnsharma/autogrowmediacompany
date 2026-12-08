import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getCalApi } from '@calcom/embed-react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon, InstagramIcon, LinkedinIcon, Moon01Icon, PlayIcon, Sun03Icon, YoutubeIcon } from '@hugeicons/core-free-icons';
import CardNav from './components/CardNav';
import { DitherButton } from './components/dither-button';
import PixelCard from './components/PixelCard';
import ProfileCard from './components/ProfileCard';
import { HeroVideoMarquee } from './components/HeroVideoMarquee';
import { PageLoader } from './components/PageLoader';
import './styles.css';

const makeIcon = icon => function SiteIcon({ size = 16, strokeWidth = 1.7, fill, ...props }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} {...props} />;
};
const ArrowUpRight = makeIcon(ArrowUpRight01Icon);
const Instagram = makeIcon(InstagramIcon);
const Linkedin = makeIcon(LinkedinIcon);
const Moon = makeIcon(Moon01Icon);
const Play = makeIcon(PlayIcon);
const Sun = makeIcon(Sun03Icon);
const Youtube = makeIcon(YoutubeIcon);
const CAL_BOOKING_LINK = 'autogrow-media-company-2qa4br/15min';
const CAL_NAMESPACE = '15min';
const CAL_CONFIG = '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}';
function CallCta({ label }) {
  return <DitherButton aria-label={label} data-cal-namespace={CAL_NAMESPACE} data-cal-link={CAL_BOOKING_LINK} data-cal-config={CAL_CONFIG}>{label}</DitherButton>;
}

const workCategories = [
  {
    id: 'Video',
    label: 'Video',
    priority: true,
    subsections: [
      {
        title: 'Short-form & talking head',
        items: [
          { id: 'v-sf-1', title: '[Project name]', kind: 'portrait', color: 'rose', note: 'Add video link' },
          { id: 'v-sf-2', title: '[Project name]', kind: 'portrait', color: 'blue', note: 'Add video link' },
          { id: 'v-sf-3', title: '[Project name]', kind: 'portrait', color: 'sand', note: 'Add video link' },
          { id: 'v-sf-4', title: '[Project name]', kind: 'portrait', color: 'lime', note: 'Add video link' },
        ],
      },
      {
        title: 'VSLs & campaign cuts',
        items: [
          { id: 'v-vsl-1', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add video link' },
          { id: 'v-vsl-2', title: '[Project name]', kind: 'landscape', color: 'rose', note: 'Add video link' },
        ],
      },
      {
        title: 'Podcast & YouTube edits',
        items: [
          { id: 'v-pod-1', title: '[Project name]', kind: 'landscape', color: 'blue', note: 'Add video link' },
          { id: 'v-pod-2', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add video link' },
        ],
      },
    ],
  },
  {
    id: 'Graphics',
    label: 'Graphics',
    subsections: [
      {
        title: 'Social carousels & thumbnails',
        items: [
          { id: 'g-sc-1', title: '[Project name]', kind: 'portrait', color: 'blue', note: 'Add graphic link' },
          { id: 'g-sc-2', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add graphic link' },
        ],
      },
      {
        title: 'Brand & campaign visuals',
        items: [
          { id: 'g-bc-1', title: '[Project name]', kind: 'portrait', color: 'rose', note: 'Add graphic link' },
          { id: 'g-bc-2', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add graphic link' },
        ],
      },
    ],
  },
  {
    id: 'Pages',
    label: 'Pages',
    subsections: [
      {
        title: 'Offer & launch pages',
        items: [
          { id: 'p-ol-1', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add page link' },
          { id: 'p-ol-2', title: '[Project name]', kind: 'landscape', color: 'blue', note: 'Add page link' },
        ],
      },
      {
        title: 'Lead & booking funnels',
        items: [
          { id: 'p-lb-1', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add page link' },
          { id: 'p-lb-2', title: '[Project name]', kind: 'landscape', color: 'rose', note: 'Add page link' },
        ],
      },
    ],
  },
  {
    id: 'Web Design',
    label: 'Web Design',
    subsections: [
      {
        title: 'Full websites',
        items: [
          { id: 'w-fw-1', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add site link' },
          { id: 'w-fw-2', title: '[Project name]', kind: 'landscape', color: 'rose', note: 'Add site link' },
        ],
      },
      {
        title: 'Design systems & UI',
        items: [
          { id: 'w-ds-1', title: '[Project name]', kind: 'landscape', color: 'blue', note: 'Add design link' },
          { id: 'w-ds-2', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add design link' },
        ],
      },
    ],
  },
];

const clientPages = [
  {
    id: 'client-1',
    name: '[Client / Brand name]',
    pageNote: 'Add client page link',
    videos: [
      { label: '[Video 01]', note: 'Link pending' },
      { label: '[Video 02]', note: 'Link pending' },
    ],
  },
  {
    id: 'client-2',
    name: '[Client / Brand name]',
    pageNote: 'Add client page link',
    videos: [
      { label: '[Video 01]', note: 'Link pending' },
      { label: '[Video 02]', note: 'Link pending' },
    ],
  },
  {
    id: 'client-3',
    name: '[Client / Brand name]',
    pageNote: 'Add client page link',
    videos: [
      { label: '[Video 01]', note: 'Link pending' },
      { label: '[Video 02]', note: 'Link pending' },
    ],
  },
  {
    id: 'client-4',
    name: '[Client / Brand name]',
    pageNote: 'Add client page link',
    videos: [
      { label: '[Video 01]', note: 'Link pending' },
      { label: '[Video 02]', note: 'Link pending' },
    ],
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

const vslQuestions = [
  {
    label: '[Question 01 — placeholder]',
    answer: '[Dummy answer 01: Replace with your real answer explaining how Autogrow handles this question and what clients can expect.]',
  },
  {
    label: '[Question 02 — placeholder]',
    answer: '[Dummy answer 02: Replace with your real answer covering timelines, process, or deliverables for this question.]',
  },
  {
    label: '[Question 03 — placeholder]',
    answer: '[Dummy answer 03: Replace with your real answer detailing strategy, editing, or landing page support.]',
  },
  {
    label: '[Question 04 — placeholder]',
    answer: '[Dummy answer 04: Replace with your real answer explaining how results, feedback, and ongoing iteration work.]',
  },
];

function App() {
  const [light, setLight] = useState(true);
  const [filter, setFilter] = useState('All');
  const [vslSelection, setVslSelection] = useState(0);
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
  const visibleCategories = filter === 'All' ? workCategories : workCategories.filter(cat => cat.id === filter);
  const playButtonSound = event => {
    const button = event.target.closest('button');
    if (!button || button.disabled || button.getAttribute('aria-disabled') === 'true') return;

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const context = audioContext.current || (audioContext.current = new AudioContext());
    const play = () => {
      const now = context.currentTime;
      const primary = button.matches('.button-lime, .card-nav__cta');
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
    { label: 'Our work', description: 'Video, graphics, pages, and web design.', links: [{ label: 'Video', href: '#work' }, { label: 'Pages & web design', href: '#work' }] },
    { label: 'How we can help', description: 'Find the right mix of support.', links: [{ label: 'Start with the question', href: '#contact' }, { label: 'Services', href: '#services' }] },
    { label: 'Studio', description: 'The people behind Autogrow Media.', links: [{ label: 'The team', href: '#team' }] }
  ];

  const siteClass = [
    'site',
    light && 'light',
    revealPhase === 'loading' && 'is-preloading',
    revealPhase === 'revealing' && 'is-revealing',
  ].filter(Boolean).join(' ');

  return <>
    <PageLoader contentReady={videosReady} onRevealStart={handleRevealStart} onRevealComplete={handleRevealComplete} />
    <div className={siteClass} onClickCapture={playButtonSound}>
    <header className="nav nav-shell">
      <CardNav className="site-card-nav" logo={<img className="brand-logo brand-logo-horizontal" src="/autogrow-main-logo.png" alt="Autogrow Media Company"/>} logoAlt="Autogrow Media Company home" logoHref="#top" items={navigationItems} cta={{ label: 'Let’s talk', href: '#contact' }} theme={light ? 'light' : 'dark'} surface="solid" cardEffect="fade" openOn="click" bounce={0} accentColor={light ? '#73bd19' : '#b6f24a'} maxWidth={1000} style={{ '--cn-max': '1000px', '--cn-logo': '30px', '--cn-radius': '28px', '--cn-panel': light ? '#f0f0e9' : '#11120f', '--cn-solid': light ? '#f0f0e9' : '#11120f', '--cn-edge': light ? 'rgba(24,25,19,.12)' : 'rgba(255,255,255,.1)', '--cn-highlight': 'transparent', '--cn-tile': light ? '#e6e7de' : '#191a17', '--cn-tile-rim': 'none', '--cn-shadow': 'none', '--cn-cta': light ? '#73bd19' : '#b6f24a', '--cn-cta-ink': '#13150e', '--cn-cta-shadow': 'none' }} />
      <button className="theme-toggle nav-theme-toggle" onClick={() => setLight(!light)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>{light ? <Moon size={17}/> : <Sun size={17}/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-intro">
          <h1 className="reveal delay-1">Your Content Partner<em>We do everything you would ever need to grow your brand online.</em></h1>
          <p className="hero-description reveal delay-2">We help founders &amp; growing brands plan, create, and manage content that moves their business forward</p>
          <div className="hero-actions reveal delay-2">
            <div className="hero-actions-primary">
              <CallCta label="Let’s Talk"/>
            </div>
            <div className="hero-actions-secondary">
              <DitherButton quiet arrow={false} onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>How we can help</DitherButton>
              <DitherButton quiet arrow={false} onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>Our Work</DitherButton>
            </div>
          </div>
        </div>
        <div className="hero-showcase reveal delay-2" aria-label="Selected video edits">
          <div className="hero-reel-stage">
            <HeroVideoMarquee videos={heroVideos} onInitialReady={handleInitialVideosReady} />
          </div>
          <div className="hero-showcase-foot"><span>Selected client work</span><a href="#work">Browse work slots</a></div>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-head work-head-centered reveal"><div><h2>Our work</h2></div></div>
        <div className="work-toolbar work-toolbar-centered reveal">
          <div className="filters" role="group" aria-label="Filter our work">
            {['All', 'Video', 'Graphics', 'Pages', 'Web Design'].map(cat => (
              <button key={cat} type="button" className={filter === cat ? 'active' : ''} aria-pressed={filter === cat} onClick={() => setFilter(cat)}>{cat}</button>
            ))}
          </div>
        </div>
        <div className="work-categories">
          {visibleCategories.map(category => (
            <div key={category.id} className={category.priority ? 'work-category is-priority' : 'work-category'}>
              <div className="work-category-head">
                <h3>{category.label}</h3>
              </div>
              {category.subsections.map(sub => (
                <div key={sub.title} className="work-subsection">
                  <h4 className="work-subsection-title">{sub.title}</h4>
                  <div className="work-grid">
                    {sub.items.map((item, i) => (
                      <article className={`work-card ${item.kind} reveal`} key={item.id} style={{ '--delay': `${i * 0.08}s` }}>
                        <div className={`work-visual ${item.color}`}>
                          <button className="work-play" aria-label={item.note} disabled><Play fill="currentColor" size={16}/></button>
                          <span className="work-placeholder">{item.note}<br/><b>Link pending</b></span>
                        </div>
                        <div className="work-info"><div><h5>{item.title}</h5></div><ArrowUpRight size={16}/></div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="work-clients">
          <div className="work-clients-head">
            <h3>Client pages &amp; linked videos</h3>
            <p>Each client page paired with the videos produced for them.</p>
          </div>
          <div className="work-clients-grid">
            {clientPages.map(client => (
              <article className="work-client-card" key={client.id}>
                <div className="work-client-top">
                  <h4>{client.name}</h4>
                  <span className="work-client-link">{client.pageNote}</span>
                </div>
                <ul className="work-client-videos">
                  {client.videos.map((vid, idx) => (
                    <li key={idx}>
                      <span>{vid.label}</span>
                      <small>{vid.note}</small>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="vsl section-pad" id="contact">
        <div className="vsl-heading reveal">
          <h2>How we can help</h2>
          <p>Select a question on the left to read the response on the right.</p>
        </div>
        <div className="vsl-grid help-qa-grid">
          <div className="vsl-chooser reveal">
            <div className="vsl-question-list" role="group" aria-label="Questions about how we can help">
              {vslQuestions.map((question, index) => (
                <button
                  type="button"
                  key={question.label}
                  className={vslSelection === index ? 'vsl-question is-selected' : 'vsl-question'}
                  aria-pressed={vslSelection === index}
                  onClick={() => setVslSelection(index)}
                >
                  {question.label}
                </button>
              ))}
            </div>
            <div className="vsl-booking">
              <span>Have a specific project in mind?</span>
              <CallCta label="Let’s Talk"/>
            </div>
          </div>
          <div className="help-answer-column reveal">
            <div className="vsl-response help-answer-box" aria-live="polite">
              <span>Response</span>
              <h3>{vslQuestions[vslSelection].label}</h3>
              <p>{vslQuestions[vslSelection].answer}</p>
            </div>
            <div className="vsl-video" aria-label="Introduction video placeholder">
              <div className="vsl-video-screen">
                <div>
                  <span className="vsl-play-mark"><Play fill="currentColor" size={18}/></span>
                  <p>Your introduction video<br/><small>Unlisted video link to come</small></p>
                </div>
                <span className="vsl-video-caption">A short note from the people doing the work</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="proof section-pad"><div className="proof-head reveal"><p className="proof-note">Add approved quotes and results</p></div><div className="proof-grid"><div className="proof-quote reveal"><span className="quote-mark">“</span><blockquote>[Approved client quote]</blockquote><div className="quote-by"><span className="avatar-placeholder">Photo</span><span><b>[Client name]</b><small>[Role], [Company]</small></span></div><span className="proof-placeholder">Client approval pending</span></div><div className="proof-numbers reveal"><div className="proof-data"><span className="data-value">—</span><span className="data-label">Result and period pending</span></div><div className="proof-data"><span className="data-value">—</span><span className="data-label">Result and period pending</span></div><p>Include the source and context with each result.</p></div></div><div className="client-strip reveal"><span>Client marks</span><div>{['Logo slot 01','Logo slot 02','Logo slot 03','Logo slot 04'].map((x,i)=><b key={i}>{x}</b>)}</div><span>Permission pending</span></div></section>

      <section className="services section-pad" id="services"><div className="section-head reveal"><div><h2>Three ways<br/><em>to work together</em></h2></div></div><div className="service-list service-bento">
        <article className="service-row service-card-video reveal"><PixelCard className="service-pixel-card" colors={["#f8fafc", "#f1f5f9", "#38ff00"]} glowColor="#cbd5e1" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={24} clickPulse intro introDelay={0} theme={light ? 'light' : 'dark'}><div className="service-card-content"><div className="service-title"><h3>Video editing</h3><p>Short-form, long-form, and campaigns</p></div><div className="service-copy"><p>We edit short and long videos for social channels and campaigns. Share the footage, the audience, and what you want the video to do.</p></div></div></PixelCard></article>
        <article className="service-row service-card-partner reveal"><PixelCard className="service-pixel-card" colors={["#f8fafc", "#f1f5f9", "#38ff00"]} glowColor="#cbd5e1" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={24} clickPulse intro introDelay={140} theme={light ? 'light' : 'dark'}><div className="service-card-content"><div className="service-title"><h3>Content partner</h3><p>Planning, creative guidance, and review</p></div><div className="service-copy"><p>We help choose topics, shape the videos, then review views, watch time, and clicks with you. Use what you learn to choose the next topic.</p></div></div></PixelCard></article>
        <article className="service-row service-card-pages reveal"><PixelCard className="service-pixel-card" colors={["#f8fafc", "#f1f5f9", "#38ff00"]} glowColor="#cbd5e1" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={24} clickPulse intro introDelay={280} theme={light ? 'light' : 'dark'}><div className="service-card-content"><div className="service-title"><h3>Landing pages</h3><p>Launches, offers, and campaigns</p></div><div className="service-copy"><p>We build a landing page around one offer and one action. Tell us what the visitor needs to know and where the page should take them.</p></div></div></PixelCard></article>
      </div><aside className="service-note-bottom reveal"><span>Not sure where to start?</span><p>You don’t have to choose every service. Tell us what’s getting in the way, and we’ll shape the right mix of support together.</p></aside></section>



      <section className="team section-pad" id="team">
        <div className="team-intro reveal">
          <h2>People you’ll<br/><em>work with</em></h2>
          <p>The people behind the edits, pages, and content plans. Names, roles, and portraits will be added here.</p>
        </div>
        <div className="team-grid">
          {['Person 1', 'Person 2', 'Person 3', 'Person 4'].map((name, i) => (
            <article className={`team-card reveal team-card-${i}`} key={name}>
              <ProfileCard name={name} title="Role to come" theme={light ? 'light' : 'dark'} showUserInfo={false} avatarUrl="" holo={0} glare={0} enableTilt={false} tiltStrength={0} parallax={0} radius={2} intro={false} className="team-profile"/>
            </article>
          ))}
        </div>
      </section>

    </main>
    <footer className="footer">
      <div className="footer-directory">
        <div className="footer-directory-inner">
          <div className="footer-about">
            <a className="brand footer-brand-logo" href="#top" aria-label="Autogrow Media Company home"><img className="brand-logo brand-logo-horizontal" src="/autogrow-main-logo.png" alt="Autogrow Media Company"/></a>
            <p>Video editing, landing pages, and a content partner for the work ahead.</p>
            <div className="footer-socials" aria-label="Social links">
              <a href="https://www.instagram.com/autogrowmediacompany?avpt=MTdtbWxoc3Y2NHB2cQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Autogrow Media Company on Instagram" title="Instagram"><Instagram size={16}/></a>
              <button type="button" disabled aria-label="LinkedIn link pending" title="LinkedIn link pending"><Linkedin size={16}/></button>
              <button type="button" disabled aria-label="YouTube link pending" title="YouTube link pending"><Youtube size={16}/></button>
            </div>
          </div>
          <nav className="footer-link-groups" aria-label="Footer">
            <section><h2>Services</h2><a href="#services">Video editing</a><a href="#services">Landing pages</a><a href="#services">Content partner</a></section>
            <section><h2>Studio</h2><a href="#team">The team</a></section>
            <section><h2>Work</h2><a href="#work">Selected work</a><a href="#work">Video samples</a><a href="#work">Landing pages</a></section>
            <section><h2>Contact</h2><a href="#contact">Tell us what you’re making</a><a href="mailto:autogrowmediacompany@gmail.com">autogrowmediacompany@gmail.com</a><a href="https://www.instagram.com/autogrowmediacompany?avpt=MTdtbWxoc3Y2NHB2cQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">Instagram</a><a href="#top">Back to top</a></section>
          </nav>
        </div>
      </div>
      <div className="footer-mountain">
        <img className="footer-mountain-image" src="/northeast-mountain.jpg" alt="Mountain landscape at sunset in Northeast India" loading="lazy" />
        <div className="footer-mountain-shade" aria-hidden="true" />
        <a className="footer-mountain-wordmark" href="#top" aria-label="Autogrow Media Company, back to top"><img className="footer-mountain-logo" src="/autogrow-main-logo.png" alt="Autogrow Media Company" /></a>
        <img className="footer-mountain-foreground" src="/northeast-mountain-foreground.png" alt="" aria-hidden="true" loading="lazy" />
        <div className="footer-copyright footer-mountain-copyright">© {new Date().getFullYear()} Autogrow Media Company</div>
      </div>
    </footer>
  </div>
  </>
}

createRoot(document.getElementById('root')).render(<App/>);

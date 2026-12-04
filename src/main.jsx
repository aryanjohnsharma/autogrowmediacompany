import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getCalApi } from '@calcom/embed-react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowDownRight01Icon, ArrowDown01Icon, ArrowRight01Icon, ArrowUp01Icon, ArrowUpRight01Icon, Calendar03Icon, InstagramIcon, LinkedinIcon, Moon01Icon, PlayIcon, Sun03Icon, YoutubeIcon } from '@hugeicons/core-free-icons';
import CardNav from './components/CardNav';
import { DitherButton } from './components/dither-button';
import PixelCard from './components/PixelCard';
import ProfileCard from './components/ProfileCard';
import CircularGallery from './components/CircularGallery/CircularGallery';
import './styles.css';

const makeIcon = icon => function SiteIcon({ size = 16, strokeWidth = 1.7, fill, ...props }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} {...props} />;
};
const ArrowDownRight = makeIcon(ArrowDownRight01Icon);
const ArrowRight = makeIcon(ArrowRight01Icon);
const ArrowUp = makeIcon(ArrowUp01Icon);
const ArrowUpRight = makeIcon(ArrowUpRight01Icon);
const ChevronDown = makeIcon(ArrowDown01Icon);
const Instagram = makeIcon(InstagramIcon);
const Linkedin = makeIcon(LinkedinIcon);
const Moon = makeIcon(Moon01Icon);
const Play = makeIcon(PlayIcon);
const Sun = makeIcon(Sun03Icon);
const Youtube = makeIcon(YoutubeIcon);
const Calendar = makeIcon(Calendar03Icon);
const CAL_BOOKING_LINK = 'autogrow-media-company-2qa4br/15min';
const CAL_NAMESPACE = '15min';
const CAL_CONFIG = '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}';
function CallCta({ label }) {
  return <DitherButton aria-label={label} data-cal-namespace={CAL_NAMESPACE} data-cal-link={CAL_BOOKING_LINK} data-cal-config={CAL_CONFIG}>{label}</DitherButton>;
}

const work = [
  { n: '01', type: 'Short-form video', title: '[Project name]', kind: 'portrait', color: 'rose', note: 'Add video link' },
  { n: '02', type: 'Campaign video', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add video link' },
  { n: '03', type: 'Video / content series', title: '[Project name]', kind: 'portrait', color: 'blue', note: 'Add video link' },
  { n: '04', type: 'Landing page', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add page link' },
];

const galleryItems = [
  { image: '/northeast-mountain.jpg', text: 'Short-form video', alt: 'Placeholder frame for a short-form video edit' },
  { image: '/preview-campaign.png', text: 'Campaign cut', alt: 'Illustrated placeholder frame for a campaign edit' },
  { image: '/preview-series.png', text: 'Content series', alt: 'Illustrated placeholder frame for a content series' },
  { image: '/preview-landing.png', text: 'Landing page', alt: 'Illustrated placeholder for a landing page project' },
];

const vslQuestions = [
  { label: 'We need more people to watch.', answer: 'We’ll look at the audience, the opening, and the pacing, then shape edits that earn attention and give it somewhere to go.' },
  { label: 'Our videos lose people early.', answer: 'We’ll find where the story slows down and rebuild the first seconds, structure, and cut around the point that matters.' },
  { label: 'We need a page for our offer.', answer: 'We’ll turn the offer into one clear page with the context, proof, and next step a visitor needs.' },
  { label: 'We’re unsure what to make next.', answer: 'We’ll plan the next batch with you, review views, watch time, and clicks, then use what happened to choose the next move.' }
];

function App() {
  const [light, setLight] = useState(true);
  const [filter, setFilter] = useState('ALL WORK');
  const [vslSelection, setVslSelection] = useState(0);
  const audioContext = useRef(null);
  useEffect(() => {
    (async function initializeCalEmbed() {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal('ui', { hideEventTypeDetails: false, layout: 'month_view' });
    })();
  }, []);
  const shown = filter === 'ALL WORK' ? work : work.filter(item => filter === 'PAGES' ? item.type === 'Landing page' : item.type !== 'Landing page');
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
    { label: 'Work', description: 'Video and landing page samples.', links: [{ label: 'Selected work', href: '#work' }, { label: 'Video samples', href: '#work' }] },
    { label: 'Services', description: 'Editing, landing pages, and content guidance.', links: [{ label: 'Video editing', href: '#services' }, { label: 'Landing pages', href: '#services' }, { label: 'Content partnership', href: '#services' }] },
    { label: 'Studio', description: 'The people behind Autogrow Media.', links: [{ label: 'The team', href: '#team' }] }
  ];

  return <div className={light ? 'site light' : 'site'} onClickCapture={playButtonSound}>
    <header className="nav nav-shell">
      <CardNav className="site-card-nav" logo={<img className="brand-logo brand-logo-horizontal" src="/autogrow-main-logo.png" alt="Autogrow Media Company"/>} logoAlt="Autogrow Media Company home" logoHref="#top" items={navigationItems} cta={{ label: 'Let’s talk', href: '#contact' }} theme={light ? 'light' : 'dark'} surface="solid" cardEffect="fade" openOn="click" bounce={0} accentColor={light ? '#73bd19' : '#b6f24a'} maxWidth={1000} style={{ '--cn-max': '1000px', '--cn-logo': '30px', '--cn-radius': '28px', '--cn-panel': light ? '#f0f0e9' : '#11120f', '--cn-solid': light ? '#f0f0e9' : '#11120f', '--cn-edge': light ? 'rgba(24,25,19,.12)' : 'rgba(255,255,255,.1)', '--cn-highlight': 'transparent', '--cn-tile': light ? '#e6e7de' : '#191a17', '--cn-tile-rim': 'none', '--cn-shadow': 'none', '--cn-cta': light ? '#73bd19' : '#b6f24a', '--cn-cta-ink': '#13150e', '--cn-cta-shadow': 'none' }} />
      <button className="theme-toggle nav-theme-toggle" onClick={() => setLight(!light)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>{light ? <Moon size={17}/> : <Sun size={17}/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-intro">
          <h1 className="reveal delay-1">Edit the video.<br/><em>Build the page.</em></h1>
          <p className="hero-description reveal delay-2">We edit short- and long-form video, build landing pages, and help plan what to make next. Together, we review views, watch time, and clicks to guide the next round.</p>
          <div className="hero-actions reveal delay-2">
            <CallCta label="Book a Google Meet"/>
            <DitherButton quiet onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>Portfolio</DitherButton>
            <DitherButton quiet onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>How it works</DitherButton>
          </div>
        </div>
        <div className="hero-showcase reveal delay-2" aria-label="Preview of upcoming video and landing page work">
          <div className="hero-reel-stage">
            <CircularGallery
              className="hero-circular-gallery"
              items={galleryItems}
              bend={0.5}
              textColor="#ffffff"
              font="700 22px Geist"
              borderRadius={0.05}
              scrollEase={0.05}
              gap={0.16}
              wave={0}
              fadeEdges={0.2}
              itemSize={1.2}
              itemAspect={9 / 16}
              autoScroll={2.25}
              openOnClick={false}
              intro
              aria-label="Autogrow video and landing page previews"
            />
          </div>
          <div className="hero-showcase-foot"><span>Plan · Make · Review</span><a href="#work">Browse work slots <ArrowRight size={15}/></a></div>
        </div>
        <div className="hero-foot"><span className="scroll-note">Scroll to see selected work <ChevronDown size={16}/></span></div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-head reveal"><div><p className="eyebrow"><span className="section-no">01</span> / Portfolio</p><h2>Video and<br/><em>web work</em></h2></div></div>
        <div className="work-toolbar reveal"><span>Project slots <span className="muted">(01—04)</span></span><div className="filters" role="group" aria-label="Filter portfolio">{['All work','Video','Pages'].map(f=><button key={f} className={filter===f.toUpperCase()?'active':''} onClick={()=>setFilter(f.toUpperCase())}>{f}</button>)}</div></div>
        <div className="work-grid">{shown.map((item,i)=><article className={`work-card ${item.kind} reveal`} key={item.n} style={{'--delay':`${i*.1}s`}}><div className={`work-visual ${item.color}`}><span className="work-num">{item.n} / 04</span><span className="work-format">{item.kind==='portrait'?'9:16':'16:9'}</span><button className="work-play" aria-label={`${item.note}`} disabled><Play fill="currentColor" size={16}/></button><span className="work-placeholder">{item.note}<br/><b>Link pending</b></span></div><div className="work-info"><div><p className="eyebrow">{item.type}</p><h3>{item.title}</h3></div><ArrowUpRight size={16}/></div></article>)}</div>
      </section>

      <section className="vsl section-pad" id="contact">
        <div className="vsl-heading reveal">
          <p className="eyebrow"><span className="section-no">02</span> / Start with the real question</p>
          <h2>What are you<br/><em>trying to change?</em></h2>
          <p>Pick the closest fit. We’ll start with the problem, then work out the right mix of support together.</p>
        </div>
        <div className="vsl-grid">
          <div className="vsl-video reveal" aria-label="Introduction video placeholder">
            <div className="vsl-video-screen"><span className="vsl-video-index">AUTOGROW / INTRODUCTION</span><div><span className="vsl-play-mark"><Play fill="currentColor" size={18}/></span><p>Your introduction video<br/><small>Unlisted video link to come</small></p></div><span className="vsl-video-caption">A short note from the people doing the work</span></div>
          </div>
          <div className="vsl-chooser reveal">
            <p className="eyebrow">What feels closest?</p>
            <div className="vsl-question-list" role="group" aria-label="Choose the challenge you want help with">
              {vslQuestions.map((question, index) => <button type="button" key={question.label} className={vslSelection === index ? "vsl-question is-selected" : "vsl-question"} aria-pressed={vslSelection === index} onClick={() => setVslSelection(index)}><span>0{index + 1}</span>{question.label}<ArrowUpRight size={15}/></button>)}
            </div>
            <div className="vsl-response" aria-live="polite"><span>How we can help</span><p>{vslQuestions[vslSelection].answer}</p></div>
            <div className="vsl-booking"><span>Have a specific project in mind?</span><CallCta label="Book a Google Meet"/></div>
          </div>
        </div>
      </section>

      <section className="proof section-pad"><div className="proof-head reveal"><p className="eyebrow"><span className="section-no">03</span> / Client feedback</p><p className="proof-note">Add approved quotes and results</p></div><div className="proof-grid"><div className="proof-quote reveal"><span className="quote-mark">“</span><blockquote>[Approved client quote]</blockquote><div className="quote-by"><span className="avatar-placeholder">Photo</span><span><b>[Client name]</b><small>[Role] · [Company]</small></span></div><span className="proof-placeholder">Client approval pending</span></div><div className="proof-numbers reveal"><div className="proof-data"><span className="data-value">—</span><span className="data-label">Result and period pending</span></div><div className="proof-data"><span className="data-value">—</span><span className="data-label">Result and period pending</span></div><p>Include the source and context with each result.</p></div></div><div className="client-strip reveal"><span>Client marks</span><div>{['Logo slot 01','Logo slot 02','Logo slot 03','Logo slot 04'].map((x,i)=><b key={i}>{x}</b>)}</div><span>Permission pending</span></div></section>

      <section className="services section-pad" id="services"><div className="section-head reveal"><div><p className="eyebrow"><span className="section-no">04</span> / Services</p><h2>Three ways<br/><em>to work together</em></h2></div></div><div className="service-list service-bento">
        <article className="service-row service-card-video reveal"><PixelCard className="service-pixel-card" colors={["#f8fafc", "#f1f5f9", "#38ff00"]} glowColor="#cbd5e1" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={24} clickPulse intro introDelay={0} theme={light ? 'light' : 'dark'}><div className="service-card-content"><span className="service-index">01</span><div className="service-title"><h3>Video editing</h3><p>Short-form · Long-form · Campaigns</p></div><div className="service-copy"><p>We edit short and long videos for social channels and campaigns. Share the footage, the audience, and what you want the video to do.</p><span className="service-note">Send footage · Set the goal · Plan the cut</span></div><span className="service-arrow" aria-hidden="true"><ArrowUpRight size={16}/></span></div></PixelCard></article>
        <article className="service-row service-card-partner reveal"><PixelCard className="service-pixel-card" colors={["#f8fafc", "#f1f5f9", "#38ff00"]} glowColor="#cbd5e1" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={24} clickPulse intro introDelay={140} theme={light ? 'light' : 'dark'}><div className="service-card-content"><span className="service-index">02</span><div className="service-title"><h3>Content partner</h3><p>Planning · Creative guidance · Review</p></div><div className="service-copy"><p>We help choose topics, shape the videos, then review views, watch time, and clicks with you. Use what you learn to choose the next topic.</p><span className="service-note">Plan · Make · Review · Repeat</span></div><span className="service-arrow" aria-hidden="true"><ArrowUpRight size={16}/></span></div></PixelCard></article>
        <article className="service-row service-card-pages reveal"><PixelCard className="service-pixel-card" colors={["#f8fafc", "#f1f5f9", "#38ff00"]} glowColor="#cbd5e1" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={24} clickPulse intro introDelay={280} theme={light ? 'light' : 'dark'}><div className="service-card-content"><span className="service-index">03</span><div className="service-title"><h3>Landing pages</h3><p>Launches · Offers · Campaigns</p></div><div className="service-copy"><p>We build a landing page around one offer and one action. Tell us what the visitor needs to know and where the page should take them.</p><span className="service-note">One page · One offer · One action</span></div><span className="service-arrow" aria-hidden="true"><ArrowUpRight size={16}/></span></div></PixelCard></article>
      </div><aside className="service-note-bottom reveal"><span>Not sure where to start?</span><p>You don’t have to choose every service. Tell us what’s getting in the way, and we’ll shape the right mix of support together.</p></aside></section>



      <section className="team section-pad" id="team">
        <div className="team-intro reveal">
          <p className="eyebrow"><span className="section-no">05</span> / The team</p>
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
              <button type="button" disabled aria-label="Instagram link pending" title="Instagram link pending"><Instagram size={16}/></button>
              <button type="button" disabled aria-label="LinkedIn link pending" title="LinkedIn link pending"><Linkedin size={16}/></button>
              <button type="button" disabled aria-label="YouTube link pending" title="YouTube link pending"><Youtube size={16}/></button>
            </div>
          </div>
          <nav className="footer-link-groups" aria-label="Footer">
            <section><h2>Services</h2><a href="#services">Video editing</a><a href="#services">Landing pages</a><a href="#services">Content partner</a></section>
            <section><h2>Studio</h2><a href="#team">The team</a></section>
            <section><h2>Work</h2><a href="#work">Selected work</a><a href="#work">Video samples</a><a href="#work">Landing pages</a></section>
            <section><h2>Contact</h2><a href="#contact">Tell us what you’re making</a><span>Email and social links to come</span><a href="#top">Back to top <ArrowUp size={14}/></a></section>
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
}

createRoot(document.getElementById('root')).render(<App/>);

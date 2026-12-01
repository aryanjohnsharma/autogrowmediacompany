import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getCalApi } from '@calcom/embed-react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowDownRight01Icon, ArrowDown01Icon, ArrowRight01Icon, ArrowUp01Icon, ArrowUpRight01Icon, Calendar03Icon, InstagramIcon, LinkedinIcon, Moon01Icon, PlayIcon, Sun03Icon, YoutubeIcon } from '@hugeicons/core-free-icons';
import CardNav from './components/CardNav';
import PixelCard from './components/PixelCard';
import ProfileCard from './components/ProfileCard';
import { Iphone } from '@/components/ui/iphone';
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
const HERO_PHONE_VIDEO = 'https://videos.pexels.com/video-files/8946986/8946986-uhd_1440_2732_25fps.mp4';

function CallCta({ label, hoverLabel = 'Let’s talk!', className = '' }) {
  const content = <>
    <span className="call-cta-people" aria-hidden="true"><span className="call-cta-mark">A</span><span className="call-cta-plus">+</span><span className="call-cta-you">YOU</span></span>
    <span className="call-cta-label"><span>{label}</span><span>{hoverLabel}</span></span>
    <ArrowUpRight size={16} aria-hidden="true" />
  </>;

  return <button className={`button call-cta ${className}`} type="button" aria-label={label} data-cal-namespace={CAL_NAMESPACE} data-cal-link={CAL_BOOKING_LINK} data-cal-config={CAL_CONFIG}>{content}</button>;
}

const work = [
  { n: '01', type: 'Short-form video', title: '[Project name]', kind: 'portrait', color: 'rose', note: 'Add video link' },
  { n: '02', type: 'Campaign video', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add video link' },
  { n: '03', type: 'Video / content series', title: '[Project name]', kind: 'portrait', color: 'blue', note: 'Add video link' },
  { n: '04', type: 'Landing page', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add page link' },
];

const reelSamples = [
  { id: 'one', index: '01 / VIDEO', title: 'Short\nform', label: '9:16 · Short-form edit' },
  { id: 'two', index: '02 / EDIT', title: 'Hook\nto hold', label: 'Campaign cut' },
  { id: 'three', index: '03 / STORY', title: 'Campaign\nstory', label: 'Content series' },
  { id: 'four', index: '04 / WEB', title: 'One page\none action', label: 'Landing page' },
];

function App() {
  const [light, setLight] = useState(false);
  const [filter, setFilter] = useState('ALL WORK');
  const audioContext = useRef(null);
  const reelStageRef = useRef(null);
  useEffect(() => {
    (async function initializeCalEmbed() {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal('ui', { hideEventTypeDetails: false, layout: 'month_view' });
    })();
  }, []);
  useEffect(() => {
    const stage = reelStageRef.current;
    const screen = stage?.querySelector('.iphone-mockup-screen');
    const track = stage?.querySelector('.hero-reel-track');
    const cards = [...(stage?.querySelectorAll('.hero-reel-card') ?? [])];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!stage || !screen || !track || !cards.length || reduceMotion.matches) return;

    let frame = 0;
    let fitTimer = 0;
    let holdTimer = 0;
    let heldCard = null;
    let releasedCard = null;
    const followCardsIntoScreen = () => {
      if (document.visibilityState === 'visible') {
        const screenRect = screen.getBoundingClientRect();
        const screenCenter = screenRect.left + screenRect.width / 2;
        cards.forEach(card => {
          const bounds = card.getBoundingClientRect();
          const fitX = screenRect.width / card.offsetWidth;
          const fitY = screenRect.height / card.offsetHeight;
          const textScale = 1 / fitY;
          const fitValues = [fitX, fitY, textScale].map(value => value.toFixed(4));
          if (card.dataset.phoneFit !== fitValues.join(':')) {
            card.style.setProperty('--phone-fit-x', fitValues[0]);
            card.style.setProperty('--phone-fit-y', fitValues[1]);
            card.style.setProperty('--phone-text-scale-y', fitValues[2]);
            card.dataset.phoneFit = fitValues.join(':');
          }
        });

        const entering = !heldCard && !releasedCard && cards.find(card => {
          const bounds = card.getBoundingClientRect();
          return bounds.right >= screenRect.left - 10 && bounds.left < screenCenter;
        });
        if (entering) {
          heldCard = entering;
          const bounds = entering.getBoundingClientRect();
          heldCard.style.setProperty('--phone-fit-offset-x', `${screenCenter - (bounds.left + bounds.width / 2)}px`);
          heldCard.classList.add('hero-reel-card--in-phone');
          stage.classList.add('hero-reel-stage--card-in-phone');
          window.clearTimeout(fitTimer);
          window.clearTimeout(holdTimer);
          fitTimer = window.setTimeout(() => {
            if (!heldCard) return;
            track.classList.add('hero-reel-track--holding');
            const fittedBounds = heldCard.getBoundingClientRect();
            heldCard.style.setProperty('--phone-fit-offset-x', `${screenCenter - (fittedBounds.left + fittedBounds.width / 2)}px`);
            holdTimer = window.setTimeout(() => {
              const card = heldCard;
              if (!card) return;
              const offset = Number.parseFloat(card.style.getPropertyValue('--phone-fit-offset-x')) || 0;
              const animation = track.getAnimations().find(item => item.animationName === 'hero-reel-marquee');
              const timing = animation?.effect?.getTiming();
              const duration = typeof timing?.duration === 'number' ? timing.duration : 24000;
              const travelDistance = track.scrollWidth / 2;
              if (animation && travelDistance > 0 && offset > 0 && typeof animation.currentTime === 'number') {
                animation.currentTime += (offset / travelDistance) * duration;
              }
              releasedCard = card;
              card.classList.remove('hero-reel-card--in-phone');
              card.style.removeProperty('--phone-fit-offset-x');
              heldCard = null;
              track.classList.remove('hero-reel-track--holding');
            }, 2000);
          }, 440);
        }

        if (releasedCard) {
          const bounds = releasedCard.getBoundingClientRect();
          if (bounds.left > screenRect.right + 12) releasedCard = null;
        }
        stage.classList.toggle('hero-reel-stage--card-in-phone', Boolean(heldCard || releasedCard));
      }
      frame = window.requestAnimationFrame(followCardsIntoScreen);
    };

    frame = window.requestAnimationFrame(followCardsIntoScreen);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fitTimer);
      window.clearTimeout(holdTimer);
    };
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
    { label: 'Work', description: 'Video and landing page samples.', links: [{ label: 'Selected work', href: '#work' }, { label: 'How we work', href: '#approach' }] },
    { label: 'Services', description: 'Editing, landing pages, and content guidance.', links: [{ label: 'Video editing', href: '#services' }, { label: 'Landing pages', href: '#services' }, { label: 'Content partnership', href: '#services' }] },
    { label: 'Studio', description: 'Our approach and the people doing the work.', links: [{ label: 'Our approach', href: '#approach' }, { label: 'The team', href: '#team' }, { label: 'The brief', href: '#about' }] }
  ];

  return <div className={light ? 'site light' : 'site'} onClickCapture={playButtonSound}>
    <header className="nav nav-shell">
      <CardNav className="site-card-nav" logo={<span className="brand cardnav-brand"><img className="brand-logo" src="/autogrow-draft-logo.png" alt=""/><span>Autogrow<span className="brand-sub">Media Company</span></span></span>} logoAlt="Autogrow Media Company home" logoHref="#top" items={navigationItems} cta={{ label: 'Let’s talk', href: '#contact' }} theme={light ? 'light' : 'dark'} surface="solid" cardEffect="fade" openOn="click" bounce={0} accentColor={light ? '#73bd19' : '#b6f24a'} maxWidth={1000} style={{ '--cn-max': '1000px', '--cn-logo': '38px', '--cn-radius': '8px', '--cn-panel': light ? '#f0f0e9' : '#11120f', '--cn-solid': light ? '#f0f0e9' : '#11120f', '--cn-edge': light ? 'rgba(24,25,19,.12)' : 'rgba(255,255,255,.1)', '--cn-highlight': 'transparent', '--cn-tile': light ? '#e6e7de' : '#191a17', '--cn-tile-rim': 'none', '--cn-shadow': 'none', '--cn-cta': light ? '#73bd19' : '#b6f24a', '--cn-cta-ink': '#13150e', '--cn-cta-shadow': 'none' }} />
      <button className="theme-toggle nav-theme-toggle" onClick={() => setLight(!light)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>{light ? <Moon size={17}/> : <Sun size={17}/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-intro">
          <h1 className="reveal delay-1">Edit the video.<br/><em>Build the page.</em></h1>
          <p className="hero-description reveal delay-2">We edit short- and long-form video, build landing pages, and help plan what to make next. Together, we review views, watch time, and clicks to guide the next round.</p>
          <div className="hero-actions reveal delay-2"><CallCta className="call-cta-hero" label="Talk about a project" hoverLabel="Let’s talk!"/><a className="text-link" href="#work">See work samples <ArrowDownRight size={16}/></a></div>
        </div>
        <div className="hero-showcase reveal delay-2" aria-label="Preview of upcoming video and landing page work">
          <div className="hero-showcase-meta"><span>Selected formats</span><span>Work previews · Coming soon</span></div>
          <div className="hero-reel-stage" ref={reelStageRef}>
            <div className="hero-reel-viewport" aria-hidden="true"><div className="hero-reel-track">{[0, 1].flatMap(copy => reelSamples.map(sample => <article className={`hero-reel-card hero-reel-card--${sample.id}`} key={`${copy}-${sample.id}`}><div className={`hero-reel-image hero-reel-image--${sample.id}`}><span className="hero-reel-index">{sample.index}</span><span className="hero-reel-play"><Play size={17}/></span><span className="hero-reel-title">{sample.title}</span><span className="hero-reel-label">{sample.label}</span></div></article>))}</div></div>
            <div className="hero-phone-wrap" aria-hidden="true"><Iphone className="hero-phone" videoSrc={HERO_PHONE_VIDEO}><div className="hero-phone-screen-content"><span className="hero-phone-screen-label">SHOWREEL · VIDEO SLOT</span><span className="hero-phone-screen-placeholder">Add unlisted video link<br/>Vimeo / YouTube to come</span></div></Iphone></div>
          </div>
          <div className="hero-showcase-foot"><span>Plan · Make · Review</span><a href="#work">Browse work slots <ArrowRight size={15}/></a></div>
        </div>
        <div className="hero-foot"><span className="scroll-note">Scroll to see how we work <ChevronDown size={16}/></span></div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-head reveal"><div><p className="eyebrow"><span className="section-no">01</span> / Work samples</p><h2>Video and<br/><em>web work</em></h2></div><p className="section-intro">Project names and previews are placeholders. We’ll add project details and unlisted video or page links here.</p></div>
        <div className="work-toolbar reveal"><span>Project slots <span className="muted">(01—04)</span></span><div className="filters" role="group" aria-label="Filter portfolio">{['All work','Video','Pages'].map(f=><button key={f} className={filter===f.toUpperCase()?'active':''} onClick={()=>setFilter(f.toUpperCase())}>{f}</button>)}</div></div>
        <div className="work-grid">{shown.map((item,i)=><article className={`work-card ${item.kind} reveal`} key={item.n} style={{'--delay':`${i*.1}s`}}><div className={`work-visual ${item.color}`}><span className="work-num">{item.n} / 04</span><span className="work-format">{item.kind==='portrait'?'9:16':'16:9'}</span><button className="work-play" aria-label={`${item.note}`} disabled><Play fill="currentColor" size={16}/></button><span className="work-placeholder">{item.note}<br/><b>Link pending</b></span></div><div className="work-info"><div><p className="eyebrow">{item.type}</p><h3>{item.title}</h3></div><ArrowUpRight size={16}/></div></article>)}</div>
        <div className="work-caption reveal"><span>Project titles / placeholders</span><span>Video & page links to come <ArrowRight size={16}/></span></div>
      </section>

      <section className="manifesto section-pad" id="about"><div className="manifesto-mark reveal"><span className="eyebrow"><span className="section-no">02</span> / The brief</span><span className="vertical-note">Start with the goal</span></div><div className="manifesto-copy reveal"><h2>Give every cut<br/><em>a reason to be there</em></h2><p>Before an edit or a landing page, we agree on who it is for and what you want them to do.</p><p>Then we make the work, review how people respond, and use that to plan the next piece.</p><a href="#approach" className="under-link">How the work moves <ArrowDownRight size={16}/></a></div><div className="manifesto-aside reveal"><span>One working loop</span><p>Set the goal<br/>Make the content<br/>Review the response</p><span className="aside-rule"/><span>Views · Watch time · Clicks</span></div></section>

      <section className="services section-pad" id="services"><div className="section-head reveal"><div><p className="eyebrow"><span className="section-no">03</span> / Services</p><h2>Three ways<br/><em>to work together</em></h2></div></div><div className="service-list service-bento">
        <article className="service-row service-card-video reveal"><PixelCard className="service-pixel-card" colors={["#f8fafc", "#f1f5f9", "#38ff00"]} glowColor="#cbd5e1" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={24} clickPulse intro introDelay={0} theme={light ? 'light' : 'dark'}><div className="service-card-content"><span className="service-index">01</span><div className="service-title"><h3>Video editing</h3><p>Short-form · Long-form · Campaigns</p></div><div className="service-copy"><p>We edit short and long videos for social channels and campaigns. Share the footage, the audience, and what you want the video to do.</p><span className="service-note">Send footage · Set the goal · Plan the cut</span></div><span className="service-arrow" aria-hidden="true"><ArrowUpRight size={16}/></span></div></PixelCard></article>
        <article className="service-row service-card-partner reveal"><PixelCard className="service-pixel-card" colors={["#f8fafc", "#f1f5f9", "#38ff00"]} glowColor="#cbd5e1" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={24} clickPulse intro introDelay={140} theme={light ? 'light' : 'dark'}><div className="service-card-content"><span className="service-index">02</span><div className="service-title"><h3>Content partner</h3><p>Planning · Creative guidance · Review</p></div><div className="service-copy"><p>We help choose topics, shape the videos, then review views, watch time, and clicks with you. Use what you learn to choose the next topic.</p><span className="service-note">Plan · Make · Review · Repeat</span></div><span className="service-arrow" aria-hidden="true"><ArrowUpRight size={16}/></span></div></PixelCard></article>
        <article className="service-row service-card-pages reveal"><PixelCard className="service-pixel-card" colors={["#f8fafc", "#f1f5f9", "#38ff00"]} glowColor="#cbd5e1" shape="square" origin="center" gap={5} pixelSize={2} speed={35} revealDuration={600} spotlight={0.5} glow={0.5} opacity={0.35} fade={0.7} trigger="hover" radius={24} clickPulse intro introDelay={280} theme={light ? 'light' : 'dark'}><div className="service-card-content"><span className="service-index">03</span><div className="service-title"><h3>Landing pages</h3><p>Launches · Offers · Campaigns</p></div><div className="service-copy"><p>We build a landing page around one offer and one action. Tell us what the visitor needs to know and where the page should take them.</p><span className="service-note">One page · One offer · One action</span></div><span className="service-arrow" aria-hidden="true"><ArrowUpRight size={16}/></span></div></PixelCard></article>
      </div><aside className="service-note-bottom reveal"><span>Not sure where to start?</span><p>You don’t have to choose every service. Tell us what’s getting in the way, and we’ll shape the right mix of support together.</p></aside></section>

      <section className="approach section-pad" id="approach"><div className="approach-top reveal"><p className="eyebrow"><span className="section-no">04</span> / Process</p><p className="approach-stamp">A working loop<br/>from brief to next brief</p></div><h2 className="approach-heading reveal">Brief to work<br/><em>Work to learning</em></h2><div className="process-grid">{[['01','Agree on the brief','Who is it for? Where will it run? What should someone do next?'],['02','Make the content','Edit the video, build the page, or plan the next batch together.'],['03','Review and adjust','Look at views, watch time, and clicks. Use what you learn to shape the next brief.']].map(([n,t,d])=><article className="process-step reveal" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>

      <section className="proof section-pad"><div className="proof-head reveal"><p className="eyebrow"><span className="section-no">05</span> / Client feedback</p><p className="proof-note">Add approved quotes and results</p></div><div className="proof-grid"><div className="proof-quote reveal"><span className="quote-mark">“</span><blockquote>[Approved client quote]</blockquote><div className="quote-by"><span className="avatar-placeholder">Photo</span><span><b>[Client name]</b><small>[Role] · [Company]</small></span></div><span className="proof-placeholder">Client approval pending</span></div><div className="proof-numbers reveal"><div className="proof-data"><span className="data-value">—</span><span className="data-label">Result and period pending</span></div><div className="proof-data"><span className="data-value">—</span><span className="data-label">Result and period pending</span></div><p>Include the source and context with each result.</p></div></div><div className="client-strip reveal"><span>Client marks</span><div>{['Logo slot 01','Logo slot 02','Logo slot 03','Logo slot 04'].map((x,i)=><b key={i}>{x}</b>)}</div><span>Permission pending</span></div></section>

      <section className="team section-pad" id="team"><div className="team-intro reveal"><p className="eyebrow"><span className="section-no">06</span> / The team</p><h2>People you’ll<br/><em>work with</em></h2><p>The people behind the edits, pages, and content plans. Names, roles, and portraits will be added here.</p></div><div className="team-grid">{[['[Name]','[Role]'],['[Name]','[Role]'],['[Name]','[Role]']].map(([n,r],i)=><article className={`team-card reveal team-card-${i}`} key={i}><ProfileCard name={n} title={r} theme={light ? 'light' : 'dark'} showUserInfo={false} avatarUrl="" holo={0} glare={0} enableTilt={false} tiltStrength={0} parallax={0} radius={2} intro={false} className="team-profile"/><div className="team-meta"><b>Person slot / 0{i+1}</b><span>Portrait and bio pending</span></div></article>)}</div><p className="team-foot">Names, roles, and portraits to come</p></section>

      <section className="contact section-pad" id="contact">
        <div className="contact-left reveal">
          <p className="eyebrow"><span className="section-no">07</span> / Contact</p>
          <h2>Let’s talk<br/><em>about the work.</em></h2>
          <p>Choose a time to talk through the project, the page, or what to make next.</p>
        </div>
        <div className="contact-booking reveal">
          <div className="contact-booking-kicker"><Calendar size={17}/><span>CAL.COM / GOOGLE MEET</span></div>
          <h3>Book a time.</h3>
          <p>Pick a slot that works for you. Cal.com will handle the booking and meeting details.</p>
          <CallCta className="call-cta-booking" label="Book a Google Meet" hoverLabel="Let’s talk!"/>
        </div>
      </section>
    </main>
    <footer className="footer">
      <div className="footer-directory">
        <div className="footer-directory-inner">
          <div className="footer-about">
            <a className="brand" href="#top"><img className="brand-logo" src="/autogrow-draft-logo.png" alt=""/><span>Autogrow<span className="brand-sub">Media Company</span></span></a>
            <p>Video editing, landing pages, and a content partner for the work ahead.</p>
            <div className="footer-socials" aria-label="Social links">
              <button type="button" disabled aria-label="Instagram link pending" title="Instagram link pending"><Instagram size={16}/></button>
              <button type="button" disabled aria-label="LinkedIn link pending" title="LinkedIn link pending"><Linkedin size={16}/></button>
              <button type="button" disabled aria-label="YouTube link pending" title="YouTube link pending"><Youtube size={16}/></button>
            </div>
          </div>
          <nav className="footer-link-groups" aria-label="Footer">
            <section><h2>Services</h2><a href="#services">Video editing</a><a href="#services">Landing pages</a><a href="#services">Content partner</a></section>
            <section><h2>Studio</h2><a href="#about">The brief</a><a href="#approach">Our process</a><a href="#team">The team</a></section>
            <section><h2>Work</h2><a href="#work">Selected work</a><a href="#work">Video samples</a><a href="#work">Landing pages</a></section>
            <section><h2>Contact</h2><a href="#contact">Tell us what you’re making</a><span>Email and social links to come</span><a href="#top">Back to top <ArrowUp size={14}/></a></section>
          </nav>
        </div>
        <div className="footer-copyright">© {new Date().getFullYear()} Autogrow Media Company</div>
      </div>
      <div className="footer-mountain">
        <img className="footer-mountain-image" src="/northeast-mountain.jpg" alt="Mountain landscape at sunset in Northeast India" loading="lazy" />
        <div className="footer-mountain-shade" aria-hidden="true" />
        <a className="footer-mountain-wordmark" href="#top" aria-label="Autogrow Media Company, back to top"><span>Autogrow</span></a>
        <img className="footer-mountain-foreground" src="/northeast-mountain-foreground.png" alt="" aria-hidden="true" loading="lazy" />
      </div>
    </footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);

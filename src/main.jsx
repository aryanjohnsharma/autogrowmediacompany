import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, Check, ChevronDown, Moon, Play, Sun } from 'lucide-react';
import Magnet from './components/Magnet';
import CardNav from './components/CardNav';
import DarkVeil from './components/DarkVeil';
import ProfileCard from './components/ProfileCard';
import './styles.css';

const work = [
  { n: '01', type: 'SHORT-FORM VIDEO', title: '[PROJECT NAME]', kind: 'portrait', color: 'rose', note: 'ADD VIDEO LINK' },
  { n: '02', type: 'CAMPAIGN VIDEO', title: '[PROJECT NAME]', kind: 'landscape', color: 'sand', note: 'ADD VIDEO LINK' },
  { n: '03', type: 'VIDEO / CONTENT SERIES', title: '[PROJECT NAME]', kind: 'portrait', color: 'blue', note: 'ADD VIDEO LINK' },
  { n: '04', type: 'LANDING PAGE', title: '[PROJECT NAME]', kind: 'landscape', color: 'lime', note: 'ADD PAGE LINK' },
];

function App() {
  const [light, setLight] = useState(false);
  const [filter, setFilter] = useState('ALL WORK');
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const shown = filter === 'ALL WORK' ? work : work.filter(item => item.type.includes(filter));
  const navigationItems = [
    { label: 'Work', description: 'Video and landing page samples.', links: [{ label: 'Selected work', href: '#work' }, { label: 'How we work', href: '#approach' }] },
    { label: 'Services', description: 'Editing, landing pages, and content guidance.', links: [{ label: 'Video editing', href: '#services' }, { label: 'Landing pages', href: '#services' }, { label: 'Content partnership', href: '#services' }] },
    { label: 'Studio', description: 'Our approach and the people doing the work.', links: [{ label: 'Our approach', href: '#approach' }, { label: 'The team', href: '#team' }, { label: 'The brief', href: '#about' }] }
  ];

  return <div className={light ? 'site light' : 'site'}>
    <div className="grain" aria-hidden="true" />
    <header className="nav nav-shell">
      <CardNav className="site-card-nav" logo={<span className="brand cardnav-brand"><img className="brand-logo" src="/autogrow-draft-logo.png" alt=""/><span>AUTOGROW<span className="brand-sub">MEDIA COMPANY</span></span></span>} logoAlt="Autogrow Media Company home" logoHref="#top" items={navigationItems} cta={{ label: 'Let’s talk', href: '#contact' }} theme={light ? 'light' : 'dark'} surface="glass" cardEffect="unfold" openOn="hover" accentColor={light ? '#73bd19' : '#b6f24a'} maxWidth={1000} style={{ '--cn-max': '1000px', '--cn-logo': '38px', '--cn-radius': '2px', '--cn-panel': light ? 'rgba(240,240,233,.94)' : 'rgba(20,22,17,.92)', '--cn-solid': light ? '#f0f0e9' : '#151710', '--cn-edge': light ? 'rgba(24,25,19,.12)' : 'rgba(255,255,255,.12)', '--cn-highlight': light ? 'rgba(255,255,255,.7)' : 'rgba(255,255,255,.05)', '--cn-cta': light ? '#73bd19' : '#b6f24a', '--cn-cta-ink': '#13150e', '--cn-cta-shadow': 'none' }} />
      <button className="theme-toggle nav-theme-toggle" onClick={() => setLight(!light)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>{light ? <Moon size={17}/> : <Sun size={17}/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-veil" aria-hidden="true"><DarkVeil color="#007815" speed={1.15} quality={0.45} opacity={0.76} lightMode={light} mouseInteraction={false} /></div>
        <div className="hero-topline"><span className="eyebrow"><i className="live-dot"/> VIDEO · LANDING PAGES · CONTENT GUIDANCE <span className="topline-year">— EST. <span className="replace">[YEAR]</span></span></span><span className="hero-index">SOCIAL MEDIA CONTENT & WEB</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker reveal">VIDEO EDITING · LANDING PAGES · CONTENT PARTNERSHIP</p>
            <h1 className="reveal delay-1">Make the video.<br/><em>Plan what’s next.</em></h1>
            <div className="hero-bottom reveal delay-2"><p>We edit video, build landing pages, and help you plan what to publish. We review the audience response to shape the next round.</p><div className="hero-actions"><a className="button button-lime" href="#contact">Tell us what you need <ArrowUpRight size={16}/></a><a className="text-link" href="#work">See work samples <ArrowDownRight size={15}/></a></div></div>
          </div>
          <div className="hero-art reveal delay-2" aria-label="Placeholder for featured video reel">
            <div className="art-meta"><span>AUTOGROW / SHOWREEL</span><span>LINK PENDING <span className="pulse">●</span></span></div>
            <div className="film-frame"><div className="frame-corner corner-tl"/><div className="frame-corner corner-tr"/><div className="frame-corner corner-bl"/><div className="frame-corner corner-br"/><div className="frame-cross">+</div><div className="frame-orbit"><span className="orbit-label">SHOWREEL<br/>COMING SOON</span><button className="play-button" aria-label="Showreel link coming soon" disabled><Play fill="currentColor" size={20}/></button></div><span className="frame-coord">VIDEO / PLACEHOLDER</span><span className="frame-timecode">LINK / PENDING</span></div>
            <div className="art-footer"><span>SHOWREEL</span><span>ADD VIMEO OR YOUTUBE LINK</span></div>
          </div>
        </div>
        <div className="hero-foot"><span>VIDEO · WEB · CONTENT</span><span className="scroll-note">SCROLL TO EXPLORE <ChevronDown size={14}/></span><span>SOCIAL MEDIA AGENCY</span></div>
      </section>

      <section className="ticker" aria-label="Services"><div className="ticker-track">{Array.from({length:2},(_,i)=><span key={i}>VIDEO EDITING <Asterisk/> LANDING PAGES <Asterisk/> CONTENT PLANNING <Asterisk/> CREATIVE GUIDANCE <Asterisk/></span>)}</div></section>

      <section className="work-section section-pad" id="work">
        <div className="section-head reveal"><div><p className="eyebrow"><span className="section-no">01</span> / WORK SAMPLES</p><h2>Video and<br/><em>web work.</em></h2></div><p className="section-intro">Project names and previews are placeholders. We’ll add project details and unlisted video or page links here.</p></div>
        <div className="work-toolbar reveal"><span>PROJECT SLOTS <span className="muted">(01—04)</span></span><div className="filters" role="group" aria-label="Filter portfolio">{['ALL WORK','VIDEO','PAGES'].map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
        <div className="work-grid">{shown.map((item,i)=><article className={`work-card ${item.kind} reveal`} key={item.n} style={{'--delay':`${i*.1}s`}}><div className={`work-visual ${item.color}`}><div className="visual-grain"/><span className="work-num">{item.n} / 04</span><span className="work-format">{item.kind==='portrait'?'9:16':'16:9'}</span><button className="work-play" aria-label={`Play ${item.title}`}><Play fill="currentColor" size={15}/></button><span className="work-placeholder">{item.note}<br/><b>LINK PENDING</b></span><span className="visual-cross">+</span></div><div className="work-info"><div><p className="eyebrow">{item.type}</p><h3>{item.title}</h3></div><ArrowUpRight size={19}/></div></article>)}</div>
        <div className="work-caption reveal"><span>PROJECT TITLES / PLACEHOLDERS</span><span>VIDEO & PAGE LINKS TO COME <ArrowRight size={13}/></span></div>
      </section>

      <section className="manifesto section-pad" id="about"><div className="manifesto-mark reveal"><span className="eyebrow"><span className="section-no">02</span> / THE BRIEF</span><span className="big-asterisk">✳</span><span className="vertical-note">START WITH THE GOAL</span></div><div className="manifesto-copy reveal"><h2>Start with<br/><em>what it needs to do.</em></h2><p>Before we edit a video or lay out a page, we agree on who it’s for and what you want them to do.</p><p>Then we make the content, look at how people respond, and use that to plan the next piece.</p><a href="#approach" className="under-link">OUR WORKING PROCESS <ArrowDownRight size={14}/></a></div><div className="manifesto-aside reveal"><span>THE WORK, IN ORDER</span><p>Set a goal.<br/>Make the content.<br/>Review the response.</p><span className="aside-rule"/><span>REVIEW VIEWS · WATCH TIME · CLICKS</span></div></section>

      <section className="services section-pad" id="services"><div className="section-head reveal"><div><p className="eyebrow"><span className="section-no">03</span> / SERVICES</p><h2>Three ways<br/><em>to work together.</em></h2></div><p className="section-intro">Bring us one edit or one landing page. Bring us in each month to help plan and make the content with you.</p></div><div className="service-list">
        <article className="service-row reveal"><span className="service-index">A / 01</span><div className="service-title"><h3>Video editing</h3><p>Short-form · Long-form · Campaigns</p></div><div className="service-copy"><p>We edit short and long videos for social channels and campaigns. Share the footage, the audience, and what you want the video to do.</p><span className="service-note">SEND FOOTAGE / SET THE GOAL / PLAN THE CUT</span></div><span className="service-arrow"><ArrowUpRight/></span></article>
        <article className="service-row reveal"><span className="service-index">A / 02</span><div className="service-title"><h3>Landing pages</h3><p>Launches · Offers · Campaigns</p></div><div className="service-copy"><p>We build a landing page around one offer and one action. Tell us what the visitor needs to know and where the page should take them.</p><span className="service-note">ONE PAGE / ONE OFFER / ONE ACTION</span></div><span className="service-arrow"><ArrowUpRight/></span></article>
        <article className="service-row reveal"><span className="service-index">A / 03</span><div className="service-title"><h3>Content partner</h3><p>Planning · Creative guidance · Review</p></div><div className="service-copy"><p>We help choose topics, shape the videos, and review your view, watch-time, and click data. Use what you learn to choose the next topic.</p><span className="service-note">PLAN / MAKE / REVIEW / REPEAT</span></div><span className="service-arrow"><ArrowUpRight/></span></article>
      </div></section>

      <section className="approach section-pad" id="approach"><div className="approach-top reveal"><p className="eyebrow"><span className="section-no">04</span> / PROCESS</p><p className="approach-stamp">FIRST, AGREE ON<br/>WHAT THE CONTENT SHOULD DO.</p></div><h2 className="approach-heading reveal">Set the goal.<br/><em>Make the content.</em><br/>Review the response.</h2><div className="process-grid">{[['01','Agree on the goal','Who needs to see it? What should they do after they watch or read?'],['02','Make the work','Edit the video, build the landing page, or plan the next batch of content.'],['03','Review the response','Look at your views, watch time, and clicks. Decide what to keep or change.']].map(([n,t,d])=><article className="process-step reveal" key={n}><span>{n} <ArrowUpRight size={13}/></span><h3>{t}</h3><p>{d}</p></article>)}</div></section>

      <section className="proof section-pad"><div className="proof-head reveal"><p className="eyebrow"><span className="section-no">05</span> / CLIENT FEEDBACK</p><p className="proof-note">QUOTES & RESULTS / TO COME</p></div><div className="proof-grid"><div className="proof-quote reveal"><span className="quote-mark">“</span><blockquote>[PASTE AN APPROVED CLIENT QUOTE]</blockquote><div className="quote-by"><span className="avatar-placeholder">[PHOTO]</span><span><b>[CLIENT NAME]</b><small>[ROLE] · [COMPANY]</small></span></div><span className="proof-placeholder">ADD CLIENT APPROVAL & ATTRIBUTION</span></div><div className="proof-numbers reveal"><div className="proof-data"><span className="data-value">[XX]</span><span className="data-label">[RESULT + TIME PERIOD]</span></div><div className="proof-data"><span className="data-value">[XX%]</span><span className="data-label">[RESULT + TIME PERIOD]</span></div><p>Add the source and context for every number. Remove any result you can’t verify.</p></div></div><div className="client-strip reveal"><span>CLIENTS</span><div>{['[CLIENT LOGO]','[CLIENT LOGO]','[CLIENT LOGO]','[CLIENT LOGO]'].map((x,i)=><b key={i}>{x}</b>)}</div><span>ADD WITH PERMISSION</span></div></section>

      <section className="team section-pad" id="team"><div className="team-intro reveal"><p className="eyebrow"><span className="section-no">06</span> / THE TEAM</p><h2>People you’ll<br/><em>work with.</em></h2><p>Meet the people who’ll plan, edit, and build alongside you. Names, roles, and portraits are coming.</p></div><div className="team-grid">{[['[NAME]','FOUNDER / CREATIVE PARTNER'],['[NAME]','EDITOR / MOTION'],['[NAME]','STRATEGY / CONTENT']].map(([n,r],i)=><article className={`team-card reveal team-card-${i}`} key={r}><ProfileCard name={n} title={r} theme={light ? 'light' : 'dark'} showUserInfo={false} avatarUrl="" holo={0.35} glare={0.25} tiltStrength={7} parallax={4} radius={2} intro={false} className="team-profile"/><div className="team-meta"><b>TEAM MEMBER / 0{i+1}</b><span>BIO & PORTRAIT TO COME</span></div></article>)}</div><p className="team-foot">ADD NAMES, BIOS & PORTRAITS</p></section>

      <section className="contact section-pad" id="contact"><div className="contact-left reveal"><p className="eyebrow"><span className="section-no">07</span> / CONTACT</p><h2>What are you<br/>working <em>on?</em></h2><p>Tell us what you’re making and where you need help. A rough brief is enough to start.</p><div className="contact-extra"><span>VIDEO EDITING</span><span>LANDING PAGES</span><span>CONTENT GUIDANCE</span></div></div><form className="contact-form reveal" onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Your name<input required name="name" placeholder="Name"/></label><label>Work email<input required name="email" type="email" placeholder="you@company.com"/></label><label>What do you need?<select defaultValue=""><option value="" disabled>Select a service</option><option>Video editing</option><option>Landing page</option><option>Ongoing content support</option><option>Something else</option></select></label><label>Project details <span className="optional">OPTIONAL</span><textarea rows="3" placeholder="What are you making? What would you like help with?"/></label><button className="button button-lime submit" type="submit">{sent ? <>Demo submitted <Check size={17}/></> : <>Send enquiry <ArrowUpRight size={17}/></>}</button><span className="form-note">FORM PREVIEW · CONNECT TO EMAIL OR CRM BEFORE LAUNCH</span></form></section>
    </main>
    <footer className="footer"><div className="footer-top"><a className="brand" href="#top"><img className="brand-logo" src="/autogrow-draft-logo.png" alt=""/><span>AUTOGROW<span className="brand-sub">MEDIA COMPANY</span></span></a><p>VIDEO EDITING<br/>LANDING PAGES<br/>CONTENT GUIDANCE</p><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AUTOGROW MEDIA COMPANY</span><div><a href="#work">WORK</a><a href="#services">SERVICES</a><a href="#contact">CONTACT</a><a href="mailto:[EMAIL]">[EMAIL]</a></div><span>VIDEO · PAGES · CONTENT GUIDANCE</span></div><a className="footer-wordmark" href="#top" aria-label="Autogrow Media Company, back to top"><span>AUTOGROW</span><small>MEDIA COMPANY · VIDEO · WEB · CONTENT</small></a></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);

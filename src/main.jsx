import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, Check, ChevronDown, Moon, Play, Sun } from 'lucide-react';
import Magnet from './components/Magnet';
import CardNav from './components/CardNav';
import DarkVeil from './components/DarkVeil';
import ProfileCard from './components/ProfileCard';
import './styles.css';

const work = [
  { n: '01', type: 'SHORT FORM / CREATOR', title: 'A better first three seconds', kind: 'portrait', color: 'rose', note: 'VIDEO PLACEHOLDER' },
  { n: '02', type: 'BRAND FILM / PRODUCT', title: 'Made to move with you', kind: 'landscape', color: 'sand', note: 'VIDEO PLACEHOLDER' },
  { n: '03', type: 'CONTENT SYSTEM / SERIES', title: 'One idea. A month of momentum.', kind: 'portrait', color: 'blue', note: 'VIDEO PLACEHOLDER' },
  { n: '04', type: 'LANDING PAGE / LAUNCH', title: 'A page that earns the next click', kind: 'landscape', color: 'lime', note: 'SITE PREVIEW' },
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
    { label: 'Work', description: 'A first look at the work in progress.', links: [{ label: 'Selected work', href: '#work' }, { label: 'How we work', href: '#approach' }] },
    { label: 'Services', description: 'The idea, the edit, the next step.', links: [{ label: 'Video editing', href: '#services' }, { label: 'Landing pages', href: '#services' }, { label: 'Content partnership', href: '#services' }] },
    { label: 'Studio', description: 'Meet the people behind the work.', links: [{ label: 'Our approach', href: '#approach' }, { label: 'The crew', href: '#team' }, { label: 'About Autogrow', href: '#about' }] }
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
        <div className="hero-topline"><span className="eyebrow"><i className="live-dot"/> INDEPENDENT CREATIVE PARTNER <span className="topline-year">— EST. <span className="replace">[YEAR]</span></span></span><span className="hero-index">INDEPENDENT BY DESIGN · BUILT FOR WHAT’S NEXT</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker reveal">GOOD CONTENT IS A GROWTH ENGINE.</p>
            <h1 className="reveal delay-1">Make good<br/>work <em>travel.</em></h1>
            <div className="hero-bottom reveal delay-2"><p>We turn your ideas into video, pages and a content system that gives people a reason to stop, stay and take action.</p><div className="hero-actions"><a className="button button-lime" href="#contact">Build something together <ArrowUpRight size={16}/></a><a className="text-link" href="#work">Explore the work <ArrowDownRight size={15}/></a></div></div>
          </div>
          <div className="hero-art reveal delay-2" aria-label="Placeholder for featured video reel">
            <div className="art-meta"><span>AG—001 / SHOWREEL</span><span>00:38 <span className="pulse">●</span></span></div>
            <div className="film-frame"><div className="frame-corner corner-tl"/><div className="frame-corner corner-tr"/><div className="frame-corner corner-bl"/><div className="frame-corner corner-br"/><div className="frame-cross">+</div><div className="frame-orbit"><span className="orbit-label">YOUR REEL<br/>GOES HERE</span><button className="play-button" aria-label="Play featured showreel"><Play fill="currentColor" size={20}/></button></div><span className="frame-coord">23° 08′ 14″ N<br/>72° 32′ 41″ E</span><span className="frame-timecode">00:00:00:00</span></div>
            <div className="art-footer"><span>THE AUTOGROW CUT</span><span>REEL / <b>PLACEHOLDER</b></span></div>
          </div>
        </div>
        <div className="hero-foot"><span>FROM FIRST FRAME TO FINAL CLICK</span><span className="scroll-note">SCROLL TO EXPLORE <ChevronDown size={14}/></span><span>REMOTE · WORKING EVERYWHERE</span></div>
      </section>

      <section className="ticker" aria-label="Services"><div className="ticker-track">{Array.from({length:2},(_,i)=><span key={i}>VIDEO THAT HOLDS ATTENTION <Asterisk/> CONTENT WITH A POINT OF VIEW <Asterisk/> LANDING PAGES THAT CONVERT <Asterisk/> A PARTNER IN YOUR CORNER <Asterisk/></span>)}</div></section>

      <section className="work-section section-pad" id="work">
        <div className="section-head reveal"><div><p className="eyebrow"><span className="section-no">01</span> / SELECTED WORK</p><h2>Proof, in<br/><em>progress.</em></h2></div><p className="section-intro">A living reel of ideas made real. We’ll replace these frames with the work, the story and the outcomes that matter.</p></div>
        <div className="work-toolbar reveal"><span>THE PORTFOLIO FILES <span className="muted">(01—04)</span></span><div className="filters" role="group" aria-label="Filter portfolio">{['ALL WORK','VIDEO','PAGES'].map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
        <div className="work-grid">{shown.map((item,i)=><article className={`work-card ${item.kind} reveal`} key={item.n} style={{'--delay':`${i*.1}s`}}><div className={`work-visual ${item.color}`}><div className="visual-grain"/><span className="work-num">{item.n} / 04</span><span className="work-format">{item.kind==='portrait'?'9:16':'16:9'}</span><button className="work-play" aria-label={`Play ${item.title}`}><Play fill="currentColor" size={15}/></button><span className="work-placeholder">{item.note}<br/><b>LINK PENDING</b></span><span className="visual-cross">+</span></div><div className="work-info"><div><p className="eyebrow">{item.type}</p><h3>{item.title}</h3></div><ArrowUpRight size={19}/></div></article>)}</div>
        <div className="work-caption reveal"><span>01—04 / SAMPLE FRAMES</span><span>YOUR UNLISTED LINKS WILL LIVE HERE <ArrowRight size={13}/></span></div>
      </section>

      <section className="manifesto section-pad" id="about"><div className="manifesto-mark reveal"><span className="eyebrow"><span className="section-no">02</span> / THE POINT</span><span className="big-asterisk">✳</span><span className="vertical-note">THOUGHTFUL BY DEFAULT</span></div><div className="manifesto-copy reveal"><h2>Attention is<br/>earned <em>in the edit.</em></h2><p>Not by posting more. By knowing what deserves to be said, finding the shape of the story, and making every second pull its weight.</p><p>We bring the thinking and the making together, so your content feels like you—and gives your audience somewhere to go next.</p><a href="#approach" className="under-link">HOW WE WORK <ArrowDownRight size={14}/></a></div><div className="manifesto-aside reveal"><span>THE SHORT VERSION</span><p>Sharp ideas.<br/>Considered craft.<br/>A clear next step.</p><span className="aside-rule"/><span>NO CONTENT FOR CONTENT’S SAKE.</span></div></section>

      <section className="services section-pad" id="services"><div className="section-head reveal"><div><p className="eyebrow"><span className="section-no">03</span> / THE OFFER</p><h2>One partner.<br/><em>Full picture.</em></h2></div><p className="section-intro">Pick up where you need us. Or bring us in from the first idea and keep us close through launch.</p></div><div className="service-list">
        <article className="service-row reveal"><span className="service-index">A / 01</span><div className="service-title"><h3>Video editing</h3><p>Short-form · Long-form · Campaigns</p></div><div className="service-copy"><p>Strong hooks, clean pacing, a point of view. Editing that respects the viewer’s time and your brand’s voice.</p><span className="service-note">FROM RAW FOOTAGE TO READY TO POST</span></div><span className="service-arrow"><ArrowUpRight/></span></article>
        <article className="service-row reveal"><span className="service-index">A / 02</span><div className="service-title"><h3>Landing pages</h3><p>Strategy · Copy · Design · Build</p></div><div className="service-copy"><p>A focused destination for the story you’re telling. Clear message, considered design, one obvious next step.</p><span className="service-note">BUILT AROUND THE CLICK THAT MATTERS</span></div><span className="service-arrow"><ArrowUpRight/></span></article>
        <article className="service-row reveal"><span className="service-index">A / 03</span><div className="service-title"><h3>Content partner</h3><p>Direction · Production · Learning</p></div><div className="service-copy"><p>Ongoing creative guidance, a steady rhythm and honest readouts. Learn what earns attention, then make the next piece smarter.</p><span className="service-note">THINKING ALONGSIDE YOU, END TO END</span></div><span className="service-arrow"><ArrowUpRight/></span></article>
      </div></section>

      <section className="approach section-pad" id="approach"><div className="approach-top reveal"><p className="eyebrow"><span className="section-no">04</span> / THE LOOP</p><p className="approach-stamp">A GOOD IDEA<br/>GETS BETTER IN MOTION.</p></div><h2 className="approach-heading reveal">Make it.<br/><em>Learn from it.</em><br/>Make it matter.</h2><div className="process-grid">{[['01','Find the signal','Goals, audience, point of view. We find the part worth amplifying.'],['02','Make the thing','A clear brief becomes a considered cut, a useful page, a coherent release.'],['03','Read the room','What held attention? What moved people? Use the signals to shape the next move.']].map(([n,t,d])=><article className="process-step reveal" key={n}><span>{n} <ArrowUpRight size={13}/></span><h3>{t}</h3><p>{d}</p></article>)}</div></section>

      <section className="proof section-pad"><div className="proof-head reveal"><p className="eyebrow"><span className="section-no">05</span> / THE PEOPLE</p><p className="proof-note">GOOD WORK IS A TEAM SPORT.</p></div><div className="proof-grid"><div className="proof-quote reveal"><span className="quote-mark">“</span><blockquote>[A real client quote goes here—specific, human, and in their own words.]</blockquote><div className="quote-by"><span className="avatar-placeholder">[PHOTO]</span><span><b>[CLIENT NAME]</b><small>[ROLE] · [COMPANY]</small></span></div><span className="proof-placeholder">TESTIMONIAL PLACEHOLDER / REPLACE BEFORE LAUNCH</span></div><div className="proof-numbers reveal"><div className="proof-data"><span className="data-value">[XX]</span><span className="data-label">[VERIFIED OUTCOME / METRIC]</span></div><div className="proof-data"><span className="data-value">[XX%]</span><span className="data-label">[VERIFIED OUTCOME / METRIC]</span></div><p>We only publish numbers we can stand behind. Real work and real context coming soon.</p></div></div><div className="client-strip reveal"><span>IN GOOD COMPANY</span><div>{['[CLIENT LOGO]','[CLIENT LOGO]','[CLIENT LOGO]','[CLIENT LOGO]'].map((x,i)=><b key={i}>{x}</b>)}</div><span>LOGO PLACEHOLDERS</span></div></section>

      <section className="team section-pad" id="team"><div className="team-intro reveal"><p className="eyebrow"><span className="section-no">06</span> / THE CREW</p><h2>Small team.<br/><em>Close collaboration.</em></h2><p>Senior attention from first conversation to final export. No mystery handoffs, no layers between the idea and the work.</p></div><div className="team-grid">{[['[NAME]','FOUNDER / CREATIVE PARTNER'],['[NAME]','EDITOR / MOTION'],['[NAME]','STRATEGY / CONTENT']].map(([n,r],i)=><article className={`team-card reveal team-card-${i}`} key={r}><ProfileCard name={n} title={r} theme={light ? 'light' : 'dark'} showUserInfo={false} avatarUrl="" holo={0.35} glare={0.25} tiltStrength={7} parallax={4} radius={2} intro={false} className="team-profile"/><div className="team-meta"><b>PROFILE / 0{i+1}</b><span>BIO & PORTRAIT TO COME</span></div></article>)}</div><p className="team-foot">NAMES, BIOS & PORTRAITS TO COME</p></section>

      <section className="contact section-pad" id="contact"><div className="contact-left reveal"><p className="eyebrow"><span className="section-no">07</span> / START A CONVERSATION</p><h2>What are you<br/>trying to <em>grow?</em></h2><p>Tell us where you’re headed. We’ll come back with thoughtful questions and a useful next step.</p><div className="contact-extra"><span>NO DECK REQUIRED.</span><span>JUST A GOOD PLACE TO START.</span></div></div><form className="contact-form reveal" onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Your name<input required name="name" placeholder="What should we call you?"/></label><label>Work email<input required name="email" type="email" placeholder="you@yourcompany.com"/></label><label>What do you need?<select defaultValue=""><option value="" disabled>Choose a starting point</option><option>Video editing</option><option>Landing page</option><option>End-to-end content partner</option><option>Something else</option></select></label><label>A little context <span className="optional">OPTIONAL</span><textarea rows="3" placeholder="The idea, the challenge, the thing you’re excited about…"/></label><button className="button button-lime submit" type="submit">{sent ? <>Message noted <Check size={17}/></> : <>Send the first note <ArrowUpRight size={17}/></>}</button><span className="form-note">[CONNECT FORM TO YOUR EMAIL / CRM BEFORE LAUNCH]</span></form></section>
    </main>
    <footer className="footer"><div className="footer-top"><a className="brand" href="#top"><img className="brand-logo" src="/autogrow-draft-logo.png" alt=""/><span>AUTOGROW<span className="brand-sub">MEDIA COMPANY</span></span></a><p>GOOD WORK SHOULD<br/>GO SOMEWHERE.</p><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AUTOGROW MEDIA COMPANY</span><div><a href="#work">WORK</a><a href="#services">SERVICES</a><a href="#contact">CONTACT</a><a href="mailto:[EMAIL]">[EMAIL]</a></div><span>MADE WITH INTENT.</span></div><a className="footer-wordmark" href="#top" aria-label="Autogrow Media Company, back to top"><span>AUTOGROW</span><small>MEDIA COMPANY · MAKE GOOD WORK TRAVEL</small></a></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);

import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, Moon, Play, Sun } from 'lucide-react';
import CardNav from './components/CardNav';
import ProfileCard from './components/ProfileCard';
import './styles.css';

const work = [
  { n: '01', type: 'Short-form video', title: '[Project name]', kind: 'portrait', color: 'rose', note: 'Add video link' },
  { n: '02', type: 'Campaign video', title: '[Project name]', kind: 'landscape', color: 'sand', note: 'Add video link' },
  { n: '03', type: 'Video / content series', title: '[Project name]', kind: 'portrait', color: 'blue', note: 'Add video link' },
  { n: '04', type: 'Landing page', title: '[Project name]', kind: 'landscape', color: 'lime', note: 'Add page link' },
];

function App() {
  const [light, setLight] = useState(false);
  const [filter, setFilter] = useState('ALL WORK');
  const [sent, setSent] = useState(false);
  const shown = filter === 'ALL WORK' ? work : work.filter(item => filter === 'PAGES' ? item.type === 'Landing page' : item.type !== 'Landing page');
  const navigationItems = [
    { label: 'Work', description: 'Video and landing page samples.', links: [{ label: 'Selected work', href: '#work' }, { label: 'How we work', href: '#approach' }] },
    { label: 'Services', description: 'Editing, landing pages, and content guidance.', links: [{ label: 'Video editing', href: '#services' }, { label: 'Landing pages', href: '#services' }, { label: 'Content partnership', href: '#services' }] },
    { label: 'Studio', description: 'Our approach and the people doing the work.', links: [{ label: 'Our approach', href: '#approach' }, { label: 'The team', href: '#team' }, { label: 'The brief', href: '#about' }] }
  ];

  return <div className={light ? 'site light' : 'site'}>
    <header className="nav nav-shell">
      <CardNav className="site-card-nav" logo={<span className="brand cardnav-brand"><img className="brand-logo" src="/autogrow-draft-logo.png" alt=""/><span>Autogrow<span className="brand-sub">Media Company</span></span></span>} logoAlt="Autogrow Media Company home" logoHref="#top" items={navigationItems} cta={{ label: 'Let’s talk', href: '#contact' }} theme={light ? 'light' : 'dark'} surface="solid" cardEffect="fade" openOn="click" bounce={0} accentColor={light ? '#73bd19' : '#b6f24a'} maxWidth={1000} style={{ '--cn-max': '1000px', '--cn-logo': '38px', '--cn-radius': '8px', '--cn-panel': light ? '#f0f0e9' : '#11120f', '--cn-solid': light ? '#f0f0e9' : '#11120f', '--cn-edge': light ? 'rgba(24,25,19,.12)' : 'rgba(255,255,255,.1)', '--cn-highlight': 'transparent', '--cn-tile': light ? '#e6e7de' : '#191a17', '--cn-tile-rim': 'none', '--cn-shadow': 'none', '--cn-cta': light ? '#73bd19' : '#b6f24a', '--cn-cta-ink': '#13150e', '--cn-cta-shadow': 'none' }} />
      <button className="theme-toggle nav-theme-toggle" onClick={() => setLight(!light)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>{light ? <Moon size={17}/> : <Sun size={17}/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-topline"><span className="eyebrow">Video · Landing pages · Content guidance <span className="topline-year">Founded <span className="replace">[year]</span></span></span><span className="hero-index">Social media content & web</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker reveal">Video editing · Landing pages · Content partnership</p>
            <h1 className="reveal delay-1">Edit social video<br/><em>Plan your next post</em></h1>
            <div className="hero-bottom reveal delay-2"><p>We edit short- and long-form video, build landing pages, and help plan what you post. We review views, watch time, and clicks with you to choose what to test next.</p><div className="hero-actions"><a className="button button-lime" href="#contact">Talk about a project <ArrowUpRight size={16}/></a><a className="text-link" href="#work">See work samples <ArrowDownRight size={16}/></a></div></div>
          </div>
          <div className="hero-art reveal delay-2" aria-label="Placeholder for featured video reel">
            <div className="art-meta"><span>Autogrow / showreel</span><span>Link pending</span></div>
            <div className="film-frame"><div className="frame-corner corner-tl"/><div className="frame-corner corner-tr"/><div className="frame-corner corner-bl"/><div className="frame-corner corner-br"/><div className="frame-content"><span className="frame-title">Showreel link pending</span><button className="play-button" aria-label="Showreel link coming soon" disabled><Play fill="currentColor" size={16}/></button></div><span className="frame-coord">Video / placeholder</span><span className="frame-timecode">Link / pending</span></div>
            <div className="art-footer"><span>Showreel</span><span>Add a Vimeo or YouTube link</span></div>
          </div>
        </div>
        <div className="hero-foot"><span>Video · Web · Content</span><span className="scroll-note">Scroll to explore <ChevronDown size={16}/></span><span>Social media agency</span></div>
      </section>

      <section className="ticker" aria-label="Services"><div className="ticker-track"><span>Video editing <i>·</i> Landing pages <i>·</i> Content planning <i>·</i> Creative guidance</span></div></section>

      <section className="work-section section-pad" id="work">
        <div className="section-head reveal"><div><p className="eyebrow"><span className="section-no">01</span> / Work samples</p><h2>Video and<br/><em>web work</em></h2></div><p className="section-intro">Project names and previews are placeholders. We’ll add project details and unlisted video or page links here.</p></div>
        <div className="work-toolbar reveal"><span>Project slots <span className="muted">(01—04)</span></span><div className="filters" role="group" aria-label="Filter portfolio">{['All work','Video','Pages'].map(f=><button key={f} className={filter===f.toUpperCase()?'active':''} onClick={()=>setFilter(f.toUpperCase())}>{f}</button>)}</div></div>
        <div className="work-grid">{shown.map((item,i)=><article className={`work-card ${item.kind} reveal`} key={item.n} style={{'--delay':`${i*.1}s`}}><div className={`work-visual ${item.color}`}><span className="work-num">{item.n} / 04</span><span className="work-format">{item.kind==='portrait'?'9:16':'16:9'}</span><button className="work-play" aria-label={`${item.note}`} disabled><Play fill="currentColor" size={16}/></button><span className="work-placeholder">{item.note}<br/><b>Link pending</b></span></div><div className="work-info"><div><p className="eyebrow">{item.type}</p><h3>{item.title}</h3></div><ArrowUpRight size={16}/></div></article>)}</div>
        <div className="work-caption reveal"><span>Project titles / placeholders</span><span>Video & page links to come <ArrowRight size={16}/></span></div>
      </section>

      <section className="manifesto section-pad" id="about"><div className="manifesto-mark reveal"><span className="eyebrow"><span className="section-no">02</span> / The brief</span><span className="vertical-note">Start with the goal</span></div><div className="manifesto-copy reveal"><h2>Start with<br/><em>what it needs to do</em></h2><p>Before we edit a video or lay out a page, we agree on who it’s for and what you want them to do.</p><p>Then we make the content, look at how people respond, and use that to plan the next piece.</p><a href="#approach" className="under-link">Our working process <ArrowDownRight size={16}/></a></div><div className="manifesto-aside reveal"><span>The work, in order</span><p>Set a goal<br/>Make the content<br/>Review the response</p><span className="aside-rule"/><span>Review views, watch time, and clicks</span></div></section>

      <section className="services section-pad" id="services"><div className="section-head reveal"><div><p className="eyebrow"><span className="section-no">03</span> / Services</p><h2>Three ways<br/><em>to work together</em></h2></div><p className="section-intro">Bring us one edit or one landing page. Bring us in each month to help plan and make the content with you.</p></div><div className="service-list">
        <article className="service-row reveal"><span className="service-index">01</span><div className="service-title"><h3>Video editing</h3><p>Short-form · Long-form · Campaigns</p></div><div className="service-copy"><p>We edit short and long videos for social channels and campaigns. Share the footage, the audience, and what you want the video to do.</p><span className="service-note">Send footage · Set the goal · Plan the cut</span></div><span className="service-arrow"><ArrowUpRight size={16}/></span></article>
        <article className="service-row reveal"><span className="service-index">02</span><div className="service-title"><h3>Landing pages</h3><p>Launches · Offers · Campaigns</p></div><div className="service-copy"><p>We build a landing page around one offer and one action. Tell us what the visitor needs to know and where the page should take them.</p><span className="service-note">One page · One offer · One action</span></div><span className="service-arrow"><ArrowUpRight size={16}/></span></article>
        <article className="service-row reveal"><span className="service-index">03</span><div className="service-title"><h3>Content partner</h3><p>Planning · Creative guidance · Review</p></div><div className="service-copy"><p>We help choose topics, shape the videos, and review your view, watch-time, and click data. Use what you learn to choose the next topic.</p><span className="service-note">Plan · Make · Review · Repeat</span></div><span className="service-arrow"><ArrowUpRight size={16}/></span></article>
      </div></section>

      <section className="approach section-pad" id="approach"><div className="approach-top reveal"><p className="eyebrow"><span className="section-no">04</span> / Process</p><p className="approach-stamp">First, agree on<br/>what the content should do</p></div><h2 className="approach-heading reveal">Set the goal<br/><em>Make the content</em><br/>Review the response</h2><div className="process-grid">{[['01','Agree on the goal','Who needs to see it? What should they do after they watch or read?'],['02','Make the work','Edit the video, build the landing page, or plan the next batch of content.'],['03','Review the response','Look at your views, watch time, and clicks. Decide what to keep or change.']].map(([n,t,d])=><article className="process-step reveal" key={n}><span>{n} <ArrowUpRight size={16}/></span><h3>{t}</h3><p>{d}</p></article>)}</div></section>

      <section className="proof section-pad"><div className="proof-head reveal"><p className="eyebrow"><span className="section-no">05</span> / Client feedback</p><p className="proof-note">Quotes and results to come</p></div><div className="proof-grid"><div className="proof-quote reveal"><span className="quote-mark">“</span><blockquote>[Approved client quote]</blockquote><div className="quote-by"><span className="avatar-placeholder">Photo</span><span><b>[Client name]</b><small>[Role] · [Company]</small></span></div><span className="proof-placeholder">Add client approval and attribution</span></div><div className="proof-numbers reveal"><div className="proof-data"><span className="data-value">—</span><span className="data-label">Add result and period</span></div><div className="proof-data"><span className="data-value">—</span><span className="data-label">Add result and period</span></div><p>Add the source and context for each result. Remove anything you can’t verify.</p></div></div><div className="client-strip reveal"><span>Clients</span><div>{['[Client logo]','[Client logo]','[Client logo]','[Client logo]'].map((x,i)=><b key={i}>{x}</b>)}</div><span>Add with permission</span></div></section>

      <section className="team section-pad" id="team"><div className="team-intro reveal"><p className="eyebrow"><span className="section-no">06</span> / The team</p><h2>People you’ll<br/><em>work with</em></h2><p>Meet the people who’ll plan, edit, and build alongside you. Names, roles, and portraits are coming.</p></div><div className="team-grid">{[['Team member','Founder / creative partner'],['Team member','Editor / motion'],['Team member','Strategy / content']].map(([n,r],i)=><article className={`team-card reveal team-card-${i}`} key={r}><ProfileCard name={n} title={r} theme={light ? 'light' : 'dark'} showUserInfo={false} avatarUrl="" holo={0} glare={0} enableTilt={false} tiltStrength={0} parallax={0} radius={2} intro={false} className="team-profile"/><div className="team-meta"><b>Team member / 0{i+1}</b><span>Bio and portrait to come</span></div></article>)}</div><p className="team-foot">Add names, bios, and portraits</p></section>

      <section className="contact section-pad" id="contact"><div className="contact-left reveal"><p className="eyebrow"><span className="section-no">07</span> / Contact</p><h2>What are you<br/>working <em>on?</em></h2><p>Tell us what you’re making and where you need help. A rough brief is enough to start.</p><div className="contact-extra"><span>Video editing</span><span>Landing pages</span><span>Content guidance</span></div></div><form className="contact-form reveal" onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Your name<input required name="name" placeholder="Name"/></label><label>Work email<input required name="email" type="email" placeholder="you@company.com"/></label><label>What do you need?<select defaultValue=""><option value="" disabled>Select a service</option><option>Video editing</option><option>Landing page</option><option>Ongoing content support</option><option>Something else</option></select></label><label>Project details <span className="optional">Optional</span><textarea rows="3" placeholder="What are you making? What would you like help with?"/></label><button className="button button-lime submit" type="submit">{sent ? <>Demo submitted <Check size={16}/></> : <>Send enquiry <ArrowUpRight size={16}/></>}</button><span className="form-note">Form preview · Connect to email or CRM before launch</span></form></section>
    </main>
    <footer className="footer"><div className="footer-top"><a className="brand" href="#top"><img className="brand-logo" src="/autogrow-draft-logo.png" alt=""/><span>Autogrow<span className="brand-sub">Media Company</span></span></a><p>Video editing<br/>Landing pages<br/>Content guidance</p><a className="back-top" href="#top">Back to top <ArrowUpRight size={16}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Autogrow Media Company</span><div><a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a><a href="mailto:[EMAIL]">[Email]</a></div><span>Video · Pages · Content guidance</span></div><a className="footer-wordmark" href="#top" aria-label="Autogrow Media Company, back to top"><span>Autogrow</span><small>Media Company · Video · Web · Content</small></a></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);

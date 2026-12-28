import ThemePicker from "./ThemePicker.jsx";
import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {company} from './config';
import './styles.css';
const asset = file => import.meta.env.BASE_URL+'images/'+file;
const instagram='https://www.instagram.com/corporatemanavata/';
const services=[
 {
   id:'influencer-marketing',
   name:'Influencer Marketing',
   description:'Connect your brand with the right creators and audiences through strategic influencer collaborations, engaging content and meaningful brand campaigns.',
   details:'Influencer discovery | Creator collaborations | Campaign planning | Content coordination | Performance reporting'
 },
 {id:'corporate-meetings',name:'Corporate Meetings',description:'Well-organised board meetings, leadership reviews and important business conversations, tailored to your agenda.',details:'Executive meetings · Boardroom setup · Presentation support · Agenda coordination'},
 {id:'conferences',name:'Conferences & Seminars',description:'Create the right setting for ideas, conversations and knowledge-sharing with seamless programme and speaker coordination.',details:'Business summits · Workshops · Panel discussions · Delegate registration'},
 {id:'hosting',name:'Event Hosting & Anchoring',description:'Give your event a confident voice and an engaging flow, from opening remarks to the final farewell.',details:'Professional emcees · Speaker introductions · Audience engagement · Stage coordination'},
 {id:'launches',name:'Brand & Product Launches',description:'Introduce products and ideas with a clearly structured experience that reflects your brand and connects with guests.',details:'Launch planning · Product presentations · Brand showcases · Guest coordination'},
 {id:'awards',name:'Awards & Corporate Celebrations',description:'Celebrate meaningful achievements, milestones and the teams behind them with a thoughtfully planned event.',details:'Awards nights · Annual days · Recognition ceremonies · Gala evenings'},
 {id:'team-events',name:'Team Offsites & Engagement',description:'Bring colleagues together through interactive gatherings that support team connection, collaboration and celebration.',details:'Team gatherings · Workshops · Offsite meetings · Employee engagement'},
 {id:'production',name:'Venue & Event Production',description:'Coordinate the physical and technical details that help an event run smoothly.',details:'Venue coordination · Stage and AV · Lighting · On-ground logistics'},
];
const steps=[['01','Discover','Understand your objective, audience, format, timeline and budget.'],['02','Design','Build a clear programme, choose the right environment and coordinate the details.'],['03','Deliver','Bring the plan to life, support the event flow and manage the on-ground coordination.']];
const nav=[['Home','home'],['About','about'],['Services','services'],['Approach','approach'],['Contact','contact']];
const faqs=[
 ['Can you organise small corporate meetings?','Yes. Share your meeting objectives, guest count and venue requirements so the planning can be tailored to the event.'],
 ['Do you provide event hosts and anchors?','Share your programme format and audience so we can discuss the right hosting and anchoring support for your event.'],
 ['What information should I provide for an enquiry?','Include the type of event, preferred date, location, estimated guest count, budget range and the support you need.'],
 ['Can I enquire about more than one service?','Absolutely. Describe all the services you need in the enquiry form, including venue, AV, programme and hosting requirements.']
];
function Brand({light=false}){return <a href="#home" className={'brand'+(light?' light':'')} aria-label="Corporate Manavata home"><img src={asset('logo.png')} alt="CM logo"/><span>Corporate<strong>Manavata</strong></span></a>}
function App(){
 const [menu,setMenu]=useState(false),[dropdown,setDropdown]=useState(false),[active,setActive]=useState('home'),[status,setStatus]=useState('');
 const [form,setForm]=useState({name:'',organisation:'',email:'',phone:'',type:'',date:'',message:''});
 const headerRef=useRef(null);
 useEffect(()=>{
   if(!('IntersectionObserver' in window))return;
   const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-15% 0px -55% 0px'});
   nav.forEach(([,id])=>{const el=document.getElementById(id);if(el)navObserver.observe(el)});
   let revealObserver;
   if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
     revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');revealObserver.unobserve(e.target)}}),{threshold:.12});
     document.querySelectorAll('[data-reveal]').forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight*.9){el.classList.add('will-reveal');revealObserver.observe(el)}});
   }
   return ()=>{navObserver.disconnect();revealObserver?.disconnect()};
 },[]);
 useEffect(()=>{
  const key=e=>{if(e.key==='Escape'){setMenu(false);setDropdown(false)}};
  const outside=e=>{if(!headerRef.current?.contains(e.target)){setMenu(false);setDropdown(false)}};
  document.addEventListener('keydown',key);document.addEventListener('pointerdown',outside);
  return ()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',outside)};
 },[]);
 const closeNav=()=>{setMenu(false);setDropdown(false)};
 const selectService=s=>{setForm(f=>({...f,type:s.name}));setStatus('')};
 const update=e=>{setForm(f=>({...f,[e.target.name]:e.target.value}));setStatus('')};
 const submit=e=>{
  e.preventDefault();
  const body=['Corporate Event Enquiry','','Name: '+form.name,'Company: '+form.organisation,'Email: '+form.email,'Phone: '+form.phone,'Event: '+form.type,'Preferred date: '+(form.date||'To be discussed'),'','Requirements:',form.message].join('\n');
  if(company.email){window.location.href='mailto:'+company.email+'?subject='+encodeURIComponent('Event enquiry - '+form.organisation)+'&body='+encodeURIComponent(body);setStatus('Your email draft is ready. Send it from your email application.')}
  else{const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='corporate-event-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setStatus('Your event brief has been downloaded. Direct online delivery is not yet configured.')}
 };
 return <>
 <header className="header" ref={headerRef}><div className="shell nav"><Brand/><button className="menu-toggle" aria-label={menu?'Close menu':'Open menu'} aria-controls="main-nav" aria-expanded={menu} onClick={()=>{setMenu(v=>!v);setDropdown(false)}}>{menu?'✕':'☰'}</button><nav id="main-nav" className={'nav-links'+(menu?' open':'')} aria-label="Main navigation">{nav.map(([title,id])=>id==='services'?<div className="service-menu" key={id}><button className={'nav-trigger'+(active===id?' active':'')} aria-expanded={dropdown} aria-controls="service-dropdown" onClick={()=>setDropdown(v=>!v)}>{title}<span className={'chevron'+(dropdown?' up':'')}>⌄</span></button>{dropdown&&<div className="dropdown" id="service-dropdown"><a href="#services" className="all-services" onClick={closeNav}>Explore all services <span>↗</span></a>{services.map(s=><a href={'#'+s.id} key={s.id} onClick={()=>{document.getElementById(s.id)?.setAttribute('open','');closeNav()}}>{s.name}<span>→</span></a>)}</div>}</div>:<a key={id} href={'#'+id} onClick={closeNav} className={active===id?'active':''}>{title}</a>)}</nav><a className="button nav-cta" href="#contact" onClick={closeNav}>Let's talk <span>↗</span></a></div></header>
 <main>
 <section id="home" className="hero"><div className="hero-image" style={{backgroundImage:'url('+asset('hero.webp')+')'}}/><div className="shell hero-inner"><div className="hero-copy"><p className="eyebrow light"><span/> CORPORATE EVENT MANAGEMENT</p><h1>Business meets<br/><em>purpose.</em></h1><p className="hero-text">Corporate meetings, conferences, influencer marketing and memorable brand experiences.</p><div className="hero-actions"><a href="#contact" className="button white">Plan your event <span>↗</span></a><a href="#services" className="hero-link">Explore our services <span>↓</span></a></div></div><div className="hero-bottom"><span>Meetings. People. Experiences.</span><a href="#about" aria-label="Scroll to About">↓</a></div></div></section>
 <div className="ticker"><div className="shell ticker-inner">{['Corporate meetings','Conferences','Event hosting','Brand experiences','Influencer Marketing'].map(t=><span key={t}>{t}</span>)}</div></div>
 <section id="about" className="section about"><div className="shell about-layout"><div className="about-intro" data-reveal><p className="eyebrow"><span/> WHO WE ARE</p><h2>More than an event.<br/><em>A meaningful experience.</em></h2><div className="about-rule"/></div><div className="about-body" data-reveal><p className="lead">Bringing people, purpose and presentation together.</p><p>Corporate Manavata focuses on creating engaging business events, impactful brand campaigns and meaningful influencer collaborations. Whether it's a focused leadership meeting or a large corporate gathering, our approach starts with understanding what matters to your organisation.</p><a href="#approach" className="under-link">Get to know our approach <span>↗</span></a></div></div></section>
 <section id="services" className="section services">
  <div className="shell service-layout">
    <div className="service-intro" data-reveal>
      <p className="eyebrow"><span/> OUR EXPERTISE</p>
      <h2>Events with<br/><em>purpose.</em></h2>
      <p>Discover the possibilities for your next corporate event.</p>
      <a href="#contact" className="under-link">Plan an event ↗</a>
    </div>
    <div className="editorial-services">
      {services.map((s,i)=>(
        <details key={s.id} id={s.id} className="editorial-service" data-reveal>
          <summary>
            <span className="editorial-number">{String(i+1).padStart(2,'0')}</span>
            <h3>{s.name}</h3>
            <span className="expand-icon">+</span>
          </summary>
          <div className="editorial-description">
            <p>{s.description}</p>
            <small>{s.details}</small>
            <a href="#contact" className="under-link" onClick={()=>selectService(s)}>Enquire now ↗</a>
          </div>
        </details>
      ))}
    </div>
  </div>
</section>
 <section className="experience"><div className="experience-photo" data-reveal><img src={asset('boardroom.webp')} alt="Illustrative corporate meeting in a contemporary boardroom" loading="lazy"/></div><div className="experience-copy" data-reveal><p className="eyebrow light"><span/> MADE FOR YOUR BUSINESS</p><h2>Focused on the people who make it happen.</h2><p>The right corporate gathering gives people a reason to connect, exchange ideas and move forward together. We plan around your goals, your guests and your desired experience.</p><ul><li>Clear communication and event planning</li><li>A programme built around your audience</li><li>Thoughtful hospitality and coordination</li></ul><a href="#contact" className="button white">Let's create an experience <span>↗</span></a></div></section>
 <section id="approach" className="section approach"><div className="shell"><div className="section-title" data-reveal><div><p className="eyebrow"><span/> OUR APPROACH</p><h2>From an idea<br/><em>to an experience.</em></h2></div><p>A considered process, built around your event goals and the people who matter.</p></div><div className="process">{steps.map(([n,title,body])=><article key={n} data-reveal><div className="process-marker">{n}</div><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
 
 
 <section id="contact" className="section contact"><div className="shell contact-layout"><div data-reveal><p className="eyebrow"><span/> LET'S CONNECT</p><h2>Let's make your<br/><em>next event count.</em></h2><p className="contact-intro">Share a little about your upcoming event and the support you're looking for.</p><div className="social-links"><a href={instagram} target="_blank" rel="noopener noreferrer" className="under-link">Instagram @corporatemanavata <span>↗</span></a>{company.email&&<a href={'mailto:'+company.email}>{company.email}</a>}{company.phone&&<a href={'tel:'+company.phone}>{company.phone}</a>}{company.whatsapp&&<a href={'https://wa.me/'+company.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>}</div></div><form className="enquiry" onSubmit={submit} data-reveal><h3>Tell us about your event.</h3><div className="field-grid"><label>Your name<input name="name" value={form.name} onChange={update} required autoComplete="name" placeholder="Full name"/></label><label>Organisation<input name="organisation" value={form.organisation} onChange={update} required autoComplete="organization" placeholder="Company name"/></label><label>Email<input type="email" name="email" value={form.email} onChange={update} required autoComplete="email" placeholder="you@company.com"/></label><label>Phone<input type="tel" name="phone" value={form.phone} onChange={update} required autoComplete="tel" placeholder="Contact number"/></label><label>Service required<select name="type" value={form.type} onChange={update} required><option value="">Select a service</option>{services.map(s=><option key={s.id}>{s.name}</option>)}<option>Other corporate event</option></select></label><label>Preferred date<input type="date" name="date" value={form.date} onChange={update}/></label></div><label>Project requirements<textarea name="message" rows="4" value={form.message} onChange={update} required placeholder="Tell us about your event, brand campaign, target audience and requirements."/></label><button className="button" type="submit">{company.email?'Prepare email enquiry':'Download event brief'} <span>↗</span></button>{!company.email&&<p className="form-note">Save your event brief. Direct email delivery will be available once contact details are configured.</p>}{status&&<p className="form-note" role="status">{status}</p>}</form></div></section>
 </main>
 <footer className="footer"><div className="shell"><div className="footer-invite">
  <div>
    <p className="eyebrow light"><span/> CORPORATE MANAVATA</p>
    <h2>Great events begin<br/>with a conversation.</h2>
  </div>
  <a href="#contact" className="button white">Let's connect ↗</a>
</div>
<div className="footer-grid"><div className="footer-brand"><Brand light/><p>Bringing people, purpose and the right experiences together for corporate events.</p><a href={instagram} target="_blank" rel="noopener noreferrer" className="footer-social">Instagram <span>↗</span></a></div><div><h3>Explore</h3>{nav.map(([name,id])=><a key={id} href={'#'+id}>{name}</a>)}</div><div><h3>Our services</h3>{services.map(s=><a key={s.id} href={'#'+s.id}>{s.name}</a>)}</div><div><h3>Connect</h3><a href="#contact">Plan an event ↗</a><a href={instagram} target="_blank" rel="noopener noreferrer">@corporatemanavata ↗</a>{company.email&&<a href={'mailto:'+company.email}>{company.email}</a>}{company.phone&&<a href={'tel:'+company.phone}>{company.phone}</a>}{company.whatsapp&&<a href={'https://wa.me/'+company.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>}</div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} Corporate Manavata. All rights reserved.</p><a href="#home">Back to top ↑</a></div></div></footer>
<ThemePicker />
 </>;
}
createRoot(document.getElementById('root')).render(<App/>);


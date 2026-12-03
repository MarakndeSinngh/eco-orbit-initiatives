import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const nav = [
  ['Home', '#home'], ['About', '#about'], ['Initiatives', '#initiatives'],
  ['Green School Project', '#ggsp'], ['Recognition', '#recognition']
];

function BrandMark({ small = false }) {
  return <div className={`brand-mark ${small ? 'brand-mark-small' : ''}`} aria-label="Eco-Orbit logo">
    <svg viewBox="0 0 100 100" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="leaf" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#a7e75a"/><stop offset="1" stopColor="#078b58"/></linearGradient>
        <linearGradient id="blue" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#42c8dc"/><stop offset="1" stopColor="#1747b5"/></linearGradient>
      </defs>
      <path d="M50 7a38 38 0 0 1 35 22l-11 1 18 13 3-22-7 7A45 45 0 0 0 19 17l9 9A36 36 0 0 1 50 7Z" fill="url(#leaf)"/>
      <path d="M91 50a41 41 0 0 1-24 37l-1-12-14 17 23 2-7-7a49 49 0 0 0 31-37Z" fill="url(#blue)"/>
      <path d="M50 93A43 43 0 0 1 13 70l12-1L8 55 6 78l7-7a50 50 0 0 0 37 29Z" fill="#159b70"/>
      <path d="M11 50A40 40 0 0 1 35 13l1 12 14-17-23-2 7 7A49 49 0 0 0 3 50Z" fill="#1d55c2"/>
      <circle cx="50" cy="50" r="21" fill="#f7fff8" stroke="#1b55b9" strokeWidth="4"/>
      <path d="M51 67C30 54 39 34 61 30c4 20-1 31-10 37Z" fill="url(#leaf)" stroke="#087b53" strokeWidth="2"/>
      <path d="M49 62c3-10 7-17 13-24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  </div>;
}

function Arrow() { return <span aria-hidden="true">↗</span>; }
function SectionTag({ children }) { return <div className="section-tag"><span />{children}</div>; }

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const faqs = [
    ['What is the Gorakhpur Green School Project?', 'GGSP is presented as an Eco-Orbit Initiatives programme focused on environmental awareness, responsible e-waste management and encouraging sustainable practices in schools.'],
    ['Who can participate?', 'Schools in and around Gorakhpur that are interested in environmental awareness and responsible resource management can contact the initiative to discuss participation.'],
    ['How does Green School Recognition work?', 'Recognition should be based on documented activities and transparent criteria. Please contact the team for the current assessment process and eligibility details.'],
    ['Can organisations support the project?', 'Businesses and institutions can contact Eco-Orbit to explore potential collaboration, awareness activities and responsible e-waste collection partnerships.']
  ];
  return <>
    <div className="topline"><div className="container topline-inner"><span>Building a greener tomorrow, together</span><span>Gorakhpur · Uttar Pradesh, India</span></div></div>
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home"><BrandMark small/><span><b>ECO-ORBIT</b><small>INITIATIVES</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>☰</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact">Get Involved <Arrow/></a></nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
        <div className="container hero-grid">
          <div className="hero-copy">
            <SectionTag>Gorakhpur Green School Project</SectionTag>
            <h1>Small actions.<br/><em>Lasting impact.</em><br/>A greener tomorrow.</h1>
            <p className="hero-lead">Inspiring schools and communities to care for our planet through environmental awareness, responsible e-waste practices and sustainable everyday choices.</p>
            <div className="hero-actions"><a className="btn btn-primary" href="#ggsp">Explore the project <Arrow/></a><a className="text-link" href="#about">Discover our mission <span>→</span></a></div>
            <div className="hero-note"><span className="note-icon">✳</span><span><b>Towards a circular and sustainable tomorrow</b><small>Eco-Orbit Initiatives · Gorakhpur, Uttar Pradesh</small></span></div>
          </div>
          <div className="hero-art">
            <div className="art-card art-card-back"><span className="art-leaf">✦</span><b>RESPONSIBLE<br/>CHOICES</b><small>Today for tomorrow</small></div>
            <div className="art-main"><div className="art-sun"/><div className="art-hill hill-a"/><div className="art-hill hill-b"/><div className="art-tree tree-a"><i/><i/><i/><b/></div><div className="art-tree tree-b"><i/><i/><i/><b/></div><div className="art-path"/><div className="art-stamp"><BrandMark/><span>LIVE SUSTAINABLY</span></div></div>
            <div className="floating-pill pill-top"><span>♻</span> Circular thinking</div><div className="floating-pill pill-bottom"><span>🌱</span> Greener learning</div>
          </div>
        </div>
        <div className="container hero-bottom"><span>EDUCATE</span><i/><span>ENGAGE</span><i/><span>EMPOWER</span><i/><span>INSPIRE CHANGE</span></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="container intro-grid">
          <div><SectionTag>Who we are</SectionTag><h2>Progress begins when <em>people care.</em></h2></div>
          <div className="intro-copy"><p>Eco-Orbit Initiatives is presented as an environmental initiative working to encourage responsible e-waste management, environmental awareness and a more sustainable future.</p><p>Through the Gorakhpur Green School Project, the initiative aims to make sustainability a meaningful part of school life—connecting awareness with practical action.</p><a className="under-link" href="#ggsp">Discover the GGSP programme <Arrow/></a></div>
        </div>
      </section>

      <section className="focus-section section-pad" id="initiatives">
        <div className="container">
          <div className="section-heading"><div><SectionTag>Our focus areas</SectionTag><h2>Good habits make a <em>greener world.</em></h2></div><p>Creating awareness is the first step. Turning awareness into responsible everyday action is where change begins.</p></div>
          <div className="focus-grid">
            <article className="focus-card"><div className="focus-icon green">♻</div><span className="card-number">01 / CIRCULARITY</span><h3>Responsible e-waste</h3><p>Encouraging safe, informed and responsible handling of discarded electronic items through awareness and appropriate collection pathways.</p><a href="#contact" aria-label="Enquire about e-waste awareness">Learn more <Arrow/></a></article>
            <article className="focus-card"><div className="focus-icon blue">✳</div><span className="card-number">02 / EDUCATION</span><h3>Environmental awareness</h3><p>Helping students understand environmental responsibility and the small choices that contribute to a healthier planet.</p><a href="#contact" aria-label="Enquire about environmental awareness">Learn more <Arrow/></a></article>
            <article className="focus-card"><div className="focus-icon amber">🌱</div><span className="card-number">03 / PARTICIPATION</span><h3>Sustainable school culture</h3><p>Encouraging schools, educators and students to make sustainability a shared and ongoing part of school culture.</p><a href="#contact" aria-label="Enquire about school participation">Learn more <Arrow/></a></article>
          </div>
        </div>
      </section>

      <section className="project-section section-pad" id="ggsp">
        <div className="container project-grid">
          <div className="project-visual"><div className="project-circle circle-one"/><div className="project-circle circle-two"/><div className="project-emblem"><BrandMark/><b>GGSP</b><small>GREEN SCHOOL PROJECT</small></div><div className="project-caption">GORAKHPUR<br/><strong>UTTAR PRADESH</strong></div></div>
          <div className="project-copy"><SectionTag>Our featured programme</SectionTag><span className="eyebrow">GGSP · GORAKHPUR GREEN SCHOOL PROJECT</span><h2>Make every school a <em>seed of change.</em></h2><p>The Gorakhpur Green School Project is the featured programme of Eco-Orbit Initiatives. It focuses on encouraging responsible e-waste management, environmental awareness and sustainable practices through school participation.</p><ul className="check-list"><li><span>✓</span> Build awareness about responsible e-waste management</li><li><span>✓</span> Encourage student participation in environmental action</li><li><span>✓</span> Support a culture of thoughtful, sustainable choices</li></ul><a className="btn btn-primary" href="#contact">Discuss school participation <Arrow/></a></div>
        </div>
      </section>

      <section className="sdg-section">
        <div className="container sdg-inner"><div><SectionTag>Global goals, local action</SectionTag><h2>Connected to a more <em>sustainable future.</em></h2><p>The certificate reference associates the programme with three United Nations Sustainable Development Goals.</p></div><div className="sdg-list"><div className="sdg-item sdg-11"><b>11</b><span><strong>Sustainable Cities<br/>& Communities</strong><small>Inclusive, safe and sustainable communities</small></span></div><div className="sdg-item sdg-12"><b>12</b><span><strong>Responsible Consumption<br/>& Production</strong><small>Responsible use of resources</small></span></div><div className="sdg-item sdg-13"><b>13</b><span><strong>Climate Action</strong><small>Awareness and action for our climate</small></span></div></div></div>
      </section>

      <section className="recognition section-pad" id="recognition">
        <div className="container recognition-grid">
          <div className="recognition-copy"><SectionTag>Celebrating commitment</SectionTag><h2>Recognising schools that <em>take action.</em></h2><p>The Green School Recognition concept celebrates a school's commitment to environmental awareness and responsible practices through the Gorakhpur Green School Project.</p><p>Recognition criteria, assessment levels and certificate validity should be confirmed with the programme team before applying.</p><a className="under-link" href="#contact">Ask about recognition <Arrow/></a></div>
          <div className="certificate-card"><div className="cert-border"><div className="cert-top"><BrandMark/><span>GGSP · GREEN SCHOOL</span></div><small>ECO-ORBIT INITIATIVES PRESENTS</small><h3>Green School<br/><em>Recognition</em></h3><div className="cert-line"/><p>Celebrating commitment to a more responsible and sustainable tomorrow.</p><div className="cert-seal">✳<small>GGSP</small></div><div className="cert-foot"><span>LEARN</span><span>ACT</span><span>INSPIRE</span></div></div></div>
        </div>
      </section>

      <section className="involve-section section-pad">
        <div className="container involve-inner"><div><SectionTag>Be part of the change</SectionTag><h2>Change grows when <em>we grow together.</em></h2><p>Whether you are a school, educator, student, volunteer or organisation, start a conversation with Eco-Orbit Initiatives.</p></div><div className="involve-actions"><a href="#contact" className="btn btn-light">Partner with us <Arrow/></a><a href="#contact" className="light-link">Bring GGSP to your school →</a></div></div>
      </section>

      <section className="faq-section section-pad">
        <div className="container faq-grid"><div><SectionTag>Questions & answers</SectionTag><h2>Let’s clear a few <em>things up.</em></h2><p>Want to know more about the programme? Start here, or get in touch with the team.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={faqOpen===i?'faq-item faq-active':'faq-item'} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)} aria-expanded={faqOpen===i}><span>{q}</span><b>{faqOpen===i?'−':'+'}</b></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></div>
      </section>

      <section className="contact-section section-pad" id="contact"><div className="container contact-grid"><div><SectionTag>Start a conversation</SectionTag><h2>Let’s make sustainability <em>a shared journey.</em></h2><p>Interested in school participation, programme details or potential partnerships? Send an enquiry to the Eco-Orbit Initiatives team.</p><div className="contact-location"><span>⌖</span><div><b>Gorakhpur, Uttar Pradesh</b><small>India</small></div></div></div><div className="contact-panel"><h3>How can we work together?</h3><p>Use the email link below to share your school or organisation details and the kind of collaboration you have in mind.</p><a className="btn btn-primary btn-wide" href="mailto:hello@eco-orbit.in?subject=Enquiry%20for%20Eco-Orbit%20Initiatives">Email Eco-Orbit <Arrow/></a><small className="contact-note">Email address shown is a proposed placeholder. Please confirm the official contact email before publishing.</small></div></div></section>
    </main>
    <footer className="footer"><div className="container footer-main"><a className="brand brand-footer" href="#home"><BrandMark small/><span><b>ECO-ORBIT</b><small>INITIATIVES</small></span></a><p>Towards a circular and sustainable tomorrow.</p><div className="footer-links"><a href="#about">About</a><a href="#ggsp">GGSP</a><a href="#recognition">Recognition</a><a href="#contact">Contact</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Eco-Orbit Initiatives. All rights reserved.</span><span>Gorakhpur, Uttar Pradesh, India</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);

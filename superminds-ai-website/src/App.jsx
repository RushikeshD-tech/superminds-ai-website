import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Menu, X, Workflow, Bot, Code2, Database,
  BarChart3, PlugZap, ShieldCheck, Sparkles, Check, ChevronDown,
  Mail, Phone, MapPin, Linkedin, Instagram, Github, Send, Zap,
  Layers3, MessagesSquare, Settings2
} from "lucide-react";

const services = [
  { icon: Workflow, title: "AI Workflow Automation", text: "Connect your tools, reduce repetitive tasks and keep everyday business processes moving." },
  { icon: Bot, title: "AI Agents & Assistants", text: "Build practical AI assistants that help teams find information and handle routine requests." },
  { icon: Code2, title: "Custom Software Development", text: "Create web applications and digital tools shaped around the way your business works." },
  { icon: Database, title: "CRM & Business Systems", text: "Bring customer, operations and business data into clearer, more connected workflows." },
  { icon: BarChart3, title: "Data & Business Intelligence", text: "Turn scattered business information into useful dashboards, reports and insights." },
  { icon: PlugZap, title: "System Integration", text: "Help your existing applications share information and work together more effectively." }
];

const problems = [
  ["Fragmented tools", "Important information is spread across different apps and systems."],
  ["Manual workflows", "Teams spend valuable time repeating tasks that could be streamlined."],
  ["Limited visibility", "It is difficult to see what is happening across day-to-day operations."],
  ["Disconnected data", "Decisions become harder when business information lives in silos."]
];

const steps = [
  ["01", "Discovery conversation", "We learn about your goals, current tools and the challenges your team wants to solve."],
  ["02", "Solution blueprint", "We map a practical approach, agree on priorities and define what success should look like."],
  ["03", "Build & improve", "We develop, test and refine the solution with your feedback, then plan the next improvements."]
];

const faqs = [
  ["What kind of businesses do you work with?", "We work with businesses looking to improve operations through AI, automation, software and connected systems. The right approach depends on your goals and existing setup."],
  ["Do I need to replace my current software?", "Not necessarily. We first look at the tools you already use and identify where integration or automation can help. Replacing systems is considered only when it makes sense."],
  ["Can you build a solution specifically for my business?", "Yes. Our approach is to understand your workflow and shape the solution around your business requirements, rather than force a one-size-fits-all product."],
  ["How do we get started?", "Start with a conversation about the problem you want to solve. We can then discuss possible approaches, scope and next steps."]
];

function Logo({ light = false }) {
  return <a className={`logo ${light ? "logo-light" : ""}`} href="#home" aria-label="SuperMinds AI Solutions home">
    <span className="logo-mark">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 5v5m-5.5 2.5 4.2-2m6.8 2-4.2-2m-5 7 3.7-4.5m5.5 4.5-3.7-4.5" stroke="#a99dff" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="4.5" r="2" fill="#c5bdff" />
        <circle cx="5.5" cy="12.5" r="2" fill="#c5bdff" />
        <circle cx="18.5" cy="12.5" r="2" fill="#c5bdff" />
        <circle cx="7" cy="19.5" r="2" fill="#c5bdff" />
        <circle cx="17" cy="19.5" r="2" fill="#c5bdff" />
        <circle cx="12" cy="11.5" r="2.3" fill="#fff" />
      </svg>
    </span>
    <span className="logo-copy">SuperMinds<span>AI SOLUTIONS</span></span>
  </a>;
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return <div className={`section-heading ${centered ? "center" : ""}`}>
    <div className="eyebrow"><span></span>{eyebrow}</div>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [formState, setFormState] = useState("idle");

  const closeMenu = () => setMenuOpen(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    setFormState("demo");
  };

  return <div id="home">
    <div className="announcement"><Sparkles size={14}/> Practical AI. Thoughtful automation. Better ways to work.</div>
    <header className="site-header">
      <div className="container nav-wrap">
        <Logo />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav-open" : ""}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#work" onClick={closeMenu}>Solutions</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero section-pad">
        <div className="hero-glow glow-one"></div><div className="hero-glow glow-two"></div>
        <div className="container hero-grid">
          <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
            <div className="eyebrow"><span></span> INTELLIGENT SOLUTIONS FOR REAL BUSINESS</div>
            <h1>Make work flow <em>smarter</em> with AI.</h1>
            <p className="hero-lead">We help businesses simplify operations, connect their systems and unlock new possibilities with AI, automation and custom technology.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Book a discovery call <ArrowUpRight size={18}/></a>
              <a className="text-link" href="#services">Explore what we do <ArrowRight size={17}/></a>
            </div>
            <div className="hero-note"><span className="note-dot"></span> Built around your business. Designed to grow with you.</div>
          </motion.div>
          <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.15}}>
            <div className="visual-orbit orbit-a"></div><div className="visual-orbit orbit-b"></div>
            <div className="visual-core"><div className="core-icon"><Sparkles size={34}/></div><strong>SuperMinds</strong><small>INTELLIGENCE IN ACTION</small></div>
            <div className="float-card card-automation"><span className="mini-icon purple"><Workflow size={17}/></span><div><b>Smart workflows</b><small>Less manual effort</small></div><Check size={16} className="check-icon"/></div>
            <div className="float-card card-agent"><span className="mini-icon blue"><Bot size={17}/></span><div><b>AI assistant</b><small>Answers, insights, action</small></div></div>
            <div className="float-card card-data"><span className="mini-icon mint"><Database size={17}/></span><div><b>Connected systems</b><small>Information in sync</small></div></div>
            <div className="visual-caption"><span></span> People + process + technology</div>
          </motion.div>
        </div>
        <div className="container hero-bottom"><span>AI THAT FITS THE WAY YOU WORK</span><div className="bottom-line"></div><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner"><span>ONE PARTNER FOR YOUR DIGITAL PROGRESS</span><div><b>AI</b> Automation</div><div><b>01</b> Custom software</div><div><b>↗</b> Connected systems</div><div><b>◎</b> Business insights</div></div>
      </section>

      <section className="section-pad problem-section" id="about">
        <div className="container">
          <SectionHeading eyebrow="THE EVERYDAY CHALLENGE" title={<>Your tools should work together.<br/><em>Your team should move forward.</em></>} description="Growth gets harder when processes are disconnected. We help bring the pieces together so your people can focus on meaningful work." centered/>
          <div className="problem-grid">{problems.map(([title,text],i)=><motion.article className="problem-card" key={title} whileHover={{y:-5}}><div className="problem-number">0{i+1}</div><div className="problem-symbol">{[<Layers3/>,<Settings2/>,<BarChart3/>,<Database/>][i]}</div><h3>{title}</h3><p>{text}</p></motion.article>)}</div>
        </div>
      </section>

      <section className="section-pad services-section" id="services">
        <div className="container">
          <div className="split-heading"><SectionHeading eyebrow="WHAT WE DO" title={<>Technology that moves<br/><em>your business forward.</em></>}/><p className="split-intro">From a focused automation to a complete business application, we bring practical thinking and the right technology to every challenge.</p></div>
          <div className="services-grid">{services.map((service,i)=>{const Icon=service.icon;return <motion.article className="service-card" key={service.title} whileHover={{y:-6}} transition={{duration:.2}}><div className="service-top"><div className="service-icon"><Icon size={22}/></div><span>0{i+1}</span></div><h3>{service.title}</h3><p>{service.text}</p><a href="#contact" aria-label={`Discuss ${service.title}`}><ArrowUpRight size={19}/></a></motion.article>})}</div>
        </div>
      </section>

      <section className="section-pad feature-section">
        <div className="container feature-grid">
          <div className="feature-art">
            <div className="feature-window"><div className="window-bar"><i></i><i></i><i></i><span>workflow_overview</span></div><div className="workflow-canvas"><div className="flow-node"><span className="node-icon"><Mail size={17}/></span><b>New request</b><small>Input received</small></div><div className="flow-connector"><span></span></div><div className="flow-node highlighted"><span className="node-icon"><Bot size={17}/></span><b>AI processing</b><small>Understand & route</small></div><div className="flow-connector"><span></span></div><div className="flow-node"><span className="node-icon"><Check size={17}/></span><b>Action complete</b><small>Team notified</small></div></div><div className="window-status"><span></span> Workflow ready <small>Illustrative concept</small></div></div>
            <div className="feature-sticker"><Zap size={17}/> Less busywork.<br/><b>More momentum.</b></div>
          </div>
          <div className="feature-copy"><div className="eyebrow"><span></span> A BETTER WAY TO WORK</div><h2>Scale without<br/><em>the chaos.</em></h2><p>Good technology should make work feel simpler, not more complicated. We focus on solutions that fit your processes, support your people and adapt as your business evolves.</p><ul><li><Check/> Start with the problem, not the technology</li><li><Check/> Build around your existing workflows</li><li><Check/> Keep solutions practical and scalable</li></ul><a className="button button-dark" href="#approach">Discover our approach <ArrowRight size={17}/></a></div>
        </div>
      </section>

      <section className="section-pad approach-section" id="approach">
        <div className="container">
          <SectionHeading eyebrow="HOW WE WORK" title={<>A clear path from idea<br/><em>to impact.</em></>} description="A collaborative, straightforward process that keeps your business goals at the centre." centered/>
          <div className="steps-grid">{steps.map(([num,title,text],i)=><article className="step-card" key={num}><div className="step-top"><span>{num}</span><div className="step-icon">{[<MessagesSquare/>,<Layers3/>,<Zap/>][i]}</div></div><h3>{title}</h3><p>{text}</p>{i!==2&&<div className="step-arrow"><ArrowRight/></div>}</article>)}</div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-inner"><div><span className="eyebrow light-eyebrow"><span></span> OUR COMMITMENT</span><h2>Built on clarity.<br/><em>Focused on outcomes.</em></h2></div><div className="stat"><b>01</b><span>Business-first<br/>thinking</span></div><div className="stat"><b>02</b><span>Purposeful<br/>technology</span></div><div className="stat"><b>∞</b><span>Room to<br/>keep improving</span></div></div>
      </section>

      <section className="section-pad work-section" id="work">
        <div className="container">
          <div className="split-heading"><SectionHeading eyebrow="POSSIBILITIES" title={<>Ideas made useful.<br/><em>Solutions made real.</em></>}/><p className="split-intro">Explore examples of the kinds of business challenges we can help address. Each engagement starts with your goals and requirements.</p></div>
          <div className="work-grid">
            <article className="work-card work-large"><div className="work-art dashboard-art"><div className="dash-top"><span>Operations overview</span><span className="dash-pill">LIVE CONCEPT</span></div><div className="dash-metrics"><div><small>Tasks completed</small><b>1,284</b><i>↗ 12.8%</i></div><div><small>Open requests</small><b>28</b><i>↘ 8.2%</i></div></div><div className="chart-bars">{[35,55,42,70,52,84,63,94,71,88,58,76].map((h,i)=><span style={{height:`${h}%`}} key={i}></span>)}</div></div><div className="work-copy"><span>01 / BUSINESS OPERATIONS</span><h3>Operational dashboards & decision support</h3><p>Bring key information into one clearer view to support everyday decisions.</p></div></article>
            <article className="work-card"><div className="work-art crm-art"><div className="crm-header"><span>Customer workspace</span><span>•••</span></div><div className="crm-row"><i></i><div><b>New enquiry</b><small>Website form · Just now</small></div><span>New</span></div><div className="crm-row"><i></i><div><b>Follow-up reminder</b><small>Sales team · Today</small></div><span>Open</span></div><div className="crm-row"><i></i><div><b>Customer update</b><small>Support · 10:42 AM</small></div><span>Done</span></div></div><div className="work-copy"><span>02 / CONNECTED WORKFLOWS</span><h3>CRM & workflow automation</h3><p>Make customer processes easier to manage and follow up.</p></div></article>
            <article className="work-card"><div className="work-art assistant-art"><div className="assistant-bubble"><Sparkles/><span>How can I help your team today?</span></div><div className="assistant-input">Ask your business assistant... <ArrowUpRight size={15}/></div><div className="assistant-tags"><span>Find information</span><span>Summarise</span><span>Take action</span></div></div><div className="work-copy"><span>03 / AI ENABLEMENT</span><h3>AI assistants for everyday work</h3><p>Make useful knowledge and routine support easier to access.</p></div></article>
          </div>
          <p className="concept-note">The visuals above are illustrative concepts, not claims of completed client projects.</p>
        </div>
      </section>

      <section className="section-pad faq-section">
        <div className="container faq-grid"><div><SectionHeading eyebrow="GOOD TO KNOW" title={<>A few things<br/><em>you may be wondering.</em></>}/><p className="faq-side-text">Have a question that isn't covered here? Tell us what you're working on and we'll be happy to discuss it.</p><a className="text-link" href="#contact">Ask us a question <ArrowRight size={17}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${openFaq===i?"faq-open":""}`} key={q}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)}><span>{q}</span><ChevronDown size={19}/></button>{openFaq===i&&<p>{a}</p>}</div>)}</div></div>
      </section>

      <section className="contact-cta"><div className="container cta-inner"><div><div className="eyebrow light-eyebrow"><span></span> YOUR NEXT STEP STARTS HERE</div><h2>Ready to make work<br/><em>work better?</em></h2><p>Let's explore what AI and thoughtful automation could do for your business.</p></div><a className="button button-white" href="#contact">Start a conversation <ArrowUpRight size={18}/></a><div className="cta-orb"></div></div></section>

      <section className="section-pad contact-section" id="contact">
        <div className="container contact-grid"><div className="contact-copy"><SectionHeading eyebrow="GET IN TOUCH" title={<>So, let's build<br/><em>something smarter.</em></>}/><p>Share a little about your business and the challenge you'd like to solve. We'll take it from there.</p><div className="contact-detail"><span><Mail/></span><div><small>EMAIL</small><b>Add your business email</b></div></div><div className="contact-detail"><span><MapPin/></span><div><small>LOCATION</small><b>Pune, Maharashtra, India</b></div></div></div>
          <form className="contact-form" onSubmit={handleSubmit}><div className="form-heading"><h3>Tell us about your project</h3><p>Fields marked with * are required.</p></div><div className="form-row"><label>First name *<input required name="firstName" placeholder="Your first name"/></label><label>Last name<input name="lastName" placeholder="Your last name"/></label></div><label>Work email *<input required type="email" name="email" placeholder="you@company.com"/></label><label>What would you like help with? *<select required defaultValue=""><option value="" disabled>Select a service</option><option>AI workflow automation</option><option>AI agents & assistants</option><option>Custom software development</option><option>CRM & business systems</option><option>Data & business intelligence</option><option>System integration</option><option>Not sure yet</option></select></label><label>Tell us a little about your project<textarea required rows="4" placeholder="What would you like to improve or build?"></textarea></label><button className="button button-primary submit-button" type="submit">Prepare enquiry <Send size={16}/></button>{formState==="demo"&&<p className="form-notice">This is the frontend demonstration form. It does not send your details yet. A form service or backend will be connected before launch.</p>}</form>
        </div>
      </section>
    </main>

    <footer className="site-footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Logo light/><p>Helping businesses work smarter through AI, automation and thoughtful technology.</p><div className="socials"><a href="#contact" aria-label="LinkedIn"><Linkedin/></a><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="GitHub"><Github/></a></div></div><div className="footer-links"><div><b>EXPLORE</b><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#work">Solutions</a></div><div><b>SERVICES</b><a href="#services">AI Automation</a><a href="#services">AI Agents</a><a href="#services">Custom Software</a><a href="#services">System Integration</a></div><div><b>GET IN TOUCH</b><a href="#contact">Start a conversation</a><a href="#contact">Book a discovery call</a><span>Pune, Maharashtra, India</span></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SuperMinds AI Solutions. All rights reserved.</span><span>Built for a smarter way to work.</span></div></div></footer>
  </div>;
}

export default App;

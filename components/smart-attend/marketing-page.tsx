'use client'

import Link from 'next/link'
import { Activity, ArrowRight, BellRing, ChartNoAxesCombined, Check, ClipboardCheck, Menu, ShieldCheck, Users, X } from 'lucide-react'
import { useState } from 'react'

const highlights = [
  { icon: ClipboardCheck, title: 'Attendance, without the paper chase', detail: 'Take a register in seconds, record arrivals at the gate, and keep every class in sync.' },
  { icon: BellRing, title: 'Families stay in the loop', detail: 'Give parents a clear view of attendance, arrival updates, and absence notes.' },
  { icon: ChartNoAxesCombined, title: 'See patterns early', detail: 'Turn daily records into useful school-wide and classroom attendance insights.' },
]

export function MarketingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <main className="marketing-page">
      <header className="marketing-header">
        <Link href="/" className="marketing-brand" aria-label="SmartAttend home"><span className="marketing-mark"><Activity size={19} /></span>smart<span>attend</span></Link>
        <button className="marketing-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={`marketing-nav ${menuOpen ? 'marketing-nav-open' : ''}`} aria-label="Main navigation">
          <a href="#platform" onClick={() => setMenuOpen(false)}>Platform</a><a href="#for-schools" onClick={() => setMenuOpen(false)}>For schools</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <Link href="/login" className="marketing-login">Log in</Link><Link href="/register" className="marketing-cta">Get started <ArrowRight size={15} /></Link>
        </nav>
      </header>

      <section className="marketing-hero" id="platform">
        <div className="hero-copy">
          <span className="marketing-eyebrow"><i /> SCHOOL ATTENDANCE, REIMAGINED</span>
          <h1>Every school day,<br /><em>accounted for.</em></h1>
          <p>One thoughtful place to manage attendance, support students, and keep school communities connected.</p>
          <div className="hero-actions"><Link href="/register" className="marketing-cta marketing-cta-large">Start with your school <ArrowRight size={17} /></Link><Link href="/login" className="hero-secondary">Explore the platform</Link></div>
          <div className="hero-proof"><span className="proof-avatars"><b>AM</b><b>DM</b><b>NJ</b></span><span>Made for the people<br />who make schools work</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of the SmartAttend school attendance dashboard">
          <div className="art-topline"><span><i /> Greenfield Primary</span><small>DEMO WORKSPACE</small></div>
          <div className="art-greeting"><small>FRIDAY, DECEMBER 19</small><strong>A clear view of today.</strong></div>
          <div className="art-metrics"><div><small>Present today</small><strong>1,142 <i>↑ 2.4%</i></strong><span>of 1,248 students</span></div><div><small>Attendance rate</small><strong>91.5%</strong><span>across the school</span></div></div>
          <div className="art-chart"><div className="art-chart-head"><span>Weekly attendance</span><small>THIS TERM</small></div><div className="art-bars" aria-hidden="true">{[42,61,54,70,58,77,63,84,73,91,69,82,65,88,76,94,73,86,71,90,78,96,81,88].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div><div className="art-days"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span></div></div>
          <div className="art-activity"><span className="activity-check"><Check size={15} /></span><span><strong>Amina checked in</strong><small>Main entrance · Grade 5</small></span><time>07:42</time></div>
        </div>
      </section>

      <section className="marketing-ribbon" id="for-schools"><span><ShieldCheck size={17} /> BUILT AROUND YOUR SCHOOL</span><span>Student arrival</span><span>Class registers</span><span>Family connection</span><span>Useful reporting</span></section>
      <section className="marketing-features" id="about"><div className="features-intro"><span className="marketing-eyebrow">A BETTER SCHOOL DAY STARTS HERE</span><h2>Less time tracking.<br /><em>More time teaching.</em></h2><p>Attendance data matters most when it helps people take the next right step. SmartAttend brings the everyday work together in one calm, connected workspace.</p><Link href="/register" className="feature-link">See what your school can do <ArrowRight size={15} /></Link></div><div className="feature-list">{highlights.map(({ icon: Icon, title, detail }) => <article className="feature-item" key={title}><span><Icon size={19} /></span><div><h3>{title}</h3><p>{detail}</p></div><ArrowRight className="feature-arrow" size={16} /></article>)}</div></section>
      <footer className="marketing-footer"><Link href="/" className="marketing-brand"><span className="marketing-mark"><Activity size={17} /></span>smart<span>attend</span></Link><span>Attendance that helps every student show up.</span><Link href="/login">Sign in to your workspace <ArrowRight size={14} /></Link></footer>
    </main>
  )
}

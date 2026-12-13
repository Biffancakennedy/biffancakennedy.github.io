import { useEffect } from 'react'
import {
  ArrowDownToLine, ArrowRight, ArrowUpRight, Award, BarChart3, BookOpen, Code2, Database, GraduationCap,
  Mail, MapPin, Plus, Sheet, Workflow,
} from 'lucide-react'
import { achievements, certifications, education, profile, skills } from '../data/profile'
import { experience } from '../data/experience'
import { SectionHeading, SocialLinks } from '../components/Site'
import { Projects } from '../components/Projects'

export function Home() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.animate([{ transform: 'translateY(8px)' }, { transform: 'translateY(0)' }], { duration: 320, easing: 'ease-out' })
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.45 })
    document.querySelectorAll('.section-heading').forEach(heading => observer.observe(heading))
    return () => observer.disconnect()
  }, [])

  return <main id="main">
    <section className="hero" id="home" aria-labelledby="hero-name">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span /> Professional portfolio</p>
          <h1 id="hero-name">Biffanca Allya<br className="hero-break" /> Kenedy<span aria-hidden="true">.</span></h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="hero-deck">{profile.introduction}</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-light">Explore my work <ArrowRight size={18} /></a>
            {profile.resume && <a className="button button-outline" href={profile.resume}><ArrowDownToLine size={18} /> View resume</a>}
          </div>
          <SocialLinks />
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="visual-frame">
            <div className="visual-circle circle-outer" /><div className="visual-circle circle-inner" />
            <div className="visual-axis axis-x" /><div className="visual-axis axis-y" />
            <div className="visual-corner corner-tl" /><div className="visual-corner corner-tr" /><div className="visual-corner corner-bl" /><div className="visual-corner corner-br" />
            <div className="visual-dot dot-top" /><div className="visual-dot dot-bottom" />
            <span className="hero-monogram">BK<span>.</span></span>
          </div>
        </div>
      </div>
    </section>
    <section className="achievement-strip" aria-label="Career highlights">
      <dl className="wrap achievement-grid">
        {achievements.map(item => <div key={item.label}>
          <dt>{item.label}</dt><dd className="achievement-value">{item.value}</dd><dd className="achievement-context">{item.context}</dd>
        </div>)}
      </dl>
    </section>
    <section id="about" className="section about-section">
      <div className="wrap about-grid">
        <div>
          <SectionHeading eyebrow="About" title="Analytics for better business decisions" />
          <div className="about-copy">{profile.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
          <p className="location"><MapPin size={17} aria-hidden="true" /> {profile.location}</p>
        </div>
        <img
          className="about-portrait"
          src="/images/biffanca-profile.png"
          alt={`Portrait of ${profile.name}`}
          width={776}
          height={1080}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
    <section id="experience" className="section experience-section">
      <div className="wrap experience-grid">
        <SectionHeading eyebrow="Career" title="Professional experience" description="Growth operations, business intelligence, and hands-on analytics mentoring." />
        <ol className="timeline">
          {experience.map(role => <li key={role.title} className={role.current ? 'timeline-current' : ''}>
            <div className="timeline-item">
              <div className="role-top"><span>{role.organization}</span>{role.current && <span className="current">Current</span>}</div>
              <h3>{role.title}</h3>
              {(role.program || role.period) && <p className="role-period">{[role.program, role.period].filter(Boolean).join(' · ')}</p>}
              <p className="role-summary">{role.summary}</p>
              {role.details.length > 0 && <details>
                <summary><Plus size={15} aria-hidden="true" /> Responsibilities and achievements<span className="sr-only"> for {role.title}</span></summary>
                <ul>{role.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              </details>}
              <ul className="tags">{role.capabilities.map(capability => <li key={capability}>{capability}</li>)}</ul>
            </div>
          </li>)}
        </ol>
      </div>
    </section>
    <Projects />
    <section id="skills" className="section skills-section">
      <div className="wrap">
        <SectionHeading eyebrow="Capabilities" title="Technical skills" />
        <div className="skills-grid">
          {skills.map((group, index) => {
            const Icon = [BarChart3, Code2, Database, Sheet, Workflow, BookOpen][index] ?? BarChart3
            return <article className="skill-group" key={group.title}>
              <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
              <h3>{group.title}</h3>
              <ul className="tags">{group.items.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </article>
          })}
        </div>
      </div>
    </section>
    <section id="education" className="section credentials-section">
      <div className="wrap credentials-grid">
        <div>
          <SectionHeading eyebrow="Academic background" title="Education" />
          {education.map(item => <article className="credential" key={item.title}>
            <GraduationCap size={23} aria-hidden="true" />
            <div><h3>{item.title}</h3><p>{item.institution}</p><p className="credential-meta">{item.date} · {item.score}</p><p>{item.description}</p></div>
          </article>)}
        </div>
        <div id="certifications">
          <SectionHeading eyebrow="Professional development" title="Certifications" />
          {certifications.map(item => <article className="credential" key={item.title}>
            <Award size={23} aria-hidden="true" />
            <div><h3>{item.url ? <a href={item.url}>{item.title} <ArrowUpRight size={15} /></a> : item.title}</h3><p>{[item.issuer, item.date].filter(Boolean).join(' · ')}</p></div>
          </article>)}
        </div>
      </div>
    </section>
    <section id="contact" className="contact-section">
      <div className="wrap contact-grid">
        <SectionHeading eyebrow="Contact" title="Let’s connect" description="I’m happy to talk about data analytics, growth operations, and mentoring." />
        <div className="contact-actions">
          <a href={profile.linkedin} className="button button-light">Connect on LinkedIn <ArrowUpRight size={18} /></a>
          <a href={profile.github} className="button button-outline">View GitHub <ArrowUpRight size={18} /></a>
          {profile.email && <a href={'mailto:' + profile.email} className="button button-outline">Email me <Mail size={18} /></a>}
        </div>
      </div>
    </section>
  </main>
}

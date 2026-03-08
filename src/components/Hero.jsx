import { useEffect, useRef } from 'react'
import s from './Hero.module.css'
import { profile } from '../data'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const children = el.querySelectorAll('[data-reveal]')
    children.forEach((child, i) => {
      child.style.opacity = '0'
      child.style.transform = 'translateY(28px)'
      setTimeout(() => {
        child.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
        child.style.opacity = '1'
        child.style.transform = 'translateY(0)'
      }, 150 + i * 120)
    })
  }, [])

  return (
    <section id="hero" className={s.hero} ref={heroRef}>
      {/* Background */}
      <div className={s.bgGradient} />
      <div className={s.bgGrid} />
      <div className={s.bgOrb1} />
      <div className={s.bgOrb2} />

      <div className={s.inner}>
        {/* Status badge */}
        <div className={s.badge} data-reveal>
          <span className={s.badgePulse} />
          <span>{profile.status}</span>
          <span className={s.badgeSep}>·</span>
          <span className={s.badgeLoc}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
            {profile.location}
          </span>
        </div>

        {/* Headline */}
        <h1 className={s.headline} data-reveal>
          <span className={s.nameRow}>
            <span className={s.name}>{profile.name}</span>
          </span>
          <span className={s.titleRow}>
            <span className={s.titleWord}>Backend</span>
            <span className={s.titleAccent}> Engineer</span>
          </span>
        </h1>

        {/* Tagline */}
        <p className={s.tagline} data-reveal>{profile.tagline}</p>

        {/* Elevator pitch */}
        <p className={s.elevator} data-reveal>{profile.elevator}</p>

        {/* Impact stats */}
        <div className={s.stats} data-reveal>
          {profile.impact.map((item, i) => (
            <div key={i} className={s.stat}>
              <span className={s.statVal}>{item.value}</span>
              <span className={s.statLabel}>{item.label}</span>
              <span className={s.statDetail}>{item.detail}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className={s.actions} data-reveal>
          <a href="#projects" className={s.btnPrimary} data-hover>
            View My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a href="#contact" className={s.btnGhost} data-hover>
            Get in Touch
          </a>
          <a href="mailto:starvin048@gmail.com" className={s.btnIcon} title="Email" data-hover>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </a>
        </div>

        {/* Tech stack pills */}
        <div className={s.stack} data-reveal>
          <span className={s.stackLabel}>Core Stack</span>
          {['.NET Core', 'C#', 'PostgreSQL', 'MongoDB', 'Redis', 'Azure', 'Docker'].map(t => (
            <span key={t} className={s.pill}>{t}</span>
          ))}
        </div>
      </div>

      {/* Right visual — floating card */}
      <div className={s.visual} data-reveal>
        <div className={s.card}>
          <div className={s.cardHeader}>
            <div className={s.dots}>
              <span style={{background:'#ff5f57'}} /><span style={{background:'#ffbd2e'}} /><span style={{background:'#28c840'}} />
            </div>
            <span className={s.cardFile}>system.cs</span>
          </div>
          <pre className={s.codeContent}>{`<span class="kw">public class</span> <span class="cn">StarvinA</span>
{
  <span class="kw">public string</span> Role =
    <span class="str">"Backend Engineer"</span>;

  <span class="kw">public string</span>[] Strengths =
  {
    <span class="str">"System Design"</span>,
    <span class="str">"API Architecture"</span>,
    <span class="str">"Performance Tuning"</span>,
    <span class="str">"Clean Code"</span>
  };

  <span class="kw">public async</span> Task Build(
    <span class="cn">Solution</span> problem)
  {
    <span class="kw">return await</span> problem
      .Design()
      .Implement()
      .OptimizeAsync();
  }
}`}</pre>
          <div className={s.cardFooter}>
            <span className={s.runDot} />
            <span className={s.runText}>Running in production</span>
          </div>
        </div>

        <div className={s.floatBadge1}>
          <span className={s.fbIcon}>⚡</span>
          <div>
            <div className={s.fbTitle}>12× Faster</div>
            <div className={s.fbSub}>Dealer mapping pipeline</div>
          </div>
        </div>

        <div className={s.floatBadge2}>
          <span className={s.fbIcon}>🛡</span>
          <div>
            <div className={s.fbTitle}>Zero Downtime</div>
            <div className={s.fbSub}>CI/CD deployment</div>
          </div>
        </div>
      </div>

      <a href="#about" className={s.scrollHint}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
      </a>
    </section>
  )
}

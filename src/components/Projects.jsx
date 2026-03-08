import { useState } from 'react'
import s from './Projects.module.css'
import { projects } from '../data'

const themeMap = {
  indigo: { accent: 'var(--violet)', light: 'var(--violet)', dim: 'var(--violet-light)', border: 'var(--violet-border)', grad: 'linear-gradient(135deg, rgba(91,61,245,0.04), transparent)' },
  amber:  { accent: 'var(--amber)',  light: 'var(--amber)',  dim: 'var(--amber-light)',  border: 'var(--amber-border)',  grad: 'linear-gradient(135deg, rgba(224,123,18,0.04), transparent)' },
  cyan:   { accent: 'var(--teal)',   light: 'var(--teal)',   dim: 'var(--teal-light)',   border: 'var(--teal-border)',   grad: 'linear-gradient(135deg, rgba(13,158,138,0.04), transparent)' },
}

const statusColors = {
  Live:       { bg:'rgba(22,163,74,0.08)',  border:'rgba(22,163,74,0.2)',    text:'#16a34a' },
  Production: { bg:'var(--violet-light)',    border:'var(--violet-border)',   text:'var(--violet)' },
  Delivered:  { bg:'var(--bg-soft)',         border:'var(--border-dark)',     text:'var(--text-400)' },
}

export default function Projects() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section id="projects" className={s.section}>
      <div className={s.container}>
        <div className={s.header}>
          <span className={s.eyebrow}>Featured Projects</span>
          <h2 className={s.heading}>Real products,<br />real impact.</h2>
          <p className={s.sub}>Every project solved a concrete business problem. Here's the problem, my solution, and what it meant.</p>
        </div>

        <div className={s.grid}>
          {projects.map((proj, i) => {
            const theme = themeMap[proj.theme]
            const sc = statusColors[proj.status]
            const isExp = expanded === i

            return (
              <div
                key={i}
                className={`${s.card} ${isExp ? s.expanded : ''}`}
                style={{ '--card-grad': theme.grad, '--card-accent': theme.accent, '--card-text': theme.light, '--card-bg': theme.dim, '--card-border': theme.border }}
              >
                {/* Top meta */}
                <div className={s.cardTop}>
                  <div className={s.cardNum}>{String(i+1).padStart(2,'0')}</div>
                  <div className={s.cardMeta}>
                    <span className={s.client}>{proj.client}</span>
                    <span className={s.period}>{proj.period}</span>
                  </div>
                  <span className={s.status} style={{ background: sc.bg, borderColor: sc.border, color: sc.text }}>
                    {proj.status}
                  </span>
                </div>

                {/* Main */}
                <h3 className={s.name}>{proj.name}</h3>
                <p className={s.tagline}>{proj.tagline}</p>

                {/* Problem/Solution */}
                <div className={s.psGrid}>
                  <div className={s.psBox}>
                    <span className={s.psLabel}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      Problem
                    </span>
                    <p className={s.psText}>{proj.problem}</p>
                  </div>
                  <div className={s.psBox}>
                    <span className={s.psLabel}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                      Solution
                    </span>
                    <p className={s.psText}>{proj.solution}</p>
                  </div>
                </div>

                {/* Highlights */}
                <ul className={s.highlights}>
                  {proj.highlights.map((h, j) => (
                    <li key={j} className={s.hl}>
                      <span className={s.hlDot} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Footer */}
                <div className={s.cardFoot}>
                  <div className={s.techRow}>
                    {proj.tech.map(t => (
                      <span key={t} className={s.tech}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

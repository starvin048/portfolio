import { useState } from 'react'
import s from './Experience.module.css'
import { experience } from '../data'

const themeMap = {
  indigo: { accent: 'var(--violet)',  light: 'var(--violet)',  dim: 'var(--violet-light)', border: 'var(--violet-border)' },
  amber:  { accent: 'var(--amber)',   light: 'var(--amber)',   dim: 'var(--amber-light)',  border: 'var(--amber-border)'  },
}

export default function Experience() {
  const [active, setActive] = useState(0)
  const exp = experience[active]
  const theme = themeMap[exp.theme]

  return (
    <section id="experience" className={s.section}>
      <div className={s.container}>
        <div className={s.header}>
          <span className={s.eyebrow}>Work Experience</span>
          <h2 className={s.heading}>Where I've built things<br />that matter.</h2>
        </div>

        <div className={s.layout}>
          {/* Sidebar */}
          <div className={s.sidebar}>
            {experience.map((e, i) => (
              <button
                key={i}
                className={`${s.tab} ${active === i ? s.activeTab : ''}`}
                onClick={() => setActive(i)}
                style={active === i ? { '--tab-accent': themeMap[e.theme].accent, '--tab-border': themeMap[e.theme].border } : {}}
              >
                <div className={s.tabLogo}>{e.logo}</div>
                <div className={s.tabInfo}>
                  <span className={s.tabCompany}>{e.company}</span>
                  <span className={s.tabRole}>{e.role}</span>
                  <span className={s.tabPeriod}>{e.duration}</span>
                </div>
                {e.current && <span className={s.liveBadge}>Now</span>}
              </button>
            ))}

            {/* Timeline decoration */}
            <div className={s.timelineNote}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
              4+ years of continuous growth
            </div>
          </div>

          {/* Panel */}
          <div className={s.panel} key={active}>
            {/* Header */}
            <div className={s.panelHead}>
              <div className={s.panelLogo} style={{ background: theme.dim, border: `1px solid ${theme.border}`, color: theme.light }}>
                {exp.logo}
              </div>
              <div className={s.panelMeta}>
                <h3 className={s.panelRole}>{exp.role}</h3>
                <p className={s.panelCompany}>
                  {exp.company}
                  <span className={s.panelSep}>·</span>
                  <span className={s.panelLoc}>{exp.location}</span>
                </p>
              </div>
              <div className={s.panelPeriod}>
                <span className={s.periodLabel}>{exp.period}</span>
                <span className={`${s.statusBadge} ${exp.current ? s.current : s.former}`}>
                  {exp.current ? '● Active' : '✓ Completed'}
                </span>
              </div>
            </div>

            {/* Context */}
            <div className={s.context} style={{ borderLeft: `3px solid ${theme.accent}` }}>
              <span className={s.contextLabel}>Context</span>
              <p className={s.contextText}>{exp.context}</p>
            </div>

            {/* Achievements */}
            <div className={s.achievements}>
              <span className={s.achieveLabel}>Key Contributions</span>
              <ul className={s.list}>
                {exp.achievements.map((a, i) => (
                  <li key={i} className={s.item}>
                    <div className={s.itemDot} style={{ background: theme.accent }} />
                    <div className={s.itemContent}>
                      {a.stat && <span className={s.itemStat} style={{ color: theme.light, background: theme.dim }}>{a.stat}</span>}
                      <span className={s.itemText}>{a.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

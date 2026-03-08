import s from './Skills.module.css'
import { skills } from '../data'

const colorMap = {
  indigo: { bg: 'var(--violet-light)', border: 'var(--violet-border)', text: 'var(--violet)', dot: 'var(--violet)' },
  amber:  { bg: 'var(--amber-light)',  border: 'var(--amber-border)',  text: 'var(--amber)',  dot: 'var(--amber)'  },
  cyan:   { bg: 'var(--teal-light)',   border: 'var(--teal-border)',   text: 'var(--teal)',   dot: 'var(--teal)'   },
}

export default function Skills() {
  return (
    <section id="skills" className={s.section}>
      <div className={s.container}>
        <div className={s.header}>
          <span className={s.eyebrow}>Technical Skills</span>
          <h2 className={s.heading}>Built for the backend.<br />Fluent across the stack.</h2>
          <p className={s.sub}>I pick tools based on what the problem needs — not habit. Here's what I've shipped with.</p>
        </div>

        <div className={s.grid}>
          {skills.map((skill, i) => {
            const c = colorMap[skill.color]
            return (
              <div key={i} className={s.card} data-hover>
                <div className={s.cardTop}>
                  <div className={s.icon} style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>
                    {skill.icon}
                  </div>
                  <h3 className={s.area}>{skill.area}</h3>
                </div>
                <p className={s.summary}>{skill.summary}</p>
                <div className={s.items}>
                  {skill.items.map(item => (
                    <span key={item} className={s.tag} style={{ borderColor: c.border, color: c.text, background: c.bg }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

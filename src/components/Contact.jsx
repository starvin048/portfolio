import s from './Contact.module.css'
import { profile, education } from '../data'

const channels = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    label: "Email", value: profile.email, href: `mailto:${profile.email}`, cta: "Send a message",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    label: "Phone", value: profile.phone, href: `tel:${profile.phone}`, cta: "Call me",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
    label: "LinkedIn", value: "Starvin A", href: profile.linkedin, cta: "Connect",
  },
]

export default function Contact() {
  return (
    <section id="contact" className={s.section}>
      <div className={s.inner}>
        <div className={s.cta}>
          <div className={s.ctaBg} />
          <span className={s.eyebrow}>Contact</span>
          <h2 className={s.heading}>Ready to build<br />something great?</h2>
          <p className={s.body}>
            I'm open to backend engineering roles, contract work, and technical consulting. 
            Whether you need a system designed from scratch or a legacy backend modernized — let's talk.
          </p>
          <div className={s.channels}>
            {channels.map((ch, i) => (
              <a key={i} href={ch.href} className={s.channel} target={ch.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" data-hover>
                <div className={s.channelIcon}>{ch.icon}</div>
                <div className={s.channelInfo}>
                  <span className={s.channelLabel}>{ch.label}</span>
                  <span className={s.channelValue}>{ch.value}</span>
                </div>
                <span className={s.channelCta}>
                  {ch.cta}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className={s.side}>
          {/* Education card */}
          <div className={s.eduCard}>
            <div className={s.eduHead}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              Education
            </div>
            <div className={s.eduBody}>
              <h4 className={s.eduDegree}>{education.degree}</h4>
              <p className={s.eduInst}>{education.institution} · {education.affiliation}</p>
              <p className={s.eduLoc}>{education.location}</p>
              <div className={s.eduMeta}>
                <span className={s.eduYear}>{education.period}</span>
                <span className={s.eduCgpa}>CGPA {education.cgpa}</span>
              </div>
              <p className={s.eduNote}>{education.note}</p>
            </div>
          </div>

          {/* What I'm looking for */}
          <div className={s.lookingCard}>
            <div className={s.lookHead}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              What I'm looking for
            </div>
            <ul className={s.lookList}>
              {[
                "Backend / fullstack .NET roles",
                "Remote or hybrid in Chennai",
                "Teams that value code quality",
                "Complex, high-scale problems",
              ].map((item, i) => (
                <li key={i} className={s.lookItem}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--violet)" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <footer className={s.footer}>
        <span>© {new Date().getFullYear()} Starvin A — Built with React + Vite</span>
        <span className={s.footerRight}>Chennai, India 🇮🇳</span>
      </footer>
    </section>
  )
}

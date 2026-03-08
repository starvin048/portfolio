import s from './About.module.css'

const pillars = [
  {
    icon: "🏗",
    title: "Systems Thinking",
    body: "I design backends for the long game — clean separation of concerns, predictable data flows, and architectures that onboard new engineers fast.",
  },
  {
    icon: "⚡",
    title: "Performance by Default",
    body: "From query indexing to async pipelines, I treat performance as a feature — not an afterthought. I've cut processing times by 12× in production.",
  },
  {
    icon: "🔧",
    title: "Full Ownership",
    body: "I've delivered projects end-to-end: from architecture decisions and database design to CI/CD setup and production monitoring.",
  },
]

export default function About() {
  return (
    <section id="about" className={s.section}>
      <div className={s.container}>
        <div className={s.layout}>
          <div className={s.left}>
            <span className={s.eyebrow}>About Me</span>
            <h2 className={s.heading}>More than a developer.<br />A system builder.</h2>
            <p className={s.body}>
              I started my career building internal tools and quickly moved into architecting the kind of backend systems enterprises depend on — centralized data platforms, field operations APIs, productivity tracking engines.
            </p>
            <p className={s.body}>
              What drives me is the challenge of making complex systems <em>simple to reason about</em>. Whether it's choosing between PostgreSQL and Neo4j for a hierarchical data problem, or designing an async pipeline that processes millions of records reliably, I enjoy the craft of getting it right.
            </p>
            <p className={s.body}>
              Currently at <strong>IntechHub Solutions</strong>, leading backend architecture for enterprise Function App workloads. Previously at <strong>Triton Tech Labs</strong> where I owned backend systems for NIPPON Paints across 4 products over 3 years.
            </p>
            <div className={s.facts}>
              <div className={s.fact}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Chennai, Tamil Nadu, India
              </div>
              <div className={s.fact}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                4+ Years in Enterprise Backend
              </div>
              <div className={s.fact}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                Open to Remote & Hybrid Roles
              </div>
            </div>
          </div>

          <div className={s.right}>
            {pillars.map((p, i) => (
              <div key={i} className={s.pillar} data-hover>
                <div className={s.pillarIcon}>{p.icon}</div>
                <div>
                  <h4 className={s.pillarTitle}>{p.title}</h4>
                  <p className={s.pillarBody}>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

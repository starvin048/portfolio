import { useState, useEffect } from "react";
import s from "./Nav.module.css";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`${s.nav} ${scrolled ? s.scrolled : ""}`}>
      <a href="#hero" className={s.brand}>
        <span className={s.brandMark}>S</span>
        {/* <span className={s.brandText}>
          Starvin<span className={s.brandDot}></span>
        </span> */}
      </a>

      <ul className={s.links}>
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className={s.link}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <a href="mailto:starvin048@gmail.com" className={s.cta} data-hover>
        <span>Hire Me</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </a>
    </nav>
  );
}

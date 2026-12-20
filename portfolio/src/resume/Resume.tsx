import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Printer,
  X,
} from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { LinkedinIcon } from '../components/BrandIcons'

import { skills, experience } from '../profile'

export default function Resume() {
  const [open, setOpen] = useState(false)

  // close the menu on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <header className="nav">
        <div className="container nav-inner">
          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
          <a className="brand" href="/">
            nidish.xyz

          </a>
          {open && (
            <div className="nav-scrim" aria-hidden="true" onClick={() => setOpen(false)} />
          )}
          <nav aria-label="Main navigation">
            <ul
              className={`nav-links${open ? ' open' : ''}`}
              onClick={() => setOpen(false)}
            >
              <li>
                <a href="/">
                  <ArrowLeft size={14} aria-hidden="true" /> desktop
                </a>
              </li>
              <li>
                <a href="/blog/">
                  <BookOpen size={14} aria-hidden="true" /> blog
                </a>
              </li>
              <li>
                <button className="btn-print" onClick={() => window.print()}>
                  <Printer size={14} aria-hidden="true" /> print
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="container resume">
        {/* ------------------------------ header ----------------------------- */}
        <section className="section resume-head">
          <h1 className="cmd">
            <span className="prompt">~$</span> cat resume.md
          </h1>
          <div className="panel">
            <h2 className="resume-name">
              Nidish G<span className="accent">.</span>
            </h2>
            <ul className="resume-links">
              <li>
                <a href="mailto:resume@nidish.xyz">
                  <Mail size={14} aria-hidden="true" /> resume@nidish.xyz
                </a>
              </li>
              <li>
                <a href="https://github.com/NidPlays" rel="noopener">
                  <SiGithub size={14} aria-hidden="true" /> NidPlays
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/nidish-g/" rel="noopener">
                  <LinkedinIcon size={14} /> nidish-g
                </a>
              </li>
              <li className="dim">
                <MapPin size={14} aria-hidden="true" /> Bengaluru, India
              </li>
            </ul>
            <p className="resume-profile">
              Software/Data Engineer with 2.5+ years of experience skilled in developing
              analytics solutions leveraging Python, SQL, AWS Redshift and Apache Airflow.
              Proven track record in developing data pipelines and integrating services via
              REST APIs. Passionate about driving technological innovation while enhancing
              security and privacy.
            </p>
          </div>
        </section>

        {/* ---------------------------- experience ---------------------------- */}
        <section className="section">
          <h2 className="cmd">
            <span className="prompt">~$</span> git log ./experience
          </h2>
          <div className="xp-list">
            {experience.map((xp) => (
              <article className="panel xp" key={xp.role}>
                <header className="xp-head">
                  <h3>
                    <Briefcase size={16} aria-hidden="true" /> {xp.role}
                  </h3>
                  <p className="xp-meta">
                    <span className="accent">{xp.org}</span>
                    <span className="dim">
                      {' '}
                      · {xp.period} · {xp.location}
                    </span>
                  </p>
                </header>
                <ul className="xp-points">
                  {xp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ------------------------------ skills ------------------------------ */}
        <section className="section">
          <h2 className="cmd">
            <span className="prompt">~$</span> ls ./skills
          </h2>
          <div className="panel">
            <ul className="tags resume-tags">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------ awards ------------------------------ */}
        <section className="section">
          <h2 className="cmd">
            <span className="prompt">~$</span> cat awards.txt
          </h2>
          <div className="panel xp">
            <h3>
              <Award size={16} aria-hidden="true" /> Rockstar Rookie Award, Q1 2024
            </h3>
            <p className="xp-meta">
              <span className="accent">Yara International</span>
              <span className="dim"> · 2024/05</span>
            </p>
          </div>
        </section>

        {/* ----------------------------- education ----------------------------- */}
        <section className="section">
          <h2 className="cmd">
            <span className="prompt">~$</span> cat education.txt
          </h2>
          <div className="panel xp">
            <h3>
              <GraduationCap size={16} aria-hidden="true" /> Information Science &
              Engineering
            </h3>
            <p className="xp-meta">
              <span className="accent">RNS Institute of Technology, VTU</span>
              <span className="dim"> · 2019/08 – 2023/07 · Bengaluru, India</span>
            </p>
          </div>
          <p className="dim resume-certs">
            # certificates:{' '}
            <a href="https://www.linkedin.com/in/nidish-g/" rel="noopener">
              see LinkedIn
            </a>
          </p>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>
            <span className="prompt">~$</span> echo "© {new Date().getFullYear()} Nidish ·{' '}
            <a href="/">portfolio</a> · <a href="/blog/">blog</a>"
          </p>
        </div>
      </footer>
    </>
  )
}

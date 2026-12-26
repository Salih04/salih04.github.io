import Link from "next/link";
import type { CSSProperties } from "react";
import {
  availability,
  certificates,
  education,
  experience,
  intro,
  languages,
  projects,
  skills,
  volunteering,
} from "@/content/profile";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/");

const fmt = new Intl.NumberFormat("en-US");

/** Delay for staggered reveals, as a CSS variable. */
const delay = (i: number) => ({ "--d": `${i * 70}ms` }) as CSSProperties;

function Letters({ text }: { text: string }) {
  return (
    <span className="letters" aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}

function SectionHead({ index, title }: { index: string; title: string }) {
  return (
    <h2 className="section__title" data-reveal>
      <span className="section__index">{index}</span>
      {title}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <span className="orb orb--a" />
        <span className="orb orb--b" />
        <span className="orb orb--c" />
      </div>

      <header className="topbar">
        <Link href="/" className="topbar__mark" aria-label="Home">
          SC
        </Link>
        <nav aria-label="Sections">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <Link href="/resume/" className="topbar__cta">
            Resume
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-name">
          <div className="hero__text">
          <p className="hero__eyebrow">Basel, Switzerland</p>
          <h1 id="hero-name" className="hero__name">
            <Letters text={site.name} />
          </h1>
          <p className="hero__headline">{site.headline}</p>
          <p className="hero__intro">{intro}</p>

          <div className="avail">
            <p className="avail__head">
              <span className="pulse" aria-hidden="true" />
              {availability.headline}
            </p>
            <ul>
              {availability.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p className="avail__focus">{availability.focus}</p>
          </div>

          <div className="hero__actions">
            <a className="btn btn--solid" href={site.contact.linkedin}>
              LinkedIn
            </a>
            <a className="btn" href={site.contact.github}>
              GitHub
            </a>
            <Link className="btn" href="/resume/">
              Resume
            </Link>
          </div>
          </div>
          <figure className="hero__photo">
            <span className="hero__ring" aria-hidden="true" />
            {/* Static export: images are served as is, so a plain img is enough. */}
            <img src="/photo.jpg" alt={`Portrait of ${site.name}`} width={700} height={700} />
          </figure>
          <a href="#experience" className="hero__scroll" aria-label="Scroll to experience">
            <span />
          </a>
        </section>

        <section id="experience" className="section">
          <SectionHead index="01" title="Experience" />
          <ol className="timeline">
            {experience.map((job, i) => (
              <li key={job.role + job.period} className="job" data-reveal style={delay(i)}>
                <span className="job__dot" aria-hidden="true" />
                <div className="job__top">
                  <h3>
                    {job.role} <span className="job__org">· {job.org}</span>
                  </h3>
                  <span className="job__period">{job.period}</span>
                </div>
                <p className="job__context">{job.context}</p>
                <ul className="job__points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <ul className="tags" aria-label="Tools">
                  {job.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="section">
          <SectionHead index="02" title="Projects" />
          <div className="projects">
            {projects.map((p, i) => (
              <article key={p.id} className="card" data-reveal style={delay(i)}>
                <div className="card__main">
                  <div className="card__top">
                    <span className="card__kind">{p.kind}</span>
                    <span className="card__period">{p.period}</span>
                  </div>
                  <h3 className="card__title">{p.title}</h3>
                  <p className="card__summary">{p.summary}</p>
                  <p className="card__context">{p.context}</p>
                  <ul className="card__points">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
                <aside className="card__side">
                  <dl className="stats">
                    {p.stats.map((s) => (
                      <div key={s.label}>
                        <dt>{s.label}</dt>
                        <dd data-count={s.value} data-suffix={s.suffix ?? ""}>
                          {fmt.format(s.value)}
                          {s.suffix}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="tags" aria-label="Tools">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="card__foot">
                    {p.link ? (
                      <a href={p.link.href} className="card__link">
                        github.com/Salih04/{p.link.label} <span aria-hidden="true">→</span>
                      </a>
                    ) : (
                      <span className="card__note">{p.note}</span>
                    )}
                  </div>
                </aside>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <SectionHead index="03" title="Education" />
          <div className="edu">
            {education.map((e, i) => (
              <div key={e.degree} className="edu__item" data-reveal style={delay(i)}>
                <span className="edu__period">{e.period}</span>
                <h3>{e.degree}</h3>
                <p className="edu__school">{e.school}</p>
                <p className="edu__detail">{e.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHead index="04" title="Skills and languages" />
          <div className="skills">
            {skills.map((g, i) => (
              <div key={g.group} className="skills__group" data-reveal style={delay(i)}>
                <h3>{g.group}</h3>
                <ul className="tags tags--lg">
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="skills__group" data-reveal style={delay(skills.length)}>
              <h3>Spoken</h3>
              <ul className="langs">
                {languages.map((l) => (
                  <li key={l.name}>
                    <b>{l.name}</b> {l.level}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section--split">
          <div data-reveal>
            <h2 className="mini-title">Certificates</h2>
            <ul className="plain">
              {certificates.map((c) => (
                <li key={c.name}>
                  <b>{c.name}</b>
                  <span>
                    {c.issuer} · {c.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={delay(1)}>
            <h2 className="mini-title">Volunteering</h2>
            <ul className="plain">
              {volunteering.map((v) => (
                <li key={v.org}>
                  <b>{v.role}</b>
                  <span>
                    {v.org} · {v.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" data-reveal>
          <h2>Let&rsquo;s talk.</h2>
          <p>The quickest way to reach me is a message on LinkedIn.</p>
          <div className="hero__actions">
            <a className="btn btn--solid" href={site.contact.linkedin}>
              Message me on LinkedIn
            </a>
            <a className="btn" href={site.contact.github}>
              GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 {site.name}</span>
        <span>Static site on GitHub Pages</span>
      </footer>
    </>
  );
}

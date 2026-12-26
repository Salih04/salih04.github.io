import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { availability, certificates, education, experience, languages, projects, skills, volunteering } from "@/content/profile";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("/resume/");

const fmt = new Intl.NumberFormat("en-US");

/** A plain, printable version of the home page. No animation. */
export default function ResumePage() {
  return (
    <main className="resume">
      <div className="resume__bar no-print">
        <Link href="/" className="btn">
          ← Home
        </Link>
        <PrintButton />
      </div>

      <header className="resume__head">
        <h1>{site.name}</h1>
        <p className="resume__headline">{site.headline}</p>
        <p className="resume__meta">
          Basel, Switzerland · {availability.lines.join(" · ")}
        </p>
        <p className="resume__meta">
          <a href={site.contact.linkedin}>linkedin.com/in/salih-camci</a> · <a href={site.contact.github}>github.com/Salih04</a>
        </p>
      </header>

      <section>
        <h2>Experience</h2>
        {experience.map((job) => (
          <div key={job.role + job.period} className="r-entry">
            <div className="r-entry__top">
              <h3>
                {job.role}, {job.org}
              </h3>
              <span>{job.period}</span>
            </div>
            <p className="r-entry__context">
              {job.context} {job.tech.join(", ")}
            </p>
            <ul>
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Projects</h2>
        {projects.map((p) => (
          <div key={p.id} className="r-entry">
            <div className="r-entry__top">
              <h3>
                {p.title}: {p.summary}
              </h3>
              <span>{p.period}</span>
            </div>
            <p className="r-entry__context">
              {p.kind}. {p.context} {p.tech.join(", ")}.{" "}
              {p.link ? <a href={p.link.href}>github.com/Salih04/{p.link.label}</a> : p.note}
            </p>
            <ul>
              {p.stats.length > 0 && (
                <li>{p.stats.map((s) => `${fmt.format(s.value)}${s.suffix ?? ""} ${s.label}`).join(" · ")}</li>
              )}
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        {education.map((e) => (
          <div key={e.degree} className="r-entry">
            <div className="r-entry__top">
              <h3>
                {e.degree}, {e.school}
              </h3>
              <span>{e.period}</span>
            </div>
            <p className="r-entry__context">{e.detail}</p>
          </div>
        ))}
      </section>

      <section className="r-grid">
        <div>
          <h2>Skills</h2>
          {skills.map((g) => (
            <p key={g.group}>
              <b>{g.group}:</b> {g.items.join(", ")}
            </p>
          ))}
          <p>
            <b>Spoken:</b> {languages.map((l) => `${l.name} (${l.level})`).join(", ")}
          </p>
        </div>
        <div>
          <h2>Certificates</h2>
          {certificates.map((c) => (
            <p key={c.name}>
              <b>{c.name}</b>, {c.issuer}, {c.date}
            </p>
          ))}
          <h2>Volunteering</h2>
          {volunteering.map((v) => (
            <p key={v.org}>
              <b>{v.role}</b>, {v.org}, {v.period}
            </p>
          ))}
        </div>
      </section>
    </main>
  );
}

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Trophy, GraduationCap } from 'lucide-react';
import {
  personalInfo,
  stats,
  nowData,
  experienceData,
  skillCategories,
  achievementsData,
  educationData,
  certificationsData,
} from '../data/portfolioData';
import ProjectList from './Projects';

function Section({ id, label, children }) {
  return (
    <section id={id} aria-label={label} className="mb-24 lg:mb-36">
      {/* On mobile, a sticky label keeps context while scrolling */}
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-bg/80 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <h2 className="section-label">{label}</h2>
      </div>
      {children}
    </section>
  );
}

/* Hovering one card dims its siblings, so the eye stays on one thing. */
const list = 'group/list space-y-3';
const dim = 'lg:group-hover/list:opacity-50 lg:hover:!opacity-100';

export function About() {
  return (
    <Section id="about" label="About">
      <div className="space-y-4 text-[1.05rem]">
        {personalInfo.about.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </div>
      <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
        {stats.map((s) => {
          const Tag = s.link ? 'a' : 'div';
          return (
            <Tag
              key={s.label}
              {...(s.link ? { href: s.link, target: '_blank', rel: 'noreferrer' } : {})}
              className={`group bg-bg p-4 transition-colors ${s.link ? 'hover:bg-surface' : ''}`}
            >
              <span className="block font-mono text-[0.68rem] uppercase tracking-wider text-muted">{s.label}</span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight text-ink">{s.value}</span>
              <span className="mt-0.5 inline-flex items-center gap-0.5 text-xs text-muted group-hover:text-accent">
                {s.sub} {s.link && <ArrowUpRight size={12} />}
              </span>
            </Tag>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl border border-line p-5">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Right now
        </p>
        <dl className="mt-4 space-y-2.5 text-sm">
          {nowData.map((n) => (
            <div key={n.label} className="grid grid-cols-[6.5rem_1fr] gap-3">
              <dt className="text-muted">{n.label}</dt>
              <dd className="text-ink/90">{n.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" label="Experience & Leadership">
      <ol className={list}>
        {experienceData.map((e) => (
          <li key={e.role} className={`card ${dim} grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6`}>
            <p className="pt-1 font-mono text-xs uppercase tracking-wide text-muted">{e.type}</p>
            <div>
              <h3 className="font-semibold leading-snug text-ink">
                {e.role} <span className="text-accent">· {e.organization}</span>
              </h3>
              <p className="mt-2 text-sm">{e.description}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {e.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" label="Featured projects">
      <ProjectList />
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" label="Skills">
      <dl className="divide-y divide-line border-y border-line">
        {skillCategories.map((c) => (
          <div key={c.category} className="grid gap-3 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="text-sm font-semibold text-ink">{c.category}</dt>
            <dd className="flex flex-wrap gap-2">
              {c.skills.map((s) => (
                <span key={s} className="rounded-md border border-line px-2.5 py-1 text-xs font-medium text-ink/85">
                  {s}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" label="Achievements">
      <ul className={list}>
        {achievementsData.map((a) => {
          const Wrapper = a.link ? 'a' : 'div';
          return (
            <li key={a.title} className={`card ${dim} p-0 sm:p-0`}>
              <Wrapper
                {...(a.link ? { href: a.link, target: '_blank', rel: 'noreferrer' } : {})}
                className="group/link flex gap-4 p-5 sm:p-6"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Trophy size={17} />
                </span>
                <span>
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-semibold text-ink group-hover/link:text-accent">{a.title}</span>
                    {a.link && <ArrowUpRight size={14} className="text-muted" />}
                  </span>
                  <span className="mt-0.5 block font-mono text-[0.7rem] uppercase tracking-wide text-muted">{a.category}</span>
                  <span className="mt-2 block text-sm">{a.description}</span>
                </span>
              </Wrapper>
            </li>
          );
        })}
      </ul>
      {certificationsData.length > 0 && (
        <ul className="mt-8 space-y-2 text-sm">
          {certificationsData.map((c) => (
            <li key={c.title ?? c.name}>{c.title ?? c.name}</li>
          ))}
        </ul>
      )}
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" label="Education">
      <ol className="relative ml-3 border-l border-line">
        {educationData.map((e) => (
          <li key={e.institution} className="relative pb-10 pl-8 last:pb-0">
            <span
              className={`absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full border ${
                e.current ? 'border-accent bg-accent text-bg' : 'border-line bg-bg text-muted'
              }`}
            >
              <GraduationCap size={13} />
            </span>
            <p className="font-mono text-xs text-muted">{e.period}</p>
            <h3 className="mt-1 font-semibold text-ink">{e.degree}</h3>
            <p className="text-sm">{e.institution}</p>
            <p className="mt-2 inline-block rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs font-medium text-accent">{e.score}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <Section id="contact" label="Contact">
      <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-10">
        <h3 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Let's build something.</h3>
        <p className="mt-4 max-w-md">
          I'm looking for backend and software engineering internships. If you have a role, a project, or just want to talk
          algorithms, my inbox is open.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${personalInfo.email}?subject=${encodeURIComponent('Hello Sujal')}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
          >
            <Mail size={16} /> Say hello
          </a>
          <button
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 font-mono text-sm text-ink transition-colors hover:border-accent"
          >
            {copied ? <Check size={15} className="text-accent" /> : <Copy size={15} />}
            {copied ? 'Copied!' : personalInfo.email}
          </button>
        </div>
        <p className="mt-6 text-sm">
          Also on{' '}
          <a className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent" href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>,{' '}
          <a className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent" href={personalInfo.socials.codechef} target="_blank" rel="noreferrer">CodeChef</a> and{' '}
          <a className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent" href={personalInfo.socials.codeforces} target="_blank" rel="noreferrer">Codeforces</a>.
        </p>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="pb-16 text-sm">
      <p>
        Designed & built by {personalInfo.shortName} with React, Tailwind CSS and Vite. Deployed on Vercel.
      </p>
      <p className="mt-1 font-mono text-xs">© {new Date().getFullYear()} · {personalInfo.location}</p>
    </footer>
  );
}

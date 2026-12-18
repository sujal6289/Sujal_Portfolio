import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Leaf, Satellite, Languages, Users } from 'lucide-react';
import { projectsData, personalInfo } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

/* ---------- Covers ---------- */

function ImageCover({ cover }) {
  return (
    <>
      <img
        src={cover.src}
        alt={cover.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
        {[
          [Leaf, 'AI Crop Check'],
          [Satellite, 'Sentinel-2 field map'],
          [Languages, 'English · मराठी'],
        ].map(([Icon, t]) => (
          <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[0.7rem] font-medium text-white ring-1 ring-white/20 backdrop-blur">
            <Icon size={12} /> {t}
          </span>
        ))}
      </div>
    </>
  );
}

/* A small attendance chart: bars per course against a 75% target line. */
function AttendanceCover() {
  const courses = [
    ['DSA', 88], ['OS', 79], ['CN', 72], ['DBMS', 91], ['Lab', 83],
  ];
  return (
    <div className="flex h-full w-full items-end justify-between gap-3 bg-gradient-to-br from-indigo-500/15 via-accent/10 to-transparent px-6 pb-6 pt-10 sm:px-10">
      <div className="relative flex h-full flex-1 items-end justify-around gap-3">
        <div className="absolute inset-x-0 border-t-2 border-dashed border-rose-400/70" style={{ bottom: '75%' }} aria-hidden />
        {courses.map(([c, v], i) => (
          <div key={c} className="flex h-full w-full max-w-10 flex-col items-center justify-end gap-1.5">
            <span className="font-mono text-[0.65rem] text-ink/80">{v}%</span>
            <div
              className={`w-full origin-bottom rounded-t-md transition-transform duration-500 group-hover/card:scale-y-105 ${v < 75 ? 'bg-rose-400/80' : 'bg-accent/80'}`}
              style={{ height: `${v * 0.8}%`, transitionDelay: `${i * 40}ms` }}
            />
            <span className="font-mono text-[0.6rem] text-muted">{c}</span>
          </div>
        ))}
      </div>
      <div className="hidden w-32 shrink-0 space-y-2 self-center sm:block">
        <div className="rounded-lg border border-line bg-bg/80 p-2.5 shadow-sm">
          <p className="font-mono text-[0.6rem] uppercase text-muted">Safe to skip</p>
          <p className="text-xl font-bold text-accent">3 classes</p>
          <p className="mt-1 flex items-center gap-1.5 font-mono text-[0.6rem] text-rose-400">
            <span className="w-3 border-t-2 border-dashed border-rose-400" /> 75% target
          </p>
        </div>
        <div className="rounded-lg border border-line bg-bg/80 p-2.5 shadow-sm">
          <p className="font-mono text-[0.6rem] uppercase text-muted">Best day</p>
          <p className="text-sm font-semibold text-ink">Wed · 92/100</p>
        </div>
      </div>
    </div>
  );
}

/* Waveform turning into notes. */
function AudioCover() {
  const bars = [6, 14, 22, 12, 30, 18, 26, 10, 34, 20, 12, 28, 16, 8, 24, 14, 6];
  return (
    <div className="flex h-full w-full items-center justify-center gap-5 bg-gradient-to-br from-fuchsia-500/15 via-accent/10 to-transparent px-6">
      <div className="flex h-16 items-center gap-1">
        {bars.map((b, i) => (
          <span key={i} className="w-1.5 rounded-full bg-fuchsia-400/80 transition-all duration-500 group-hover/card:bg-accent" style={{ height: b * 1.6 }} />
        ))}
      </div>
      <span className="font-mono text-xl text-muted">→</span>
      <div className="w-28 space-y-1.5 rounded-lg border border-line bg-bg/80 p-3 shadow-sm">
        <p className="font-mono text-[0.6rem] uppercase text-accent">Summary</p>
        {[100, 85, 92, 60].map((w, i) => (
          <span key={i} className="block h-1.5 rounded-full bg-muted/40" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  );
}

const COVERS = { image: ImageCover, attendance: AttendanceCover, audio: AudioCover };

/* ---------- Card ---------- */

function Bullets({ items }) {
  return (
    <ul className="space-y-2 text-sm">
      {items.map((f) => (
        <li key={f} className="flex gap-2.5">
          <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
          {f}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ p, big }) {
  const [open, setOpen] = useState(false);
  const Cover = COVERS[p.cover?.type];
  const detailsId = `${p.id}-details`;

  return (
    <article className="group/card overflow-hidden rounded-2xl border border-line bg-surface/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_20px_50px_-20px_rgb(var(--accent)/0.35)]">
      {Cover && (
        <div className={`relative overflow-hidden border-b border-line ${big ? 'aspect-[16/9]' : 'aspect-[16/7]'}`}>
          <Cover cover={p.cover} />
        </div>
      )}

      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-wide text-accent">{p.category}</p>
          <p className="inline-flex items-center gap-1.5 text-xs text-muted">
            <Users size={13} /> {p.role}
          </p>
        </div>

        <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink">{p.title}</h3>
        <p className="mt-1 font-medium text-ink/80">{p.subtitle}</p>
        <p className="mt-3 text-sm">{p.description}</p>

        {p.highlights && (
          <dl className={`mt-5 grid gap-2 ${p.highlights.length > 3 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>
            {p.highlights.map((h) => (
              <div key={h.label} className="rounded-lg bg-bg/70 px-3 py-2.5 ring-1 ring-line">
                <dd className="text-lg font-bold text-ink">{h.value}</dd>
                <dt className="text-[0.7rem] leading-tight text-muted">{h.label}</dt>
              </div>
            ))}
          </dl>
        )}

        <ol className="mt-5 grid gap-2 sm:grid-cols-3">
          {p.workflow.map((w) => (
            <li key={w.step} className="relative rounded-lg border border-line p-3">
              <p className="font-mono text-[0.68rem] text-accent">{w.step}</p>
              <p className="mt-1 text-sm font-semibold text-ink">{w.title}</p>
              <p className="mt-1 text-xs leading-snug">{w.desc}</p>
            </li>
          ))}
        </ol>

        {p.contributions && (
          <div className="mt-6">
            <h4 className="mb-2.5 text-sm font-semibold text-ink">What I built</h4>
            <Bullets items={p.contributions} />
          </div>
        )}

        <div id={detailsId} hidden={!open} className="mt-6">
          <h4 className="mb-2.5 text-sm font-semibold text-ink">{p.contributions ? 'About the product' : 'Key features'}</h4>
          <Bullets items={p.features} />
        </div>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {p.techStack.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-bg transition-opacity hover:opacity-85"
          >
            <GitHubIcon width={16} height={16} /> View code
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={detailsId}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-accent/10"
          >
            {open ? 'Hide details' : p.contributions ? 'Product details' : 'Key features'}
            <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ProjectList() {
  const [first, ...rest] = projectsData;
  return (
    <>
      <div className="space-y-8">
        <ProjectCard p={first} big />
        {rest.map((p) => (
          <ProjectCard key={p.id} p={p} />
        ))}
      </div>
      <a
        href={personalInfo.socials.github}
        target="_blank"
        rel="noreferrer"
        className="group mt-8 inline-flex items-center gap-2 font-semibold text-ink"
      >
        <GitHubIcon width={18} height={18} />
        <span className="border-b border-transparent pb-px transition-colors group-hover:border-accent">All repositories on GitHub</span>
        <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </>
  );
}

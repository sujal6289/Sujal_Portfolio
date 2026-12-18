import { FileText, Mail, Moon, Sun, Command } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from './BrandIcons';

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SOCIALS = [
  { label: 'GitHub', href: personalInfo.socials.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: personalInfo.socials.linkedin, Icon: LinkedInIcon },
  { label: 'LeetCode', href: personalInfo.socials.leetcode, Icon: LeetCodeIcon },
  { label: 'Email', href: `mailto:${personalInfo.email}`, Icon: Mail },
];

export default function Sidebar({ active, isDark, toggleTheme, openPalette }) {
  return (
    <header className="pt-16 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-20">
      <div className="animate-fade-up">
        <div className="relative inline-block">
          <img
            src={personalInfo.photo}
            alt={`Portrait of ${personalInfo.shortName}`}
            width="128"
            height="128"
            className="h-28 w-28 rounded-2xl object-cover object-top ring-1 ring-line shadow-lg sm:h-32 sm:w-32"
          />
          <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-bg">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgb(16_185_129/0.25)]" />
          </span>
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl">{personalInfo.shortName}</h1>
        <p className="mt-3 text-lg font-medium text-ink/90">{personalInfo.title}</p>
        <p className="mt-4 max-w-xs leading-normal">{personalInfo.tagline}</p>

        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-medium text-ink/80">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {personalInfo.availability}
        </p>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="mt-12 w-max">
            {NAV.map(({ id, label }) => {
              const on = active === id;
              return (
                <li key={id}>
                  <a href={`#${id}`} className="group flex items-center py-2" aria-current={on ? 'true' : undefined}>
                    <span
                      className={`mr-4 h-px transition-all duration-300 ${
                        on ? 'w-16 bg-ink' : 'w-8 bg-muted/50 group-hover:w-16 group-hover:bg-ink'
                      }`}
                    />
                    <span
                      className={`text-xs font-semibold uppercase tracking-widest transition-colors ${
                        on ? 'text-ink' : 'text-muted group-hover:text-ink'
                      }`}
                    >
                      {label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
        <ul className="flex items-center gap-5" aria-label="Social links">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="block text-muted transition-colors hover:text-ink"
              >
                <Icon width={22} height={22} />
              </a>
            </li>
          ))}
        </ul>
        <span className="hidden h-5 w-px bg-line sm:block" />
        <a
          href={personalInfo.resumePath}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-sm font-semibold text-bg transition-opacity hover:opacity-85"
        >
          <FileText size={16} /> Resume
        </a>
        <button
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="rounded-lg border border-line p-2 text-muted transition-colors hover:text-ink"
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button
          onClick={openPalette}
          className="hidden items-center gap-1 rounded-lg border border-line px-2 py-1.5 font-mono text-xs text-muted transition-colors hover:text-ink lg:inline-flex"
          aria-label="Open command menu"
        >
          <Command size={13} /> K
        </button>
      </div>
    </header>
  );
}

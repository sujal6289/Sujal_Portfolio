import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Copy, ExternalLink, FileText, Moon, Search } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { NAV, SOCIALS } from './Sidebar';

export default function CommandPalette({ onClose, toggleTheme }) {
  const [q, setQ] = useState('');
  const [i, setI] = useState(0);
  const input = useRef(null);

  const items = useMemo(
    () => [
      ...NAV.map((n) => ({ label: `Go to ${n.label}`, group: 'Navigate', Icon: ArrowRight, run: () => (location.hash = n.id) })),
      { label: 'Open resume', group: 'Actions', Icon: FileText, run: () => window.open(personalInfo.resumePath, '_blank') },
      { label: 'Copy email address', group: 'Actions', Icon: Copy, run: () => navigator.clipboard?.writeText(personalInfo.email) },
      { label: 'Toggle theme', group: 'Actions', Icon: Moon, run: toggleTheme },
      ...SOCIALS.filter((s) => s.href.startsWith('http')).map((s) => ({
        label: `Open ${s.label}`,
        group: 'Links',
        Icon: ExternalLink,
        run: () => window.open(s.href, '_blank'),
      })),
    ],
    [toggleTheme],
  );

  const shown = items.filter((it) => it.label.toLowerCase().includes(q.toLowerCase()));

  // App mounts this only while open, so state starts fresh each time.
  useEffect(() => input.current?.focus(), []);

  const pick = (it) => {
    onClose();
    it?.run();
  };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((v) => Math.min(v + 1, shown.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setI((v) => Math.max(v - 1, 0)); }
    if (e.key === 'Enter') pick(shown[i]);
    if (e.key === 'Escape') onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface shadow-2xl animate-fade-up"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={16} className="text-muted" />
          <input
            ref={input}
            value={q}
            onChange={(e) => { setQ(e.target.value); setI(0); }}
            onKeyDown={onKey}
            placeholder="Type a command or search…"
            className="h-12 w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
          <kbd className="rounded border border-line px-1.5 font-mono text-[0.65rem] text-muted">ESC</kbd>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
          {shown.length === 0 && <li className="px-3 py-6 text-center text-sm">No results</li>}
          {shown.map((it, idx) => (
            <li key={it.label} role="option" aria-selected={idx === i}>
              <button
                onMouseEnter={() => setI(idx)}
                onClick={() => pick(it)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${
                  idx === i ? 'bg-accent/10 text-ink' : 'text-muted'
                }`}
              >
                <it.Icon size={15} className={idx === i ? 'text-accent' : ''} />
                <span className="flex-1">{it.label}</span>
                <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">{it.group}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

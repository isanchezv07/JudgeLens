import { useEffect, useState } from 'react';
import { getT, type Lang } from '@/i18n';
import LanguageToggle from './LanguageToggle';

type TermSection = {
  group: string;
  title: string;
  body: string;
  items: string[];
};

type TermGroup = { id: string; label: string };

export default function Terms() {
  const [lang, setLang] = useState<Lang>('es');
  const t = getT(lang);
  const tr = (t as any).terms;
  const groups: TermGroup[] = tr.groups || [];
  const sections: TermSection[] = tr.sections || [];

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'es' || saved === 'en') setLang(saved);
      else {
        const nav = (navigator.language || '').toLowerCase();
        setLang(nav.startsWith('es') ? 'es' : 'en');
      }
    } catch {}
  }, []);

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  }

  const slug = (title: string) => title.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-[#111213] dark:text-[#ECEAE6]">
      <main className="mx-auto max-w-[980px] px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <nav className="mb-12 flex items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-[11px] font-bold tracking-[0.08em] text-paper px-1">JL</div>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="text-[14px] font-semibold tracking-[-0.01em] text-ink">{t.nav.brand}</span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase mt-1">{t.nav.tool}</span>
              </div>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" className="hidden sm:inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.home}</a>
            <a href="/how-it-works" className="hidden md:inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{(t.nav as any).howItWorks || 'How it works'}</a>
            <a href="/app" className="inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.try}</a>
            <LanguageToggle lang={lang} onChange={setLang} />
            <button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-white text-muted transition hover:text-ink hover:border-stone-400" aria-label="Toggle theme" title="Theme">
              <svg className="hidden h-[18px] w-[18px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M17.01 17.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M17.01 6.99l1.77-1.77"/></svg>
              <svg className="block h-[18px] w-[18px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3c.2 0 .4 0 .6.02A7 7 0 0 0 21 12.17c0 .21.01.41 0 .62Z"/></svg>
            </button>
          </div>
        </nav>

        <header className="mb-10 max-w-3xl">
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase mb-4">{tr.eyebrow}</p>
          <h1 className="text-[clamp(30px,4.8vw,54px)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink text-balance">
            {tr.title} <span className="text-accent">{tr.titleAccent}</span>
          </h1>
          <p className="mt-5 text-[15px] leading-7 text-muted sm:text-[17px]">{tr.subtitle}</p>
          <p className="mt-4 font-mono text-[11px] tracking-[0.04em] text-muted">{tr.updated}</p>
        </header>

        <div className="rounded-2xl border border-amber-200/70 bg-amber-50/40 dark:bg-[#2A2416]/40 dark:border-[#5A4A24] p-5 sm:p-6 mb-6">
          <p className="text-[14px] leading-7 text-ink font-medium">{tr.summaryTitle}</p>
          <p className="mt-2 text-[14px] leading-7 text-muted">{tr.summaryBody}</p>
        </div>

        {/* Índice */}
        <div className="mb-8 rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-4">{lang === 'es' ? 'Contenido' : 'Contents'}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((g) => (
              <div key={g.id}>
                <p className="text-[13px] font-semibold text-ink mb-2">{g.label}</p>
                <ul className="space-y-1.5">
                  {sections.filter((s) => s.group === g.id).map((s) => (
                    <li key={s.title}>
                      <a href={`#${slug(s.title)}`} className="text-[12px] leading-5 text-muted hover:text-accent transition">
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Secciones agrupadas */}
        <div className="space-y-10">
          {groups.map((g) => (
            <div key={g.id}>
              <div className="mb-4 flex items-center gap-3">
                <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-ink">{g.label}</h2>
                <span className="h-px flex-1 bg-line" />
              </div>
              <div className="space-y-4">
                {sections.filter((s) => s.group === g.id).map((s) => (
                  <section key={s.title} id={slug(s.title)} className="scroll-mt-6 rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                    <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-ink mb-3">{s.title}</h3>
                    {s.body && <p className="text-[14px] leading-7 text-muted">{s.body}</p>}
                    {Array.isArray(s.items) && s.items.length > 0 && (
                      <ul className="mt-3 space-y-2.5">
                        {s.items.map((item: string, idx: number) => (
                          <li key={idx} className="flex gap-2.5 text-[14px] leading-7 text-muted">
                            <span className="mt-[10px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/app" className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#18543B]">{tr.acceptCta}</a>
          <a href="/" className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-white px-5 py-3 text-[14px] font-medium text-ink transition hover:border-stone-400">{t.how.backHome}</a>
        </div>

        <footer className="mt-10 border-t border-line pt-6 pb-4 text-center font-mono text-[11px] tracking-[0.02em] text-muted">
          {t.landing.footer}
        </footer>
      </main>
    </div>
  );
}

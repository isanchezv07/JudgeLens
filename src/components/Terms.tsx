import { useEffect, useState } from 'react';
import { getT, type Lang } from '@/i18n';
import SiteHeader from './SiteHeader';

type TermSection = {
  group: string;
  title: string;
  body: string;
  items: string[];
};

type TermGroup = { id: string; label: string };

export default function Terms({ initialLang = 'es' }: { initialLang?: Lang } = {}) {
  const [lang, setLang] = useState<Lang>(initialLang);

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
  const t = getT(lang);
  const tr = (t as any).terms;
  const groups: TermGroup[] = tr.groups || [];
  const sections: TermSection[] = tr.sections || [];




  const slug = (title: string) => title.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-[#111213] dark:text-[#ECEAE6]">
      <main className="mx-auto max-w-[1200px] px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <SiteHeader lang={lang} onLangChange={setLang} active="terms" />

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

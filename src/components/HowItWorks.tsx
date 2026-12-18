import { useEffect, useState } from 'react';
import { getT, type Lang } from '@/i18n';
import LanguageToggle from './LanguageToggle';

export default function HowItWorks() {
  const [lang, setLang] = useState<Lang>('es');
  const t = getT(lang);
  const h = (t as any).how;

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

  const steps = [
    { n: '01', title: h.s1Title, desc: h.s1Desc, icon: 'config' },
    { n: '02', title: h.s2Title, desc: h.s2Desc, icon: 'pdf' },
    { n: '03', title: h.s3Title, desc: h.s3Desc, icon: 'server' },
    { n: '04', title: h.s4Title, desc: h.s4Desc, icon: 'ai' },
    { n: '05', title: h.s5Title, desc: h.s5Desc, icon: 'json' },
    { n: '06', title: h.s6Title, desc: h.s6Desc, icon: 'result' },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-[#111213] dark:text-[#ECEAE6]">
      <main className="mx-auto max-w-[1200px] px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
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
            <a href="/" className="hidden sm:inline-flex items-center rounded-xl px-3 py-2 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.home}</a>
            <a href="/app" className="inline-flex items-center rounded-xl px-3 py-2 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.try}</a>
            <a href="/terms" className="hidden lg:inline-flex items-center rounded-xl px-3 py-2 text-[13px] font-medium text-muted hover:text-ink transition">{(t.nav as any).terms || 'Terms'}</a>
            <a href="/feedback" className="inline-flex items-center rounded-xl px-3 py-2 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.feedback}</a>
            <LanguageToggle lang={lang} onChange={setLang} />
            <button type="button" onClick={toggleTheme} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-white text-muted transition hover:text-ink hover:border-stone-400" aria-label="Toggle theme" title="Theme">
              <svg className="hidden h-[18px] w-[18px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M17.01 17.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M17.01 6.99l1.77-1.77"/></svg>
              <svg className="block h-[18px] w-[18px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3c.2 0 .4 0 .6.02A7 7 0 0 0 21 12.17c0 .21.01.41 0 .62Z"/></svg>
            </button>
          </div>
        </nav>

        <header className="pb-10 sm:pb-14 max-w-4xl">
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase mb-4">{h.eyebrow}</p>
          <h1 className="text-[clamp(32px,5vw,62px)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink text-balance">
            {h.title} <span className="text-accent">{h.titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-3xl text-[16px] leading-8 text-muted sm:text-[18px]">{h.subtitle}</p>
        </header>

        {/* Diagram */}
        <section className="border-t border-line py-10 sm:py-14">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{h.diagramTitle}</p>
          <div className="rounded-2xl border border-line bg-white p-4 sm:p-6 lg:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04)] overflow-x-auto">
            <div className="min-w-[860px]">
              {/* Row 1: user -> browser -> server */}
              <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3">
                <Node icon="user" title={h.flow.user} subtitle={lang === 'es' ? 'Tú controlas todo' : 'You control everything'} tone="neutral" />
                <Arrow label="" />
                <Node icon="browser" title={h.flow.browser} subtitle={h.flow.config} tone="accent" />
                <Arrow label={h.flow.pdf} />
                <Node icon="server" title={h.flow.server} subtitle={h.flow.validate} tone="neutral" />
              </div>

              {/* Down arrow */}
              <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 my-3">
                <div />
                <div />
                <div />
                <div />
                <div className="flex justify-center">
                  <DownArrow />
                </div>
              </div>

              {/* Row 2: providers */}
              <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-start gap-3">
                <div className="flex justify-center pt-6">
                  <div className="rounded-2xl border border-line bg-paper/60 p-4 w-full max-w-[280px]">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase mb-3 text-center">{h.flow.ui}</p>
                    <div className="rounded-xl border border-[#DCE8E1] bg-[#F5F9F7] dark:bg-[#16201B] dark:border-[#2E4A3D] px-4 py-3 text-center">
                      <p className="text-[13px] font-semibold text-ink">{lang === 'es' ? 'Puntaje, brechas, sugerencias y preguntas' : 'Score, gaps, suggestions & questions'}</p>
                      <p className="mt-1 text-[11px] text-muted">{lang === 'es' ? 'Mostrado en tu pantalla' : 'Shown on your screen'}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center pt-16 justify-center">
                  <Arrow label={h.flow.json} reverse />
                </div>
                <div className="rounded-2xl border border-amber-200/70 bg-amber-50/40 dark:bg-[#2A2416]/40 dark:border-[#5A4A24] p-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-amber-700 dark:text-[#E6C97A] uppercase mb-3 text-center">{h.flow.provider}</p>
                  <div className="grid gap-2">
                    <ProviderPill name={h.flow.gemini} color="blue" />
                    <ProviderPill name={h.flow.openai} color="green" />
                    <ProviderPill name={h.flow.claude} color="warm" />
                  </div>
                  <p className="mt-3 text-[11px] leading-5 text-muted text-center">{lang === 'es' ? 'Se usa solo el que tú eliges' : 'Only the one you pick is used'}</p>
                </div>
                <div className="flex items-center pt-16 justify-center">
                  <Arrow label={lang === 'es' ? 'PDF + prompt + tu key' : 'PDF + prompt + your key'} />
                </div>
                <div className="pt-6">
                  <div className="rounded-2xl border border-line bg-paper/60 p-4">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase mb-3 text-center">{lang === 'es' ? 'Lo que viaja' : 'What is sent'}</p>
                    <ul className="space-y-2 text-[12px] text-muted">
                      <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent"></span>{lang === 'es' ? 'Tu PDF (base64)' : 'Your PDF (base64)'}</li>
                      <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent"></span>{lang === 'es' ? 'Premio + nivel elegido' : 'Selected award + level'}</li>
                      <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent"></span>{lang === 'es' ? 'Instrucciones de evaluación' : 'Evaluation instructions'}</li>
                      <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>{lang === 'es' ? 'Tu API key (solo para autenticar)' : 'Your API key (auth only)'}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-[12px] text-muted">{lang === 'es' ? 'Tip: en móvil puedes deslizar el diagrama horizontalmente.' : 'Tip: on mobile you can scroll the diagram horizontally.'}</p>
        </section>

        {/* Steps */}
        <section className="border-t border-line py-10 sm:py-14">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{h.stepsEyebrow}</p>
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink mb-8">{h.stepsTitle}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <StepIcon name={s.icon} />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-accent mb-1">{s.n}</p>
                    <h3 className="text-[16px] font-semibold text-ink mb-2 leading-snug">{s.title}</h3>
                    <p className="text-[14px] leading-7 text-muted">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy + limits */}
        <section className="border-t border-line py-10 sm:py-14">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#DCE8E1] bg-[#F5F9F7] dark:bg-[#16201B] dark:border-[#2E4A3D] p-7">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white dark:bg-[#1d2a24] border border-[#DCE8E1] dark:border-[#2E4A3D] text-accent">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>
              </div>
              <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink mb-2">{h.privacyTitle}</h2>
              <p className="text-[14px] leading-7 text-[#557063] dark:text-[#9FB5A8] mb-5">{h.privacyDesc}</p>
              <ul className="space-y-2.5">
                {[h.privacy1, h.privacy2, h.privacy3].map((item: string) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] leading-6 text-[#3E5E51] dark:text-[#9DD9BA]">
                    <span className="mt-[8px] h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-amber-200/70 bg-amber-50/40 dark:bg-[#2A2416]/40 dark:border-[#5A4A24] p-7">
              <div className="mt-4 mb-4 rounded-xl border border-amber-200/70 bg-white/60 p-3.5 dark:bg-[#1d2a24]/60">
                <p className="text-[13px] font-semibold text-ink">{h.costTitle}</p>
                <p className="mt-1 text-[13px] leading-6 text-muted">{h.costBody}</p>
              </div>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white dark:bg-[#1d2a24] border border-amber-200 dark:border-[#5A4A24] text-amber-700 dark:text-[#E6C97A]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 8v5"/><path d="M12 16h.01"/><path d="M10.3 4.5h3.4L22 19a1 1 0 0 1-.9 1.5H2.9A1 1 0 0 1 2 19l8.3-14.5Z"/></svg>
              </div>
              <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink mb-2">{h.limitsTitle}</h2>
              <p className="text-[14px] leading-7 text-muted">{h.limitsDesc}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="/app" className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#18543B]">
                  {h.tryNow}
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>
                <a href="/" className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-white px-5 py-3 text-[14px] font-medium text-ink transition hover:border-stone-400">
                  {h.backHome}
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-line pt-6 pb-4 text-center font-mono text-[11px] tracking-[0.02em] text-muted">
          {t.landing.footer}
        </footer>
      </main>
    </div>
  );
}

function Node({ icon, title, subtitle, tone }: { icon: string; title: string; subtitle: string; tone: 'neutral' | 'accent' }) {
  const accent = tone === 'accent';
  return (
    <div className={`rounded-2xl border p-4 ${accent ? 'border-[#CFE0D7] bg-[#F5F9F7] dark:bg-[#16201B] dark:border-[#2E4A3D]' : 'border-line bg-paper/50'}`}>
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${accent ? 'bg-accent text-white' : 'bg-white dark:bg-[#1d1f22] border border-line text-muted'}`}>
        <NodeIcon name={icon} />
      </div>
      <p className="text-[14px] font-semibold text-ink leading-snug">{title}</p>
      <p className="mt-1.5 text-[12px] leading-5 text-muted">{subtitle}</p>
    </div>
  );
}

function Arrow({ label, reverse }: { label?: string; reverse?: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 px-1 text-muted min-w-[70px]">
      {label ? <span className="font-mono text-[9px] tracking-[0.06em] text-muted uppercase text-center leading-4 max-w-[90px]">{label}</span> : <span className="h-[14px]" />}
      <svg className={`w-10 h-5 ${reverse ? 'rotate-180' : ''}`} viewBox="0 0 40 20" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M2 10h34" />
        <path d="m30 5 6 5-6 5" />
      </svg>
    </div>
  );
}

function DownArrow() {
  return (
    <svg className="w-5 h-10 text-muted" viewBox="0 0 20 40" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M10 2v34" />
      <path d="m5 30 5 6 5-6" />
    </svg>
  );
}

function ProviderPill({ name, color }: { name: string; color: 'blue' | 'green' | 'warm' }) {
  const styles = {
    blue: 'bg-sky-50/50 border-sky-100 text-sky-700 dark:bg-[#14222C] dark:border-[#243B4A] dark:text-[#9DC7EA]',
    green: 'bg-emerald-50/50 border-emerald-100 text-emerald-700 dark:bg-[#142A20] dark:border-[#244235] dark:text-[#8DD7B2]',
    warm: 'bg-amber-50/50 border-amber-200 text-amber-700 dark:bg-[#2A2416] dark:border-[#5A4A24] dark:text-[#E6C97A]',
  }[color];
  return (
    <div className={`rounded-xl border px-3 py-2.5 text-center text-[13px] font-medium ${styles}`}>{name}</div>
  );
}

function NodeIcon({ name }: { name: string }) {
  const common = "h-4 w-4";
  if (name === 'user') return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>;
  if (name === 'browser') return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18"/></svg>;
  if (name === 'server') return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="3" width="16" height="6" rx="1.5"/><rect x="4" y="15" width="16" height="6" rx="1.5"/><path d="M8 6h.01M8 18h.01"/></svg>;
  return <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/></svg>;
}

function StepIcon({ name }: { name: string }) {
  const c = "h-5 w-5";
  switch (name) {
    case 'config': return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3v3"/><path d="M12 18v3"/><path d="M4.2 7.2 6.3 9.3"/><path d="M17.7 14.7 19.8 16.8"/><path d="M3 12h3"/><path d="M18 12h3"/><path d="M4.2 16.8l2.1-2.1"/><path d="M17.7 9.3l2.1-2.1"/><circle cx="12" cy="12" r="3.5"/></svg>;
    case 'pdf': return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/><path d="M9 13h6M9 17h4"/></svg>;
    case 'server': return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="3" width="16" height="6" rx="1.5"/><rect x="4" y="15" width="16" height="6" rx="1.5"/><path d="M8 6h.01M8 18h.01"/></svg>;
    case 'ai': return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2 14.8 8.2 21 11l-6.2 2.8L12 20l-2.8-6.2L3 11l6.2-2.8L12 2Z"/><path d="M19 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z"/></svg>;
    case 'json': return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 3H7a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h1"/><path d="M16 3h1a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-1"/></svg>;
    case 'result': return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3v18h18"/><path d="m7 14 3-3 3 3 5-7"/></svg>;
    default: return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/></svg>;
  }
}

import { useEffect, useState } from 'react';
import { getT, type Lang } from '@/i18n';
import LanguageToggle from './LanguageToggle';

export default function Landing() {
  const [lang, setLang] = useState<Lang>('es');
  const t = getT(lang);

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
    { n: '01', title: t.landing.step1Title, desc: t.landing.step1Desc },
    { n: '02', title: t.landing.step2Title, desc: t.landing.step2Desc },
    { n: '03', title: t.landing.step3Title, desc: t.landing.step3Desc },
  ];
  const features = [
    { title: t.landing.f1Title, desc: t.landing.f1Desc },
    { title: t.landing.f2Title, desc: t.landing.f2Desc },
    { title: t.landing.f3Title, desc: t.landing.f3Desc },
    { title: t.landing.f4Title, desc: t.landing.f4Desc },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-[#111213] dark:text-[#ECEAE6]">
      <main className="mx-auto max-w-[1200px] px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <noscript>
          <div className="mb-8 rounded-2xl border border-line bg-white p-5 text-[14px] leading-7 text-muted">
            <h1 className="text-[24px] font-semibold text-ink mb-2">{t.landing.title} {t.landing.titleAccent}</h1>
            <p className="mb-3">{t.landing.subtitle}</p>
            <p className="mb-2"><strong className="text-ink">{(t.landing as any).seoTitle}</strong> {(t.landing as any).seoIntro}</p>
            <p><a className="text-accent underline" href="/app">{t.landing.cta}</a> · <a className="text-accent underline" href="/how-it-works">{(t.nav as any).howItWorks || 'How it works'}</a> · <a className="text-accent underline" href="/terms">{(t.nav as any).terms || 'Terms'}</a></p>
          </div>
        </noscript>
        {/* Nav */}
        <nav className="mb-14 flex items-center justify-between gap-4 border-b border-line pb-5" aria-label="Primary">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-[11px] font-bold tracking-[0.08em] text-paper px-1">JL</div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="text-[14px] font-semibold tracking-[-0.01em] text-ink">{(t.nav as any).brand || 'JudgeLens'}</span>
              <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase mt-1">{t.nav.tool}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href="/how-it-works" className="hidden md:inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{(t.nav as any).howItWorks || 'How it works'}</a>
            <a href="/app" className="hidden sm:inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.try}</a>
            <a href="/terms" className="hidden lg:inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{(t.nav as any).terms || 'Terms'}</a>
            <a href="/feedback" className="inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{(t.nav as any).feedback || 'Feedback'}</a>
            <LanguageToggle lang={lang} onChange={setLang} />
            <button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-white text-muted transition hover:text-ink hover:border-stone-400" aria-label="Toggle theme" title="Theme">
              <svg className="hidden h-[18px] w-[18px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M17.01 17.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M17.01 6.99l1.77-1.77"/></svg>
              <svg className="block h-[18px] w-[18px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3c.2 0 .4 0 .6.02A7 7 0 0 0 21 12.17c0 .21.01.41 0 .62Z"/></svg>
            </button>
          </div>
        </nav>

        {/* Hero */}
        <section className="pb-14 sm:pb-20">
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase mb-5">{t.landing.eyebrow}</p>
          <h1 className="max-w-4xl text-[clamp(34px,5.5vw,64px)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink text-balance">
            {t.landing.title} <span className="text-accent">{t.landing.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-8 text-muted sm:text-[18px]">
            {t.landing.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="/app" className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#18543B]">
              {t.landing.cta}
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <p className="text-[13px] text-muted">{t.landing.ctaNote}</p>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3" aria-label={lang === 'es' ? 'Beneficios clave' : 'Key benefits'}>
            {[t.landing.trust1, t.landing.trust2, t.landing.trust3].map((item) => (
              <li key={item} className="flex items-center gap-2 text-[13px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true"></span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-[12px] leading-6 text-muted/90 border-l-2 border-amber-300/70 pl-3">
            {(t.landing as any).disclaimer}
          </p>
        </section>

        {/* How it works */}
        <section className="border-t border-line py-14 sm:py-16">
          <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{t.landing.howEyebrow}</p>
              <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink">{t.landing.howTitle}</h2>
            </div>
            <a href="/how-it-works" className="inline-flex items-center gap-2 text-[13px] font-medium text-accent hover:text-[#18543B] transition">
              {(t.nav as any).howItWorks || 'How it works'}
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent mb-3">{s.n}</p>
                <h3 className="text-[17px] font-semibold text-ink mb-2">{s.title}</h3>
                <p className="text-[14px] leading-7 text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-line py-14 sm:py-16">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{t.landing.featuresEyebrow}</p>
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink mb-10">{t.landing.featuresTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <article key={f.title} className="rounded-2xl border border-line bg-paper/50 p-6">
                <h3 className="text-[16px] font-semibold text-ink mb-2">{f.title}</h3>
                <p className="text-[14px] leading-7 text-muted">{f.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SEO content / value */}
        <section className="border-t border-line py-14 sm:py-16">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{(t.landing as any).featuresEyebrow}</p>
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink mb-4">{(t.landing as any).seoTitle}</h2>
          <p className="max-w-3xl text-[15px] leading-7 text-muted mb-8">{(t.landing as any).seoIntro}</p>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: (t.landing as any).seo1Title, desc: (t.landing as any).seo1Desc },
              { title: (t.landing as any).seo2Title, desc: (t.landing as any).seo2Desc },
              { title: (t.landing as any).seo3Title, desc: (t.landing as any).seo3Desc },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <h3 className="text-[16px] font-semibold text-ink mb-2">{item.title}</h3>
                <p className="text-[14px] leading-7 text-muted">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Levels + Privacy */}
        <section className="border-t border-line py-14 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{t.landing.levelsEyebrow}</p>
              <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink mb-4">{t.landing.levelsTitle}</h2>
              <p className="text-[15px] leading-7 text-muted mb-6 max-w-lg">{t.landing.levelsDesc}</p>
              <ul className="flex flex-col gap-3">
                {[{k:'A', label: t.landing.levelA}, {k:'B', label: t.landing.levelB}, {k:'C', label: t.landing.levelC}].map((lv) => (
                  <li key={lv.k} className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft font-mono text-[12px] font-medium text-accent">{lv.k}</span>
                    <span className="text-[14px] font-medium text-ink">{lv.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#DCE8E1] bg-[#F5F9F7] dark:bg-[#16201B] dark:border-[#2E4A3D] p-7 sm:p-8">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white dark:bg-[#1d2a24] border border-[#DCE8E1] dark:border-[#2E4A3D] text-accent">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>
              </div>
              <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-ink mb-2">{t.landing.privacyTitle}</h3>
              <p className="text-[14px] leading-7 text-[#557063] dark:text-[#9FB5A8]">{t.landing.privacyDesc}</p>
              <a href="/app" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#18543B]">
                {t.landing.cta}
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-line py-14 sm:py-16">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{(t.landing as any).faqEyebrow}</p>
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink mb-8">{(t.landing as any).faqTitle}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { q: (t.landing as any).faq1Q, a: (t.landing as any).faq1A },
              { q: (t.landing as any).faq2Q, a: (t.landing as any).faq2A },
              { q: (t.landing as any).faq3Q, a: (t.landing as any).faq3A },
              { q: (t.landing as any).faq4Q, a: (t.landing as any).faq4A },
            ].map((item) => (
              <details key={item.q} className="group rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <summary className="cursor-pointer list-none pr-6 text-[15px] font-semibold text-ink leading-6 marker:content-none">
                  <span className="flex items-start justify-between gap-4">
                    <span>{item.q}</span>
                    <span className="mt-0.5 text-muted transition group-open:rotate-45" aria-hidden="true">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-[14px] leading-7 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="border-t border-line pt-6 pb-4 text-center font-mono text-[11px] tracking-[0.02em] text-muted">
          {t.landing.footer}
        </footer>
      </main>
    </div>
  );
}

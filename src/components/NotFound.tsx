import { useEffect, useState } from 'react';
import { getT, type Lang } from '@/i18n';
import SiteHeader from './SiteHeader';

export default function NotFound({ initialLang = 'es' }: { initialLang?: Lang } = {}) {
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



  const copy = lang === 'es'
    ? {
        eyebrow: 'Error 404',
        title: 'Esta página no existe.',
        body: 'El enlace puede estar roto o la página se movió. Puedes volver al inicio o abrir la herramienta para analizar tu portafolio.',
        home: 'Ir al inicio',
        app: 'Abrir analizador',
      }
    : {
        eyebrow: 'Error 404',
        title: 'This page does not exist.',
        body: 'The link may be broken or the page may have moved. You can go back home or open the tool to review your portfolio.',
        home: 'Go home',
        app: 'Open analyzer',
      };

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-[#111213] dark:text-[#ECEAE6]">
      <main className="mx-auto max-w-[1200px] px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <SiteHeader lang={lang} onLangChange={setLang} />

        <section className="mx-auto max-w-2xl py-16 sm:py-24 text-center">
          <div className="mb-6 flex flex-col items-center">
            <span className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Error</span>
            <p className="font-mono text-[clamp(80px,14vw,128px)] font-bold leading-none tracking-[-0.04em] text-ink/90 tabular-nums dark:text-[#ECEAE6]/90">404</p>
          </div>
          <h1 className="text-[clamp(28px,4vw,44px)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink text-balance dark:text-[#ECEAE6]">{copy.title}</h1>
          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-7 text-muted sm:text-[17px]">{copy.body}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="/" className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#18543B]">
              {copy.home}
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a href="/app" className="inline-flex items-center rounded-xl border border-line-strong bg-white px-6 py-3.5 text-[14px] font-medium text-ink transition hover:border-stone-400 dark:bg-transparent dark:text-[#ECEAE6]">
              {copy.app}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

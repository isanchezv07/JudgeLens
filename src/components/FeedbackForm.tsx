import { useEffect, useState } from 'react';
import { getT, type Lang } from '@/i18n';
import LanguageToggle from './LanguageToggle';

const ACCESS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY || '';

export default function FeedbackForm() {
  const [lang, setLang] = useState<Lang>('es');
  const t = getT(lang);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('ai');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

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

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!message.trim()) { setError(t.feedback.errorRequired); return; }
    if (!ACCESS_KEY) { setError(t.feedback.errorMissingKey); return; }

    setStatus('loading');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `[JudgeLens] Feedback: ${category}`,
          from_name: name || 'Usuario (anónimo)',
          email: email || undefined,
          category,
          message,
          page: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || t.feedback.error);
      }
      setStatus('success');
      setMessage('');
    } catch (err: any) {
      setStatus('error');
      setError(err?.message || t.feedback.error);
    }
  }

  function reset() {
    setStatus('idle');
    setError('');
    setMessage('');
  }

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-[#111213] dark:text-[#ECEAE6]">
      <main className="mx-auto max-w-[920px] px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <nav className="mb-12 flex items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-[11px] font-bold tracking-[0.08em] text-paper px-1">JL</div>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="text-[14px] font-semibold tracking-[-0.01em] text-ink">{(t.nav as any).brand || 'JudgeLens'}</span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase mt-1">{t.nav.tool}</span>
              </div>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" className="hidden sm:inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.home}</a>
            <a href="/how-it-works" className="hidden md:inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{(t.nav as any).howItWorks || 'How it works'}</a>
            <a href="/app" className="inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.try}</a>
            <a href="/terms" className="hidden lg:inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{(t.nav as any).terms || 'Terms'}</a>
            <LanguageToggle lang={lang} onChange={setLang} />
            <button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-white text-muted transition hover:text-ink hover:border-stone-400" aria-label="Toggle theme" title="Theme">
              <svg className="hidden h-[18px] w-[18px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M17.01 17.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M17.01 6.99l1.77-1.77"/></svg>
              <svg className="block h-[18px] w-[18px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3c.2 0 .4 0 .6.02A7 7 0 0 0 21 12.17c0 .21.01.41 0 .62Z"/></svg>
            </button>
          </div>
        </nav>

        <header className="mb-8 max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase mb-3">{t.feedback.eyebrow}</p>
          <h1 className="text-[clamp(30px,4.8vw,52px)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink text-balance">
            {t.feedback.title} <span className="text-accent">{t.feedback.titleAccent}</span>
          </h1>
          <p className="mt-4 text-[15px] leading-7 text-muted sm:text-base">{t.feedback.subtitle}</p>
        </header>

        <div className="rounded-2xl border border-line bg-white p-5 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          {status === 'success' ? (
            <div className="py-10 text-center animate-fade-up">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m5 12 4 4 10-10"/></svg>
              </div>
              <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink">{t.feedback.successTitle}</h2>
              <p className="mt-2 text-[14px] leading-7 text-muted max-w-md mx-auto">{t.feedback.successDesc}</p>
              <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-2 rounded-xl border border-line-strong bg-white px-5 py-3 text-[14px] font-medium text-ink hover:border-stone-400 transition">
                {t.feedback.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-medium text-ink">{t.feedback.name}</span>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-line-strong bg-paper px-3.5 py-3 text-[14px] text-ink placeholder:text-[#A8A8A3] outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10" placeholder={lang === 'es' ? 'Tu nombre' : 'Your name'} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-medium text-ink">{t.feedback.email}</span>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-line-strong bg-paper px-3.5 py-3 text-[14px] text-ink placeholder:text-[#A8A8A3] outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10" placeholder={lang === 'es' ? 'tu@correo.com' : 'you@email.com'} />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-ink">{t.feedback.category}</span>
                <div className="relative">
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full appearance-none rounded-xl border border-line-strong bg-paper px-3.5 py-3 pr-10 text-[14px] text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10">
                    <option value="page">{t.feedback.cat_page}</option>
                    <option value="ai">{t.feedback.cat_ai}</option>
                    <option value="idea">{t.feedback.cat_idea}</option>
                    <option value="bug">{t.feedback.cat_bug}</option>
                    <option value="other">{t.feedback.cat_other}</option>
                  </select>
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted text-sm">▾</span>
                </div>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-ink">{t.feedback.message} <span className="text-red-500">*</span></span>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={6} required className="w-full rounded-xl border border-line-strong bg-paper px-3.5 py-3 text-[14px] text-ink placeholder:text-[#A8A8A3] outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10 resize-y" placeholder={t.feedback.messagePlaceholder} />
              </label>

              <p className="text-[12px] leading-5 text-muted">{t.feedback.privacyNote}</p>

              {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] leading-6 text-red-700" role="alert">{error}</div>}

              <button type="submit" disabled={status === 'loading'} className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#18543B] disabled:cursor-not-allowed disabled:opacity-45">
                {status === 'loading' ? (<><span className="inline-block h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin-slow" />{t.feedback.sending}</>) : t.feedback.send}
              </button>
            </form>
          )}
        </div>

        <footer className="mt-10 border-t border-line pt-6 pb-2 text-center font-mono text-[11px] tracking-[0.02em] text-muted">
          {t.feedback.footer}
        </footer>
      </main>
    </div>
  );
}

import { getT, type Lang } from '@/i18n';
import LanguageToggle from './LanguageToggle';

type Props = {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  active?: 'home' | 'app' | 'how' | 'terms' | 'feedback';
};

export default function SiteHeader({ lang, onLangChange, active }: Props) {
  const t = getT(lang);

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  }

  const linkBase = 'inline-flex h-10 items-center rounded-xl px-3 text-[13px] font-medium transition whitespace-nowrap';
  const linkIdle = 'text-muted hover:text-ink';
  const linkActive = 'text-ink';

  return (
    <nav className="mb-10 flex h-[52px] items-center justify-between gap-4 border-b border-line pb-5 box-content" aria-label="Primary">
      <a href="/" className="flex items-center gap-3 shrink-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ink px-1 text-[11px] font-bold tracking-[0.08em] text-paper">JL</div>
        <div className="hidden sm:flex flex-col leading-none">
          <span className="text-[14px] font-semibold tracking-[-0.01em] text-ink whitespace-nowrap">{(t.nav as any).brand || 'JudgeLens'}</span>
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted whitespace-nowrap">{t.nav.tool}</span>
        </div>
      </a>
      <div className="flex items-center gap-2 shrink-0">
        <a href="/" className={`${linkBase} ${active === 'home' ? linkActive : linkIdle} hidden sm:inline-flex`}>{t.nav.home}</a>
        <a href="/how-it-works" className={`${linkBase} ${active === 'how' ? linkActive : linkIdle} hidden md:inline-flex`}>{(t.nav as any).howItWorks || 'How it works'}</a>
        <a href="/app" className={`${linkBase} ${active === 'app' ? linkActive : linkIdle} hidden sm:inline-flex`}>{t.nav.try}</a>
        <a href="/terms" className={`${linkBase} ${active === 'terms' ? linkActive : linkIdle} hidden lg:inline-flex`}>{(t.nav as any).terms || 'Terms'}</a>
        <a href="/feedback" className={`${linkBase} ${active === 'feedback' ? linkActive : linkIdle} inline-flex`}>{(t.nav as any).feedback || 'Feedback'}</a>
        <LanguageToggle lang={lang} onChange={onLangChange} />
        <button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-white text-muted transition hover:border-stone-400 hover:text-ink" aria-label="Toggle theme" title="Theme">
          <svg className="hidden h-[18px] w-[18px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M17.01 17.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M17.01 6.99l1.77-1.77"/></svg>
          <svg className="block h-[18px] w-[18px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3c.2 0 .4 0 .6.02A7 7 0 0 0 21 12.17c0 .21.01.41 0 .62Z"/></svg>
        </button>
      </div>
    </nav>
  );
}

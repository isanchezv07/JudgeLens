import type { Lang } from '@/i18n';

export default function LanguageToggle({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  function set(next: Lang) {
    try { localStorage.setItem('lang', next); } catch {}
    try { document.cookie = `lang=${next};path=/;max-age=31536000;samesite=lax`; } catch {}
    document.documentElement.lang = next;
    onChange(next);
  }
  return (
    <div className="inline-flex items-center rounded-xl border border-line-strong bg-white p-1 text-[12px] font-medium">
      {(['es', 'en'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => set(l)}
          className={`min-h-[36px] min-w-[40px] px-2.5 py-2 rounded-lg transition ${lang === l ? 'bg-ink text-paper' : 'text-muted hover:text-ink'}`}
          aria-pressed={lang === l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

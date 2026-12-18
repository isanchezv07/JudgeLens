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
    { n: '01', title: h.s1Title, desc: h.s1Desc, you: h.s1You, sys: h.s1System, icon: 'config' },
    { n: '02', title: h.s2Title, desc: h.s2Desc, you: h.s2You, sys: h.s2System, icon: 'pdf' },
    { n: '03', title: h.s3Title, desc: h.s3Desc, you: h.s3You, sys: h.s3System, icon: 'send' },
    { n: '04', title: h.s4Title, desc: h.s4Desc, you: h.s4You, sys: h.s4System, icon: 'server' },
    { n: '05', title: h.s5Title, desc: h.s5Desc, you: h.s5You, sys: h.s5System, icon: 'ai' },
    { n: '06', title: h.s6Title, desc: h.s6Desc, you: h.s6You, sys: h.s6System, icon: 'result' },
  ];

  const tech = [
    { title: h.tech1Title, desc: h.tech1Desc, icon: 'request' },
    { title: h.tech2Title, desc: h.tech2Desc, icon: 'shield' },
    { title: h.tech3Title, desc: h.tech3Desc, icon: 'prompt' },
    { title: h.tech4Title, desc: h.tech4Desc, icon: 'provider' },
    { title: h.tech5Title, desc: h.tech5Desc, icon: 'json' },
    { title: h.tech6Title, desc: h.tech6Desc, icon: 'cost' },
  ];

  const flowDetail = [
    { label: h.flowStep1Label, text: h.flowStep1Text, icon: 'browser' },
    { label: h.flowStep2Label, text: h.flowStep2Text, icon: 'server' },
    { label: h.flowStep3Label, text: h.flowStep3Text, icon: 'prompt' },
    { label: h.flowStep4Label, text: h.flowStep4Text, icon: 'ai' },
    { label: h.flowStep5Label, text: h.flowStep5Text, icon: 'json' },
    { label: h.flowStep6Label, text: h.flowStep6Text, icon: 'result' },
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
            <a href="/" className="hidden sm:inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.home}</a>
            <a href="/app" className="inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.try}</a>
            <a href="/terms" className="hidden lg:inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{(t.nav as any).terms || 'Terms'}</a>
            <a href="/feedback" className="inline-flex items-center rounded-xl px-3 py-2.5 text-[13px] font-medium text-muted hover:text-ink transition">{t.nav.feedback}</a>
            <LanguageToggle lang={lang} onChange={setLang} />
            <button type="button" onClick={toggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-white text-muted transition hover:text-ink hover:border-stone-400" aria-label="Toggle theme" title="Theme">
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

        {/* Flow map */}
        <section className="border-t border-line py-10 sm:py-14">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{h.diagramTitle}</p>
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-7 lg:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04)] overflow-x-auto">
            <div className="min-w-[980px]">
              {/* Phase labels */}
              <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] gap-3 mb-4">
                <PhaseLabel color="green">{lang === 'es' ? 'Tu lado' : 'Your side'}</PhaseLabel>
                <div />
                <PhaseLabel color="neutral">{lang === 'es' ? 'Tu navegador' : 'Your browser'}</PhaseLabel>
                <div />
                <PhaseLabel color="neutral">{lang === 'es' ? 'Servidor JudgeLens' : 'JudgeLens server'}</PhaseLabel>
                <div />
                <PhaseLabel color="amber">{lang === 'es' ? 'IA externa' : 'External AI'}</PhaseLabel>
                <div />
                <PhaseLabel color="green">{lang === 'es' ? 'Resultado' : 'Result'}</PhaseLabel>
              </div>

              {/* Nodes */}
              <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-3">
                <Node step="1" icon="user" title={h.flow.you} subtitle={lang === 'es' ? 'Elige premio, nivel y sube tu PDF' : 'Pick award, level and upload your PDF'} tone="accent" />
                <Arrow label={lang === 'es' ? 'configuras' : 'you set up'} />
                <Node step="2" icon="browser" title={h.flow.browser} subtitle={lang === 'es' ? 'Valida el archivo y arma la solicitud' : 'Validates the file and builds the request'} tone="neutral" />
                <Arrow label={h.flow.pdf} />
                <Node step="3" icon="server" title={h.flow.server} subtitle={lang === 'es' ? 'Construye el prompt y llama a la IA' : 'Builds the prompt and calls the AI'} tone="neutral" />
                <Arrow label={`${h.flow.pdf} + ${h.flow.key}`} />
                <Node step="4" icon="ai" title={h.flow.ai} subtitle={lang === 'es' ? 'Lee el PDF y evalúa los criterios' : 'Reads the PDF and evaluates criteria'} tone="warm" />
                <Arrow label={h.flow.json} />
                <Node step="5" icon="result" title={h.flow.back} subtitle={lang === 'es' ? 'Puntaje, brechas y sugerencias claras' : 'Score, gaps and clear suggestions'} tone="accent" />
              </div>

              {/* Legend / details */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-line bg-paper/50 p-4">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase mb-2">{lang === 'es' ? 'Proveedores soportados' : 'Supported providers'}</p>
                  <div className="flex flex-wrap gap-2">
                    <Pill color="blue">{h.flow.gemini}</Pill>
                    <Pill color="green">{h.flow.openai}</Pill>
                    <Pill color="warm">{h.flow.claude}</Pill>
                  </div>
                  <p className="mt-2.5 text-[12px] leading-5 text-muted">{lang === 'es' ? 'Solo se usa el que tú eliges.' : 'Only the one you pick is used.'}</p>
                </div>
                <div className="rounded-xl border border-line bg-paper/50 p-4">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase mb-2">{lang === 'es' ? 'Va en la solicitud' : 'Sent in the request'}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {['PDF', lang === 'es' ? 'premio' : 'award', lang === 'es' ? 'nivel' : 'level', 'provider', 'model', 'API key'].map((tag) => (
                      <span key={tag} className="inline-flex rounded-md border border-line bg-white px-2 py-1 font-mono text-[10px] text-muted dark:bg-[#1d1f22]">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-[#DCE8E1] bg-[#F5F9F7] dark:bg-[#16201B] dark:border-[#2E4A3D] p-4">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-accent uppercase mb-2">{lang === 'es' ? 'No se guarda' : 'Not stored'}</p>
                  <p className="text-[13px] leading-6 text-[#557063] dark:text-[#9FB5A8]">{lang === 'es' ? 'Ni tu API key ni tu PDF se guardan en base de datos por este flujo.' : 'Neither your API key nor your PDF is stored in a database by this flow.'}</p>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-[12px] text-muted">{lang === 'es' ? 'En móvil puedes deslizar el diagrama horizontalmente.' : 'On mobile you can scroll the diagram horizontally.'}</p>
        </section>

        {/* Detailed request diagram */}
        <section className="border-t border-line py-10 sm:py-14">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{h.flowDetailEyebrow}</p>
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink mb-8">{h.flowDetailTitle}</h2>
          <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <div className="space-y-0">
                {flowDetail.map((s, i) => (
                  <div key={s.label} className="grid grid-cols-[44px_1fr] gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent border border-[#DCE8E1] dark:border-[#2E4A3D]">
                        <StepIcon name={s.icon} />
                      </div>
                      {i < flowDetail.length - 1 && <div className="w-px flex-1 bg-line-strong min-h-[18px]" />}
                    </div>
                    <div className={`pb-5 ${i < flowDetail.length - 1 ? 'border-b border-dashed border-line mb-5' : ''}`}>
                      <p className="font-mono text-[11px] tracking-[0.08em] text-accent mb-1">{s.label}</p>
                      <p className="text-[14px] leading-7 text-muted">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-paper/60 p-5">
                <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase mb-3">POST /api/analyze (FormData)</p>
                <div className="space-y-2 font-mono text-[12px] text-ink">
                  {['portfolio: PDF (<=15MB)', 'awardType', 'eventLevel: A|B|C', 'provider: gemini|openai|claude', 'model', 'apiKey'].map((f) => (
                    <div key={f} className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 dark:bg-[#1d1f22]">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      <span className="break-all">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-[#DCE8E1] bg-[#F5F9F7] dark:bg-[#16201B] dark:border-[#2E4A3D] p-5">
                <p className="font-mono text-[10px] tracking-[0.12em] text-accent uppercase mb-2">{lang === 'es' ? 'Respuesta' : 'Response'}</p>
                <p className="text-[13px] leading-6 text-[#557063] dark:text-[#9FB5A8]">JSON · {lang === 'es' ? 'normalizado' : 'normalized'} · <span className="font-mono">Cache-Control: no-store</span></p>
                <p className="mt-2 text-[12px] leading-6 text-[#557063] dark:text-[#9FB5A8]">{lang === 'es' ? 'Incluye puntaje, veredicto, brechas, fortalezas, acciones y preguntas.' : 'Includes score, verdict, gaps, strengths, actions and questions.'}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Prompt assembly */}
        <section className="border-t border-line py-10 sm:py-14">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{h.promptEyebrow}</p>
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink mb-3">{h.promptTitle}</h2>
          <p className="max-w-3xl text-[15px] leading-7 text-muted mb-8">{h.promptSubtitle}</p>

          <div className="grid gap-4 lg:grid-cols-[280px_1fr_280px] items-start">
            {/* Inputs */}
            <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase mb-3">{h.promptInputsTitle}</p>
              <div className="space-y-2.5">
                {[h.promptInput1, h.promptInput2, h.promptInput3].map((it: string, i: number) => (
                  <div key={i} className="flex gap-2.5 text-[13px] leading-6 text-muted">
                    <span className="mt-[2px] flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md bg-amber-50 border border-amber-200 text-amber-700 font-mono text-[10px] dark:bg-[#2A2416] dark:border-[#5A4A24] dark:text-[#E6C97A]">{i + 1}</span>
                    <span>{it}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-line">
                <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase mb-2">{h.promptUserTitle}</p>
                <p className="text-[12px] leading-6 text-muted">{h.promptUserDesc}</p>
              </div>
            </div>

            {/* Assembly */}
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between gap-3 mb-4">
                <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">{h.promptAssemblyTitle}</p>
                <span className="rounded-md bg-paper border border-line px-2 py-1 font-mono text-[10px] text-muted">buildPrompt(award, level)</span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#CFE0D7] bg-[#F5F9F7] dark:bg-[#16201B] dark:border-[#2E4A3D] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <p className="text-[13px] font-semibold text-ink">{h.promptSharedTitle}</p>
                  </div>
                  <p className="text-[12px] leading-6 text-[#557063] dark:text-[#9FB5A8] mb-3">{h.promptSharedDesc}</p>
                  <ul className="space-y-1.5">
                    {(h.promptSharedItems || []).map((it: string) => (
                      <li key={it} className="flex items-start gap-2 text-[12px] leading-5 text-[#3E5E51] dark:text-[#9DD9BA]">
                        <span className="mt-[6px] h-1 w-1 rounded-full bg-accent flex-shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/40 dark:bg-[#2A2416]/40 dark:border-[#5A4A24] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <p className="text-[13px] font-semibold text-ink">{h.promptSpecificTitle}</p>
                  </div>
                  <p className="text-[12px] leading-6 text-muted mb-3">{h.promptSpecificDesc}</p>
                  <ul className="space-y-1.5">
                    {(h.promptSpecificItems || []).map((it: string) => (
                      <li key={it} className="flex items-start gap-2 text-[12px] leading-5 text-muted">
                        <span className="mt-[6px] h-1 w-1 rounded-full bg-amber-500 flex-shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center">
                <div className="flex items-center gap-3 text-muted">
                  <span className="h-px w-10 bg-line-strong" />
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
                  <span className="font-mono text-[10px] tracking-[0.08em] uppercase">shared + specific</span>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
                  <span className="h-px w-10 bg-line-strong" />
                </div>
              </div>
              <div className="mt-4 rounded-xl border border-line-strong bg-ink/[0.02] dark:bg-white/[0.02] p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[10px] tracking-[0.1em] text-accent uppercase">system prompt</span>
                  <span className="text-[11px] text-muted">· {h.promptOutputTitle}</span>
                </div>
                <p className="text-[13px] leading-6 text-muted">{h.promptOutputDesc}</p>
              </div>
            </div>

            {/* Output */}
            <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase mb-3">{h.promptSendTitle}</p>
              <div className="space-y-3">
                <ProviderSend name="Gemini" color="blue" text={h.promptSendGemini} />
                <ProviderSend name="OpenAI" color="green" text={h.promptSendOpenai} />
                <ProviderSend name="Claude" color="warm" text={h.promptSendClaude} />
              </div>
            </div>
          </div>
          <p className="mt-4 text-[12px] leading-6 text-muted max-w-4xl border-l-2 border-line-strong pl-3">{h.promptNote}</p>
        </section>

        {/* Steps */}
        <section className="border-t border-line py-10 sm:py-14">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{h.stepsEyebrow}</p>
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink mb-8">{h.stepsTitle}</h2>
          <div className="space-y-4">
            {steps.map((s, idx) => (
              <div key={s.n} className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
                  <div className="flex items-start gap-4 lg:w-[58%]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <StepIcon name={s.icon} />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-accent mb-1">{s.n}</p>
                      <h3 className="text-[18px] font-semibold text-ink mb-2 leading-snug">{s.title}</h3>
                      <p className="text-[14px] leading-7 text-muted">{s.desc}</p>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:w-[42%]">
                    <MiniCard label={lang === 'es' ? 'Tú' : 'You'} text={s.you} tone="neutral" />
                    <MiniCard label={lang === 'es' ? 'Sistema' : 'System'} text={s.sys} tone="accent" />
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <div className="mt-4 flex items-center gap-3 pl-2 text-muted/60">
                    <div className="h-5 w-px bg-line-strong ml-5" />
                    <span className="text-[11px] font-mono tracking-[0.08em] uppercase">{lang === 'es' ? 'siguiente' : 'next'}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* What goes / comes / stored */}
        <section className="border-t border-line py-10 sm:py-14">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{h.detailEyebrow}</p>
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink mb-8">{h.detailTitle}</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            <InfoList title={h.sendTitle} items={[h.send1, h.send2, h.send3, h.send4]} tone="neutral" icon="up" />
            <InfoList title={h.backTitle} items={[h.back1, h.back2, h.back3, h.back4]} tone="accent" icon="down" />
            <InfoList title={h.noStoreTitle} items={[h.noStore1, h.noStore2, h.noStore3, h.noStore4]} tone="safe" icon="lock" />
          </div>
        </section>

        {/* Technical */}
        <section className="border-t border-line py-10 sm:py-14">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-3">{h.techEyebrow}</p>
          <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-ink mb-8">{h.techTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tech.map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-paper/40 p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-line text-muted dark:bg-[#1d1f22]">
                  <StepIcon name={item.icon} />
                </div>
                <h3 className="text-[15px] font-semibold text-ink mb-1.5">{item.title}</h3>
                <p className="text-[13px] leading-6 text-muted">{item.desc}</p>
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
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white dark:bg-[#1d2a24] border border-amber-200 dark:border-[#5A4A24] text-amber-700 dark:text-[#E6C97A]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 8v5"/><path d="M12 16h.01"/><path d="M10.3 4.5h3.4L22 19a1 1 0 0 1-.9 1.5H2.9A1 1 0 0 1 2 19l8.3-14.5Z"/></svg>
              </div>
              <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink mb-2">{h.limitsTitle}</h2>
              <p className="text-[14px] leading-7 text-muted">{h.limitsDesc}</p>
              <div className="mt-4 rounded-xl border border-amber-200/70 bg-white/60 p-4 dark:bg-[#1d2a24]/60 dark:border-[#5A4A24]">
                <p className="text-[13px] font-semibold text-ink">{h.costTitle}</p>
                <p className="mt-1 text-[13px] leading-6 text-muted">{h.costBody}</p>
              </div>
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

function PhaseLabel({ color, children }: { color: 'green' | 'neutral' | 'amber'; children: any }) {
  const cls = {
    green: 'text-accent bg-accent-soft border-[#DCE8E1] dark:border-[#2E4A3D]',
    neutral: 'text-muted bg-stone-100/80 border-line dark:bg-[#1d1f22]',
    amber: 'text-amber-700 bg-amber-50 border-amber-200/70 dark:text-[#E6C97A] dark:bg-[#2A2416] dark:border-[#5A4A24]',
  }[color];
  return (
    <div className={`flex items-center justify-center rounded-lg border px-2 py-1.5 ${cls}`}>
      <span className="font-mono text-[9px] tracking-[0.12em] uppercase font-medium">{children}</span>
    </div>
  );
}

function Node({ icon, title, subtitle, tone, step }: { icon: string; title: string; subtitle: string; tone: 'neutral' | 'accent' | 'warm'; step: string }) {
  const cls = tone === 'accent'
    ? 'border-[#CFE0D7] bg-[#F5F9F7] dark:bg-[#16201B] dark:border-[#2E4A3D]'
    : tone === 'warm'
      ? 'border-amber-200/80 bg-amber-50/50 dark:bg-[#2A2416]/50 dark:border-[#5A4A24]'
      : 'border-line bg-[#FBFAF7] dark:bg-[#1A1C1E]';
  const iconCls = tone === 'accent'
    ? 'bg-accent text-white'
    : tone === 'warm'
      ? 'bg-amber-100 text-amber-800 dark:bg-[#3A2F14] dark:text-[#E6C97A]'
      : 'bg-white dark:bg-[#1d1f22] border border-line text-muted';
  const numCls = tone === 'accent' ? 'text-accent/70' : tone === 'warm' ? 'text-amber-600/70 dark:text-[#E6C97A]/70' : 'text-muted/60';
  return (
    <div className={`relative rounded-2xl border p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] ${cls}`}>
      <span className={`absolute top-3 right-3 font-mono text-[10px] font-medium ${numCls}`}>{step}</span>
      <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${iconCls}`}>
        <NodeIcon name={icon} />
      </div>
      <p className="text-[14px] font-semibold text-ink leading-snug pr-4">{title}</p>
      <p className="mt-1.5 text-[12px] leading-5 text-muted">{subtitle}</p>
    </div>
  );
}

function Arrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 px-0.5 text-muted min-w-[76px]">
      {label ? (
        <span className="font-mono text-[9px] tracking-[0.04em] text-muted/90 uppercase text-center leading-4 max-w-[96px] bg-paper px-1.5 py-0.5 rounded">
          {label}
        </span>
      ) : <span className="h-[18px]" />}
      <div className="flex items-center w-full">
        <div className="h-px flex-1 bg-line-strong" />
        <svg className="w-3 h-3 text-muted/70 -ml-px flex-shrink-0" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M2 2l4 4-4 4" />
        </svg>
      </div>
    </div>
  );
}

function Pill({ color, children }: { color: 'blue' | 'green' | 'warm'; children: any }) {
  const styles = {
    blue: 'bg-sky-50/70 border-sky-100 text-sky-700 dark:bg-[#14222C] dark:border-[#243B4A] dark:text-[#9DC7EA]',
    green: 'bg-emerald-50/70 border-emerald-100 text-emerald-700 dark:bg-[#142A20] dark:border-[#244235] dark:text-[#8DD7B2]',
    warm: 'bg-amber-50/70 border-amber-200 text-amber-700 dark:bg-[#2A2416] dark:border-[#5A4A24] dark:text-[#E6C97A]',
  }[color];
  return <span className={`inline-flex rounded-lg border px-2.5 py-1.5 text-[11px] font-medium ${styles}`}>{children}</span>;
}

function MiniCard({ label, text, tone }: { label: string; text: string; tone: 'neutral' | 'accent' }) {
  const cls = tone === 'accent'
    ? 'border-[#DCE8E1] bg-[#F7FAF8] dark:bg-[#16201B] dark:border-[#2E4A3D]'
    : 'border-line bg-paper/60';
  return (
    <div className={`rounded-xl border p-3.5 ${cls}`}>
      <p className={`font-mono text-[10px] tracking-[0.12em] uppercase mb-1.5 ${tone === 'accent' ? 'text-accent' : 'text-muted'}`}>{label}</p>
      <p className="text-[12px] leading-6 text-muted">{text}</p>
    </div>
  );
}

function InfoList({ title, items, tone, icon }: { title: string; items: string[]; tone: 'neutral' | 'accent' | 'safe'; icon: 'up' | 'down' | 'lock' }) {
  const box = tone === 'safe'
    ? 'border-[#DCE8E1] bg-[#F5F9F7] dark:bg-[#16201B] dark:border-[#2E4A3D]'
    : 'border-line bg-white';
  const dot = tone === 'safe' ? 'bg-accent' : tone === 'accent' ? 'bg-ink/50' : 'bg-amber-500';
  const iconColor = tone === 'safe' ? 'text-accent bg-white border-[#DCE8E1] dark:bg-[#1d2a24] dark:border-[#2E4A3D]' : 'text-muted bg-paper border-line dark:bg-[#1d1f22]';
  return (
    <div className={`rounded-2xl border p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] ${box}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg border ${iconColor}`}>
          {icon === 'up' && <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>}
          {icon === 'down' && <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>}
          {icon === 'lock' && <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>}
        </div>
        <h3 className="text-[16px] font-semibold text-ink">{title}</h3>
      </div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[13px] leading-6 text-muted">
            <span className={`mt-[8px] h-1.5 w-1.5 rounded-full flex-shrink-0 ${dot}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProviderSend({ name, color, text }: { name: string; color: 'blue' | 'green' | 'warm'; text: string }) {
  const styles = {
    blue: 'border-sky-100 bg-sky-50/40 dark:bg-[#14222C] dark:border-[#243B4A]',
    green: 'border-emerald-100 bg-emerald-50/40 dark:bg-[#142A20] dark:border-[#244235]',
    warm: 'border-amber-200/80 bg-amber-50/40 dark:bg-[#2A2416] dark:border-[#5A4A24]',
  }[color];
  const dot = { blue: 'bg-sky-500', green: 'bg-emerald-500', warm: 'bg-amber-500' }[color];
  return (
    <div className={`rounded-xl border p-3 ${styles}`}>
      <div className="flex items-center gap-2 mb-1.5">
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
        <p className="text-[12px] font-semibold text-ink">{name}</p>
      </div>
      <p className="text-[11px] leading-5 text-muted">{text}</p>
    </div>
  );
}

function NodeIcon({ name }: { name: string }) {
  const c = "h-4 w-4";
  if (name === 'user') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>;
  if (name === 'browser') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18"/></svg>;
  if (name === 'server') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="3" width="16" height="6" rx="1.5"/><rect x="4" y="15" width="16" height="6" rx="1.5"/><path d="M8 6h.01M8 18h.01"/></svg>;
  if (name === 'ai') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3v3"/><path d="M12 18v3"/><path d="M3 12h3"/><path d="M18 12h3"/><circle cx="12" cy="12" r="4"/><path d="m6.5 6.5 2 2M15.5 15.5l2 2M17.5 6.5l-2 2M8.5 15.5l-2 2"/></svg>;
  if (name === 'result') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 11l2 2 4-5"/><path d="M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"/></svg>;
  return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/></svg>;
}

function StepIcon({ name }: { name: string }) {
  const c = "h-5 w-5";
  if (name === 'config') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19 12a7 7 0 0 0-.1-1l2.1-1.6-1.5-2.6-2.4 1a7 7 0 0 0-1.7-1l-.3-2.6h-3l-.3 2.6c-.6.2-1.2.6-1.7 1l-2.4-1-1.5 2.6L5.1 11a7 7 0 0 0 0 2l-2.1 1.6 1.5 2.6 2.4-1c.5.4 1.1.8 1.7 1l.3 2.6h3l.3-2.6c.6-.2 1.2-.6 1.7-1l2.4 1 1.5-2.6L18.9 13c.1-.3.1-.7.1-1Z"/></svg>;
  if (name === 'pdf') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-5-5Z"/><path d="M14 2v5h5"/><path d="M9 14h2.5M9 17h5"/></svg>;
  if (name === 'send') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>;
  if (name === 'server') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="3" width="16" height="6" rx="1.5"/><rect x="4" y="15" width="16" height="6" rx="1.5"/><path d="M8 6h.01M8 18h.01"/></svg>;
  if (name === 'ai') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="4"/><path d="m6.5 6.5 2 2M15.5 15.5l2 2M17.5 6.5l-2 2M8.5 15.5l-2 2"/></svg>;
  if (name === 'result') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 11l2 2 4-5"/><path d="M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"/></svg>;
  if (name === 'request') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 8h10M7 12h6"/><rect x="3" y="4" width="18" height="16" rx="2"/></svg>;
  if (name === 'shield') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3 20 6v6c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V6l8-3Z"/><path d="m9 12 2 2 4-5"/></svg>;
  if (name === 'prompt') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>;
  if (name === 'provider') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 15a4 4 0 0 0 4 4h9a5 5 0 1 0-.1-10A5 5 0 0 0 6.4 7 4 4 0 0 0 3 11"/></svg>;
  if (name === 'json') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 8 4 12l4 4M16 8l4 4-4 4M13 7l-2 10"/></svg>;
  if (name === 'cost') return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.5-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.4 6 4.3 0 1.4-1.3 2.5-3 2.5-1.6 0-2.8-.6-3.4-1.8M12 6v2M12 16v2"/></svg>;
  return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/></svg>;
}

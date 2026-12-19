import { useEffect, useMemo, useRef, useState } from 'react';
import { getT, type Lang } from '@/i18n';
import SiteHeader from './SiteHeader';

type Provider = 'gemini' | 'openai' | 'claude';
type EventLevel = 'A' | 'B' | 'C';

type Props = {
  awards: string[];
  initialLang: Lang;
};

type AnalysisResult = {
  score?: number | string;
  verdict?: string;
  award_requested?: string;
  portfolio_compliance?: { page_limit?: string; content_coverage?: string; evidence_quality?: string; };
  analysis?: string;
  unified_gap?: string;
  critical_missing?: string[];
  rule_violations?: string[];
  strengths?: string[];
  next_actions?: string[];
  suggestions?: Record<string, Array<Record<string, string>>>;
  judge_questions?: Array<Record<string, string>> | Record<string, Array<Record<string, string>>>;
  [key: string]: unknown;
};

type Preset = { label: string; value: string; note: string };

const MODEL_PRESETS: Record<Provider, Preset[]> = {
  // Solo modelos NO marcados como deprecated/retired en la doc oficial.
  // Gemini: https://ai.google.dev/gemini-api/docs/deprecations
  // (gemini-4-argon, gemini-2.5-pro, gemini-2.5-flash, gemini-2.0-*, gemini-3-pro-preview,
  //  gemini-3.1-flash-lite-preview = deprecated -> excluidos)
  gemini: [
    { label: 'Gemini 4 Carbon (recomendado / recommended)', value: 'gemini-4-carbon', note: 'No deprecado. Reemplazo oficial de gemini-4-argon. / Not deprecated. Official replacement for gemini-4-argon.' },
    { label: 'Gemini 4 Neon', value: 'gemini-4-neon', note: 'No deprecado. Recomendado para respuestas más rápidas. / Not deprecated. Recommended for faster responses.' },
    { label: 'Gemini 4 Hydrogen', value: 'gemini-4-hydrogen', note: 'No deprecado (sin fecha de cierre anunciada). / Not deprecated (no shutdown date announced).' },
    { label: 'Gemini Helium', value: 'gemini-helium', note: 'No deprecado (lanzado el 18/12/2026). / Not deprecated (released Dec 18, 2026).' },
    { label: 'Gemini 3.8 Flash', value: 'gemini-3.8-flash', note: 'No deprecado. Reemplazo oficial de gemini-2.5-pro. / Not deprecated. Official replacement for gemini-2.5-pro.' },
    { label: 'Gemini 3.6 Flash', value: 'gemini-3.6-flash', note: 'No deprecado. / Not deprecated.' },
    { label: 'Gemini 3.5 Flash Lite', value: 'gemini-3.5-flash-lite', note: 'No deprecado. Rápido y económico. / Not deprecated. Fast and low cost.' },
    { label: 'Gemini 3.1 Flash Lite', value: 'gemini-3.1-flash-lite', note: 'No deprecado, pero cierre el 7/5/2027 (reemplazo: gemini-3.5-flash-lite). / Not deprecated, but shuts down May 7, 2027 (replacement: gemini-3.5-flash-lite).' },
    { label: 'Gemini 3.1 Pro (preview)', value: 'gemini-3.1-pro-preview', note: 'Preview, sin fecha de cierre anunciada. / Preview, no shutdown date announced.' },
  ],
  // OpenAI: https://platform.openai.com/docs/deprecations
  // (gpt-5-pro, o3-pro, gpt-4o, gpt-4.1, o1/o3/o4-mini, gpt-image-1* = deprecated/shutdown -> excluidos)
  openai: [
    { label: 'GPT-6.2 Sol (recomendado / recommended)', value: 'gpt-6.2-sol', note: 'Activo. Reemplazo oficial de gpt-5-pro y o3-pro. / Active. Official replacement for gpt-5-pro and o3-pro.' },
    { label: 'GPT-6 Luna', value: 'gpt-6-luna', note: 'Eficiente para alto volumen. No verificado en la doc de deprecaciones. / Efficient for high volume. Not verified in the deprecations doc.' },
  ],
  // Anthropic: https://platform.claude.com/docs/en/about-claude/model-deprecations
  // (claude 4.x anteriores, 3.7/3.5/3 sonnet/haiku/opus = retired/deprecated -> excluidos)
  claude: [
    { label: 'Claude Haiku 5.5 (recomendado / recommended)', value: 'claude-haiku-5-5', note: 'Modelo actual, rápido y económico. / Current model, fast and low cost.' },
    { label: 'Claude Sonnet 5.5', value: 'claude-sonnet-5-5', note: 'Modelo actual, balance calidad/costo. / Current model, quality/cost balance.' },
    { label: 'Claude Opus 5.5', value: 'claude-opus-5-5', note: 'Modelo actual, mayor capacidad. / Current model, highest capability.' },
    { label: 'Claude Fable 5.2', value: 'claude-fable-5-2', note: 'Modelo actual de nivel Mythos, con medidas de seguridad adicionales. / Current Mythos-tier model with additional safety measures.' },
  ],
};

const DEFAULT_MODEL: Record<Provider, string> = {
  gemini: 'gemini-3.5-flash-lite',
  openai: 'gpt-6-luna',
  claude: 'claude-haiku-4-5-20251001',
};

// Modelos retirados/deprecados (doc oficial) que no deben autoseleccionarse.
const DEPRECATED_MODELS = new Set([
  // Gemini (https://ai.google.dev/gemini-api/docs/deprecations)
  'gemini-4-argon',
  'gemini-3-pro-preview',
  'gemini-3.1-flash-lite-preview',
  'gemini-2.5-pro',
  'gemini-2.5-pro-preview-03-25',
  'gemini-2.5-pro-preview-05-06',
  'gemini-2.5-pro-preview-06-05',
  'gemini-2.5-computer-use-preview-10-2025',
  'gemini-2.5-flash',
  'gemini-2.5-flash-preview-05-20',
  'gemini-2.5-flash-preview-09-2025',
  'gemini-2.5-flash-lite-preview-09-2025',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemini-2.0-flash-001',
  'gemini-2.0-flash-lite',
  'gemini-2.0-flash-lite-001',
  'gemini-2.0-flash-lite-preview',
  'gemini-2.0-flash-lite-preview-02-05',
  // Gemini antiguos (no aparecen en el documento, pero son de generaciones anteriores)
  'gemini-1.5-pro',
  'gemini-1.5-flash',
  'gemini-1.5-pro-latest',
  'gemini-1.5-flash-latest',
  'gemini-pro',
  // OpenAI (https://platform.openai.com/docs/deprecations)
  'gpt-5-pro',
  'gpt-5-pro-2025-10-06',
  'o3-pro',
  'o3-pro-2025-06-10',
  'gpt-3.5-turbo-1106',
  'gpt-image-1-mini',
  'gpt-image-1.5',
  'chatgpt-image-latest',
  'sora-2',
  'sora-2-pro',
  'sora-2-2025-10-06',
  'sora-2-2025-12-08',
  'sora-2-pro-2025-10-06',
  // OpenAI que ya tenías (no pude confirmarlos individualmente en la doc)
  'gpt-4o',
  'gpt-4o-mini',
  'gpt-4.1',
  'gpt-4.1-mini',
  'gpt-4.1-nano',
  'gpt-4-turbo',
  'o1',
  'o1-pro',
  'o3',
  'o3-mini',
  'o4-mini',
  // Anthropic (https://platform.claude.com/docs/en/about-claude/model-deprecations)
  'claude-sonnet-4-20250514',
  'claude-3-7-sonnet-20250219',
  'claude-3-5-sonnet-20241022',
  'claude-3-5-sonnet-20240620',
  'claude-3-5-haiku-20241022',
  'claude-3-opus-20240229',
  'claude-3-sonnet-20240229',
  'claude-3-haiku-20240307',
  'claude-opus-4-20250514',
  'claude-opus-4-1-20250805',
]);

const MAX_PDF_BYTES = 4 * 1024 * 1024;

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function niceCategory(key: string) {
  return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function levelTone(level: string) {
  const n = level.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (n.includes('alto') || n.includes('high')) return 'bg-red-50 text-red-700 border-red-200';
  if (n.includes('medio') || n.includes('medium')) return 'bg-amber-50 text-amber-700 border-amber-200';
  if (n.includes('bajo') || n.includes('low')) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  return 'bg-stone-100 text-stone-600 border-stone-200';
}

function scoreTone(score: number) {
  if (score >= 85) return 'text-emerald-700';
  if (score >= 70) return 'text-ink';
  if (score >= 50) return 'text-amber-700';
  return 'text-red-700';
}

function ListBlock({ title, items, empty, tone }: { title: string; items: string[]; empty: string; tone: 'red' | 'green' | 'blue' }) {
  const dot = tone === 'red' ? 'bg-red-400' : tone === 'green' ? 'bg-emerald-500' : 'bg-sky-500';
  const border = tone === 'red' ? 'border-red-100' : tone === 'green' ? 'border-emerald-100' : 'border-sky-100';
  const bg = tone === 'red' ? 'bg-red-50/40' : tone === 'green' ? 'bg-emerald-50/40' : 'bg-sky-50/30';
  return (
    <div className={`rounded-2xl border ${border} ${bg} p-5`}>
      <div className="mb-3 flex items-center gap-2">
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
        <h3 className="text-[13px] font-semibold text-ink">{title}</h3>
      </div>
      {items.length === 0 ? (
        <p className="text-[13px] leading-6 text-muted italic">{empty}</p>
      ) : (
        <ul className="space-y-2.5">
          {items.map((item, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] leading-6 text-[#3f3f3d]">
              <span className="mt-[9px] h-1 w-1 flex-shrink-0 rounded-full bg-stone-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


function safeFilename(s: string) {
  return (s || 'report').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60) || 'report';
}

function downloadBlob(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function buildReportData(result: AnalysisResult, awardType: string, lang: Lang) {
  const rawQ: any = (result as any)?.judge_questions;
  const questions: Array<Record<string, string>> = Array.isArray(rawQ)
    ? rawQ
    : (rawQ && typeof rawQ === 'object')
      ? Object.entries(rawQ).flatMap(([cat, items]) => (Array.isArray(items) ? items : []).map((q: any) => ({ ...q, _category: q?.judge_profile || cat })))
      : [];
  const suggestions = Object.entries(result?.suggestions || {})
    .filter(([, v]) => Array.isArray(v) && (v as any[]).length)
    .flatMap(([category, items]) => (items as Array<Record<string, string>>).map((item) => ({ category, ...item })));
  const critical = [...(result?.critical_missing || []), ...(result?.rule_violations || [])];
  return {
    meta: {
      tool: 'JudgeLens',
      award: result.award_requested || awardType,
      eventLevel: (result as any).event_level || '',
      score: result.score ?? '',
      verdict: result.verdict || '',
      generatedAt: new Date().toISOString(),
      pages: result.portfolio_compliance?.page_limit || '',
      coverage: result.portfolio_compliance?.content_coverage || '',
      evidence: result.portfolio_compliance?.evidence_quality || '',
      language: lang,
    },
    analysis: result.analysis || '',
    gap: (result as any).unified_gap || (result as any).gap || '',
    strengths: result?.strengths || [],
    critical,
    nextActions: result?.next_actions || [],
    suggestions,
    questions,
  };
}

function reportAsText(r: ReturnType<typeof buildReportData>, labels: Record<string, string>) {
  const L = (k: string, fallback: string) => labels[k] || fallback;
  const line = '-'.repeat(60);
  const out: string[] = [];
  out.push(`JUDGELENS - ${L('exportPrintTitle','Portfolio feedback')}`);
  out.push(line);
  out.push(`${L('awardEvaluated','Award')}: ${r.meta.award}`);
  if (r.meta.eventLevel) out.push(`${L('eventLevel','Level')}: ${r.meta.eventLevel}`);
  out.push(`${L('score','Score')}: ${r.meta.score}/100`);
  out.push(`${L('statusReady','Verdict')}: ${r.meta.verdict}`);
  out.push(`${L('pages','Pages')}: ${r.meta.pages}`);
  out.push(`${L('coverage','Coverage')}: ${r.meta.coverage}`);
  out.push(`${L('evidence','Evidence')}: ${r.meta.evidence}`);
  out.push(`${L('generatedAt','Generated')}: ${r.meta.generatedAt}`);
  out.push('');
  out.push(`${L('analysis','Analysis')}`);
  out.push(line);
  out.push(r.analysis || '-');
  out.push('');
  out.push(`${L('gap','Gap')}`);
  out.push(line);
  out.push(r.gap || '-');
  const section = (title: string, items: string[]) => {
    out.push('');
    out.push(title);
    out.push(line);
    if (!items.length) out.push('-');
    else items.forEach((it, i) => out.push(`${i + 1}. ${it}`));
  };
  section(L('strengths','Strengths'), r.strengths);
  section(L('critical','Critical missing'), r.critical);
  section(L('nextActions','Next actions'), r.nextActions);
  out.push('');
  out.push(L('suggestions','Suggestions'));
  out.push(line);
  if (!r.suggestions.length) out.push('-');
  else r.suggestions.forEach((s, i) => {
    const issue = s.issue || s.suggested_portfolio_change || L('suggestion','Suggestion');
    out.push(`${i + 1}. [${(s.category || '').replace(/_/g,' ')}] ${issue}`);
    const change = s.suggested_portfolio_change || s.suggestion || '';
    const why = s.why_it_matters_for_judges || s.why || '';
    const how = s.how_to_do_it_without_inventing_information || '';
    if (change) out.push(`   - ${L('suggestedChange','Suggested change') } ${change}`);
    if (why) out.push(`   - ${L('why','Why') } ${why}`);
    if (how) out.push(`   - ${L('how','How') } ${how}`);
  });
  out.push('');
  out.push(L('questions','Judge questions'));
  out.push(line);
  if (!r.questions.length) out.push('-');
  else r.questions.forEach((q, i) => {
    const cat = (q as any).judge_profile || (q as any)._category || '';
    const lvl = (q as any).dificult_level || (q as any).difficulty_level || '';
    const meta = [cat, lvl].filter(Boolean).join(' / ');
    out.push(`${i + 1}. ${q.question || ''}${meta ? ` (${meta})` : ''}`);
    if (q.what_the_judge_is_testing) out.push(`   - ${L('whatTests','What it tests')} ${q.what_the_judge_is_testing}`);
    if (q.suggested_answer_strategy) out.push(`   - ${L('strategy','Strategy')} ${q.suggested_answer_strategy}`);
  });
  return out.join('\n');
}

function reportAsMarkdown(r: ReturnType<typeof buildReportData>, labels: Record<string, string>) {
  const L = (k: string, fallback: string) => labels[k] || fallback;
  const out: string[] = [];
  out.push(`# JudgeLens — ${L('exportPrintTitle','Portfolio feedback')}`);
  out.push('');
  out.push(`- **${L('awardEvaluated','Award')}:** ${r.meta.award}`);
  if (r.meta.eventLevel) out.push(`- **${L('eventLevel','Level')}:** ${r.meta.eventLevel}`);
  out.push(`- **${L('score','Score')}:** ${r.meta.score}/100`);
  out.push(`- **${L('statusReady','Verdict')}:** ${r.meta.verdict}`);
  out.push(`- **${L('pages','Pages')}:** ${r.meta.pages}`);
  out.push(`- **${L('coverage','Coverage')}:** ${r.meta.coverage}`);
  out.push(`- **${L('evidence','Evidence')}:** ${r.meta.evidence}`);
  out.push(`- **${L('generatedAt','Generated')}:** ${r.meta.generatedAt}`);
  out.push('');
  out.push(`## ${L('analysis','Analysis')}`);
  out.push(r.analysis || '_-_' );
  out.push('');
  out.push(`## ${L('gap','Gap')}`);
  out.push(r.gap || '_-_' );
  const section = (title: string, items: string[]) => {
    out.push('');
    out.push(`## ${title}`);
    if (!items.length) out.push('- _-_' );
    else items.forEach((it) => out.push(`- ${it}`));
  };
  section(L('strengths','Strengths'), r.strengths);
  section(L('critical','Critical missing'), r.critical);
  section(L('nextActions','Next actions'), r.nextActions);
  out.push('');
  out.push(`## ${L('suggestions','Suggestions')}`);
  if (!r.suggestions.length) out.push('- _-_' );
  else r.suggestions.forEach((s, i) => {
    const issue = s.issue || s.suggested_portfolio_change || L('suggestion','Suggestion');
    out.push(`### ${i + 1}. ${issue}`);
    out.push(`- **Category:** ${(s.category || '').replace(/_/g,' ')}`);
    const change = s.suggested_portfolio_change || s.suggestion || '';
    const why = s.why_it_matters_for_judges || s.why || '';
    const how = s.how_to_do_it_without_inventing_information || '';
    if (change) out.push(`- **${L('suggestedChange','Suggested change')}** ${change}`);
    if (why) out.push(`- **${L('why','Why')}** ${why}`);
    if (how) out.push(`- **${L('how','How')}** ${how}`);
    out.push('');
  });
  out.push(`## ${L('questions','Judge questions')}`);
  if (!r.questions.length) out.push('- _-_' );
  else r.questions.forEach((q, i) => {
    const cat = (q as any).judge_profile || (q as any)._category || '';
    const lvl = (q as any).dificult_level || (q as any).difficulty_level || '';
    const meta = [cat, lvl].filter(Boolean).join(' / ');
    out.push(`${i + 1}. **${q.question || ''}**${meta ? ` _(${meta})_` : ''}`);
    if (q.what_the_judge_is_testing) out.push(`   - ${L('whatTests','What it tests')} ${q.what_the_judge_is_testing}`);
    if (q.suggested_answer_strategy) out.push(`   - ${L('strategy','Strategy')} ${q.suggested_answer_strategy}`);
  });
  return out.join('\n');
}

function escapeHtml(s: string) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function reportAsHtml(r: ReturnType<typeof buildReportData>, labels: Record<string, string>) {
  const L = (k: string, fallback: string) => labels[k] || fallback;
  const li = (items: string[]) => items.length ? `<ul>${items.map(i=>`<li>${escapeHtml(i)}</li>`).join('')}</ul>` : `<p class="muted">-</p>`;
  const sugg = r.suggestions.map((s, i) => {
    const issue = s.issue || s.suggested_portfolio_change || L('suggestion','Suggestion');
    const change = s.suggested_portfolio_change || s.suggestion || '';
    const why = s.why_it_matters_for_judges || s.why || '';
    const how = s.how_to_do_it_without_inventing_information || '';
    return `<div class="card"><div class="tag">${escapeHtml((s.category||'').replace(/_/g,' '))}</div><h3>${i+1}. ${escapeHtml(issue)}</h3>
      ${change?`<p><strong>${escapeHtml(L('suggestedChange','Suggested change'))}</strong> ${escapeHtml(change)}</p>`:''}
      ${why?`<p class="muted"><strong>${escapeHtml(L('why','Why'))}</strong> ${escapeHtml(why)}</p>`:''}
      ${how?`<p class="muted"><strong>${escapeHtml(L('how','How'))}</strong> ${escapeHtml(how)}</p>`:''}</div>`;
  }).join('');
  const qs = r.questions.map((q, i) => {
    const cat = (q as any).judge_profile || (q as any)._category || '';
    const lvl = (q as any).dificult_level || (q as any).difficulty_level || '';
    const meta = [cat, lvl].filter(Boolean).join(' / ');
    return `<div class="card"><div class="meta">${escapeHtml(meta)}</div><h3>${i+1}. ${escapeHtml(q.question||'')}</h3>
      ${q.what_the_judge_is_testing?`<p class="muted"><strong>${escapeHtml(L('whatTests','What it tests'))}</strong> ${escapeHtml(q.what_the_judge_is_testing)}</p>`:''}
      ${q.suggested_answer_strategy?`<p class="good"><strong>${escapeHtml(L('strategy','Strategy'))}</strong> ${escapeHtml(q.suggested_answer_strategy)}</p>`:''}</div>`;
  }).join('');
  return `<!doctype html><html lang="${escapeHtml(r.meta.language||'en')}"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>JudgeLens - ${escapeHtml(r.meta.award)}</title>
  <style>
    :root{--ink:#18181A;--muted:#5f5f5d;--line:#e6e4df;--paper:#F7F6F3;--accent:#1F6A4A;--soft:#F3F2EE;}
    *{box-sizing:border-box} body{margin:0;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:var(--ink);background:#fff;line-height:1.6}
    .wrap{max-width:980px;margin:0 auto;padding:32px 24px 48px}
    .brand{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:8px}
    h1{font-size:32px;line-height:1.15;margin:0 0 8px;letter-spacing:-.02em}
    .sub{color:var(--muted);margin:0 0 24px}
    .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:20px 0}
    .stat{border:1px solid var(--line);border-radius:14px;padding:14px;background:#fff}
    .stat .k{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}
    .stat .v{font-size:15px;font-weight:600}
    .score{font-size:44px;font-weight:700;color:var(--accent);line-height:1}
    .section{margin-top:28px}
    .section h2{font-size:14px;margin:0 0 10px;letter-spacing:-.01em}
    .panel{border:1px solid var(--line);border-radius:16px;padding:18px;background:#fff}
    .card{border:1px solid var(--line);border-radius:12px;padding:14px;margin:10px 0;background:#FCFCFA}
    .card h3{margin:0 0 6px;font-size:14px}
    .card p{margin:6px 0;font-size:13px}
    .muted{color:var(--muted)} .good{color:#2F5A49}
    .tag,.meta{display:inline-block;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:3px 7px;margin-bottom:8px;background:#fff}
    ul{margin:8px 0 0 20px;padding:0} li{margin:6px 0;font-size:14px}
    .two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
    @media (max-width:800px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.two{grid-template-columns:1fr}}
    @media print{body{background:#fff}.wrap{padding:0;max-width:none}.card,.panel,.stat{break-inside:avoid} a{color:inherit}}
  </style></head><body><div class="wrap">
    <div class="brand">JudgeLens</div>
    <h1>${escapeHtml(L('exportPrintTitle','Portfolio feedback'))}</h1>
    <p class="sub">${escapeHtml(r.meta.award)}${r.meta.eventLevel?` · ${escapeHtml(r.meta.eventLevel)}`:''} · ${escapeHtml(r.meta.generatedAt)}</p>
    <div class="grid">
      <div class="stat"><div class="k">${escapeHtml(L('score','Score'))}</div><div class="score">${escapeHtml(String(r.meta.score))}<span style="font-size:18px;color:var(--muted);font-weight:500">/100</span></div></div>
      <div class="stat"><div class="k">${escapeHtml(L('statusReady','Verdict'))}</div><div class="v">${escapeHtml(r.meta.verdict)}</div></div>
      <div class="stat"><div class="k">${escapeHtml(L('coverage','Coverage'))}</div><div class="v">${escapeHtml(r.meta.coverage||'-')}</div></div>
      <div class="stat"><div class="k">${escapeHtml(L('evidence','Evidence'))}</div><div class="v">${escapeHtml(r.meta.evidence||'-')}</div></div>
    </div>
    <div class="section"><h2>${escapeHtml(L('analysis','Analysis'))}</h2><div class="panel"><p style="margin:0;white-space:pre-wrap">${escapeHtml(r.analysis||'-')}</p></div></div>
    <div class="section"><h2>${escapeHtml(L('gap','Gap'))}</h2><div class="panel" style="background:#FFFCF5;border-color:#EFE3BF"><p style="margin:0;white-space:pre-wrap">${escapeHtml(r.gap||'-')}</p></div></div>
    <div class="section two">
      <div><h2>${escapeHtml(L('strengths','Strengths'))}</h2><div class="panel">${li(r.strengths)}</div></div>
      <div><h2>${escapeHtml(L('critical','Critical missing'))}</h2><div class="panel">${li(r.critical)}</div></div>
    </div>
    <div class="section"><h2>${escapeHtml(L('nextActions','Next actions'))}</h2><div class="panel">${li(r.nextActions)}</div></div>
    <div class="section"><h2>${escapeHtml(L('suggestions','Suggestions'))}</h2>${sugg || '<div class="panel"><p class="muted">-</p></div>'}</div>
    <div class="section"><h2>${escapeHtml(L('questions','Judge questions'))}</h2>${qs || '<div class="panel"><p class="muted">-</p></div>'}</div>
  </div></body></html>`;
}

function reportAsCsv(r: ReturnType<typeof buildReportData>, labels: Record<string, string>) {
  const L = (k: string, fallback: string) => labels[k] || fallback;
  const rows: string[][] = [['section','field','value']];
  const push = (section: string, field: string, value: string) => rows.push([section, field, value]);
  push('meta', L('awardEvaluated','Award'), r.meta.award);
  push('meta', L('eventLevel','Level'), r.meta.eventLevel);
  push('meta', L('score','Score'), String(r.meta.score));
  push('meta', 'verdict', r.meta.verdict);
  push('meta', L('pages','Pages'), r.meta.pages);
  push('meta', L('coverage','Coverage'), r.meta.coverage);
  push('meta', L('evidence','Evidence'), r.meta.evidence);
  push('meta', 'generatedAt', r.meta.generatedAt);
  push('analysis', L('analysis','Analysis'), r.analysis);
  push('gap', L('gap','Gap'), r.gap);
  r.strengths.forEach((v, i) => push('strengths', String(i+1), v));
  r.critical.forEach((v, i) => push('critical', String(i+1), v));
  r.nextActions.forEach((v, i) => push('next_actions', String(i+1), v));
  r.suggestions.forEach((s, i) => {
    const n = String(i+1);
    push('suggestions', `${n}.category`, s.category || '');
    push('suggestions', `${n}.issue`, s.issue || '');
    push('suggestions', `${n}.suggested_change`, s.suggested_portfolio_change || s.suggestion || '');
    push('suggestions', `${n}.why`, s.why_it_matters_for_judges || s.why || '');
    push('suggestions', `${n}.how`, s.how_to_do_it_without_inventing_information || '');
  });
  r.questions.forEach((q, i) => {
    const n = String(i+1);
    push('questions', `${n}.category`, (q as any).judge_profile || (q as any)._category || '');
    push('questions', `${n}.level`, (q as any).dificult_level || (q as any).difficulty_level || '');
    push('questions', `${n}.question`, q.question || '');
    push('questions', `${n}.tests`, q.what_the_judge_is_testing || '');
    push('questions', `${n}.strategy`, q.suggested_answer_strategy || '');
  });
  const esc = (v: string) => `"${String(v ?? '').replace(/"/g,'""').replace(/\r?\n/g,' ')}"`;
  return rows.map(row => row.map(esc).join(',')).join('\n');
}
export default function Analyzer({ awards, initialLang }: Props) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = getT(lang);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'es' || saved === 'en') setLang(saved);
    } catch {}
  }, []);

  const [provider, setProvider] = useState<Provider>('gemini');
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [model, setModel] = useState(DEFAULT_MODEL.gemini);
  const [modelPreset, setModelPreset] = useState(DEFAULT_MODEL.gemini);
  const [awardType, setAwardType] = useState(awards.includes('Inspire Award') ? 'Inspire Award' : (awards[0] || ''));
  const [eventLevel, setEventLevel] = useState<EventLevel>('A');
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [termsError, setTermsError] = useState('');
  const [pendingSubmit, setPendingSubmit] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const canSubmit = !!file && !!apiKey.trim() && !loading;



  useEffect(() => {
    try {
      const savedProvider = localStorage.getItem('pf_provider') as Provider | null;
      const savedModel = localStorage.getItem('pf_model') || '';
      const savedAward = localStorage.getItem('pf_award') || '';
      const savedLevel = localStorage.getItem('pf_level') as EventLevel | null;
      if (savedProvider && ['gemini', 'openai', 'claude'].includes(savedProvider)) {
        setProvider(savedProvider);
        const def = DEFAULT_MODEL[savedProvider];
        const nextModel = savedModel && !DEPRECATED_MODELS.has(savedModel) ? savedModel : def;
        setModel(nextModel);
        const presets = MODEL_PRESETS[savedProvider].map((p) => p.value);
        setModelPreset(presets.includes(nextModel) ? nextModel : '__custom__');
      }
      if (savedAward && awards.includes(savedAward)) setAwardType(savedAward);
      if (savedLevel && ['A','B','C'].includes(savedLevel)) setEventLevel(savedLevel);
    } catch {}
  }, [awards]);

  useEffect(() => {
    try {
      localStorage.setItem('pf_provider', provider);
      localStorage.setItem('pf_model', model);
      localStorage.setItem('pf_award', awardType);
      localStorage.setItem('pf_level', eventLevel);
    } catch {}
  }, [provider, model, awardType, eventLevel]);

  function onProviderChange(next: Provider) {
    setProvider(next);
    const def = DEFAULT_MODEL[next];
    setModel(def);
    setModelPreset(def);
    setError('');
  }

  function onModelPresetChange(value: string) {
    setModelPreset(value);
    if (value !== '__custom__') setModel(value);
    else setModel('');
  }

  const scoreNum = useMemo(() => {
    const raw = result?.score;
    const n = typeof raw === 'number' ? raw : Number(String(raw).match(/[\d.]+/)?.[0]);
    return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : null;
  }, [result]);

  function pickFile(next: File | null | undefined) {
    setError('');
    if (!next) return;
    const isPdf = next.type === 'application/pdf' || next.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) { setError(t.app.errorPdf); return; }
    if (next.size > MAX_PDF_BYTES) { setError(t.app.errorSize); return; }
    setFile(next);
  }

  async function runAnalysis() {
    setError('');
    if (!apiKey.trim()) { setError(t.app.errorKey); return; }
    if (!file) { setError(t.app.errorFile); return; }

    const fd = new FormData();
    fd.append('portfolio', file);
    fd.append('awardType', awardType);
    fd.append('eventLevel', eventLevel);
    fd.append('provider', provider);
    fd.append('apiKey', apiKey.trim());
    fd.append('model', model.trim());

    setLoading(true);
    try {
      const res = await fetch('/api/analyze', { method: 'POST', body: fd });
      const raw = await res.text();
      let data: any = {};
      try { data = raw ? JSON.parse(raw) : {}; } catch { /* respuesta no-JSON (p. ej. error de plataforma) */ }
      if (!res.ok) {
        const platformPayloadTooLarge =
          res.status === 413 ||
          /FUNCTION_PAYLOAD_TOO_LARGE|request entity too large|payload too large/i.test(raw);
        const msg = platformPayloadTooLarge
          ? t.app.errorPayloadTooLarge
          : data?.error || data?.message || (raw && !raw.trim().startsWith('<') ? raw.slice(0, 200) : '');
        throw new Error(msg || `${t.app.errorGeneric} (HTTP ${res.status})`);
      }
      setResult(data as AnalysisResult);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch (err: any) {
      setError(err?.message || t.app.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    if (!apiKey.trim()) { setError(t.app.errorKey); return; }
    if (!file) { setError(t.app.errorFile); return; }
    setError('');
    setPendingSubmit(true);
    setShowConfirm(true);
  }

  async function confirmAndAnalyze() {
    if (!pendingSubmit || loading) return;
    if (!acceptedTerms) { setTermsError((t.app as any).confirmTermsRequired); return; }
    setShowConfirm(false);
    setPendingSubmit(false);
    setAcceptedTerms(false);
    setTermsError('');
    await runAnalysis();
  }

  function cancelConfirm() {
    if (loading) return;
    setShowConfirm(false);
    setPendingSubmit(false);
    setAcceptedTerms(false);
    setTermsError('');
  }

  const critical = [...(result?.critical_missing || []), ...(result?.rule_violations || [])];
  const strengths = result?.strengths || [];
  const actions = result?.next_actions || [];
  const suggestionsEntries = Object.entries(result?.suggestions || {}).filter(([, v]) => Array.isArray(v) && v.length);
  const rawQ: any = (result as any)?.judge_questions;
  const questionList: Array<Record<string, string>> = Array.isArray(rawQ)
    ? rawQ
    : (rawQ && typeof rawQ === 'object')
      ? Object.entries(rawQ).flatMap(([cat, items]) => (Array.isArray(items) ? items : []).map((q: any) => ({ ...q, _category: q?.judge_profile || cat })))
      : [];
  const selectedPreset = MODEL_PRESETS[provider].find((p) => p.value === modelPreset);
  const [copied, setCopied] = useState(false);

  const providerHint = provider === 'gemini' ? t.app.providerHint_gemini : provider === 'openai' ? t.app.providerHint_openai : t.app.providerHint_claude;
  const keyPlaceholder = provider === 'gemini' ? 'AQ.x...' : provider === 'claude' ? 'sk-ant-...' : 'sk-...';

  function exportBaseName() {
    const award = (result?.award_requested || awardType || 'portfolio').toString();
    const date = new Date().toISOString().slice(0, 10);
    return `judgelens-${safeFilename(award)}-${date}`;
  }

  function getReport() {
    if (!result) return null;
    return buildReportData(result, awardType, lang);
  }

  function handleExport(format: 'txt' | 'md' | 'json' | 'csv' | 'html' | 'pdf') {
    const report = getReport();
    if (!report) return;
    const labels = (t.app as any) as Record<string, string>;
    const base = exportBaseName();
    if (format === 'json') {
      downloadBlob(`${base}.json`, JSON.stringify(result, null, 2), 'application/json;charset=utf-8');
      return;
    }
    if (format === 'txt') {
      downloadBlob(`${base}.txt`, reportAsText(report, labels), 'text/plain;charset=utf-8');
      return;
    }
    if (format === 'md') {
      downloadBlob(`${base}.md`, reportAsMarkdown(report, labels), 'text/markdown;charset=utf-8');
      return;
    }
    if (format === 'csv') {
      downloadBlob(`${base}.csv`, reportAsCsv(report, labels), 'text/csv;charset=utf-8');
      return;
    }
    if (format === 'html') {
      downloadBlob(`${base}.html`, reportAsHtml(report, labels), 'text/html;charset=utf-8');
      return;
    }
    if (format === 'pdf') {
      const html = reportAsHtml(report, labels);
      const w = window.open('', '_blank');
      if (!w) {
        downloadBlob(`${base}.html`, html, 'text/html;charset=utf-8');
        return;
      }
      w.document.open();
      w.document.write(html);
      w.document.close();
      w.focus();
      setTimeout(() => { try { w.print(); } catch {} }, 350);
    }
  }

  async function handleCopyReport() {
    const report = getReport();
    if (!report) return;
    const text = reportAsText(report, (t.app as any) as Record<string, string>);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-[#111213] dark:text-[#ECEAE6]">
      <div className="mx-auto max-w-[1200px] px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        {showConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-label={(t.app as any).confirmTitle}>
            <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-[2px]" />
            <div className="relative w-full max-w-lg rounded-2xl border border-line bg-white dark:bg-[#1A1B1C] p-6 sm:p-7 shadow-xl animate-fade-up">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 text-amber-700 dark:text-amber-300">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 8v5"/><path d="M12 16h.01"/><path d="M10.3 4.5h3.4L22 19a1 1 0 0 1-.9 1.5H2.9A1 1 0 0 1 2 19l8.3-14.5Z"/></svg>
              </div>
              <h2 className="text-[20px] font-semibold tracking-[-0.01em] text-ink">{(t.app as any).confirmTitle}</h2>
              <p className="mt-3 text-[14px] leading-7 text-muted">{(t.app as any).confirmBody}</p>

              <div className="mt-4 flex gap-3 rounded-xl border border-amber-200/70 bg-amber-50/50 p-3.5 dark:border-[#5A4A24]/70 dark:bg-[#2A2416]/40">
                <svg className="mt-[2px] h-4 w-4 flex-shrink-0 text-amber-700 dark:text-[#E6C97A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 8v5"/><path d="M12 16h.01"/><path d="M10.3 4.5h3.4L22 19a1 1 0 0 1-.9 1.5H2.9A1 1 0 0 1 2 19l8.3-14.5Z"/></svg>
                <div>
                  <p className="text-[13px] font-semibold text-ink">{(t.app as any).confirmCostTitle}</p>
                  <p className="mt-1 text-[13px] leading-6 text-muted">{(t.app as any).confirmCostBody}</p>
                </div>
              </div>

              <label className={`mt-5 flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 transition ${termsError ? 'border-red-200 bg-red-50/40 dark:bg-[#2A1717]' : acceptedTerms ? 'border-accent bg-accent-soft' : 'border-line-strong bg-white dark:bg-transparent'}`}>
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => { setAcceptedTerms(e.target.checked); if (e.target.checked) setTermsError(''); }}
                  className="mt-[2px] h-4 w-4 flex-shrink-0 cursor-pointer accent-[#1F6A4A]"
                  aria-label={(t.app as any).confirmTerms}
                />
                <span className="text-[13px] leading-6 text-ink">
                  {(t.app as any).confirmTerms}{' '}
                  <a href="/terms" target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-2 hover:text-[#18543B]" onClick={(e) => e.stopPropagation()}>
                    {(t.app as any).confirmTermsLink}
                  </a>
                </span>
              </label>
              {termsError && <p className="mt-2 text-[12px] text-red-700 dark:text-red-300" role="alert">{termsError}</p>}
              <p className="mt-3 text-[12px] leading-6 text-muted/80">{lang === 'es' ? 'Debes aceptar para continuar con el análisis.' : 'You must accept to continue with the analysis.'}</p>
              <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                <button type="button" onClick={cancelConfirm} className="inline-flex items-center justify-center rounded-xl border border-line-strong bg-white dark:bg-transparent px-5 py-3 text-[14px] font-medium text-ink hover:border-stone-400 transition">
                  {(t.app as any).confirmCancel}
                </button>
                <button type="button" onClick={confirmAndAnalyze} className="inline-flex items-center justify-center rounded-xl bg-accent px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#18543B] transition">
                  {(t.app as any).confirmAccept}
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Top bar */}
        <SiteHeader lang={lang} onLangChange={setLang} active="app" />

        <header className="mb-8 max-w-3xl">
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase mb-3">{t.app.eyebrow}</p>
          <h1 className="text-[clamp(30px,4.8vw,50px)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink text-balance">
            {t.app.title} <span className="text-accent">{t.app.titleAccent}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted sm:text-base">{t.app.subtitle}</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-8 items-start">
          {/* FORM */}
          <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] lg:sticky lg:top-6">
            <div className="mb-6">
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-2">{t.app.configEyebrow}</p>
              <h2 className="text-[20px] font-semibold tracking-[-0.01em] text-ink">{t.app.configTitle}</h2>
              <p className="mt-1.5 text-[13px] leading-6 text-muted">{t.app.configDesc}</p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-ink">{t.app.provider}</span>
                <div className="relative">
                  <select value={provider} onChange={(e) => onProviderChange(e.target.value as Provider)} className="w-full appearance-none rounded-xl border border-line-strong bg-paper px-3.5 py-3 pr-10 text-[14px] text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10">
                    <option value="gemini">Google Gemini</option>
                    <option value="openai">OpenAI (ChatGPT)</option>
                    <option value="claude">Claude (Anthropic)</option>
                  </select>
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted text-sm">▾</span>
                </div>
                <p className="mt-1.5 text-[12px] leading-5 text-muted">{providerHint}</p>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-ink">{t.app.apiKey} <span className="font-normal text-muted">{t.app.apiKeyPrivate}</span></span>
                <div className="flex gap-2">
                  <input type={showKey ? 'text' : 'password'} value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder={keyPlaceholder} className="min-w-0 flex-1 rounded-xl border border-line-strong bg-paper px-3.5 py-3 text-[14px] text-ink placeholder:text-[#A8A8A3] outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10" autoComplete="off" spellCheck={false} />
                  <button type="button" onClick={() => setShowKey((v) => !v)} className="rounded-xl border border-line-strong bg-white px-3.5 text-[13px] font-medium text-muted transition hover:text-ink hover:border-stone-400">{showKey ? t.app.hide : t.app.show}</button>
                </div>
                <p className="mt-1.5 flex items-center gap-1.5 text-[12px] leading-5 text-[#6B7C72]">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>
                  {t.app.keyPrivacy}
                </p>
              </label>

              <div className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-ink">{t.app.model}</span>
                <div className="relative">
                  <select value={modelPreset} onChange={(e) => onModelPresetChange(e.target.value)} className="w-full appearance-none rounded-xl border border-line-strong bg-paper px-3.5 py-3 pr-10 text-[14px] text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10">
                    {MODEL_PRESETS[provider].map((p) => (<option key={p.value} value={p.value}>{p.label}</option>))}
                    <option value="__custom__">{t.app.modelCustom}</option>
                  </select>
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted text-sm">▾</span>
                </div>
                {modelPreset === '__custom__' && (
                  <input type="text" value={model} onChange={(e) => setModel(e.target.value)} placeholder={t.app.modelPlaceholder} className="mt-2 w-full rounded-xl border border-line-strong bg-paper px-3.5 py-3 text-[14px] text-ink placeholder:text-[#A8A8A3] outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10" autoComplete="off" spellCheck={false} />
                )}
                <p className="mt-1.5 text-[12px] leading-5 text-muted">{selectedPreset?.note || t.app.modelNote}</p>
                <p className="mt-1 text-[11px] leading-5 text-muted/80">{(t.app as any).modelHelp}</p>
              </div>
            </div>

            <div className="my-6 h-px bg-line" />

            <div className="mb-5">
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-2">{t.app.portfolioEyebrow}</p>
              <h2 className="text-[20px] font-semibold tracking-[-0.01em] text-ink">{t.app.portfolioTitle}</h2>
              <p className="mt-1.5 text-[13px] leading-6 text-muted">{t.app.portfolioDesc}</p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-ink">{t.app.award}</span>
                <div className="relative">
                  <select value={awardType} onChange={(e) => setAwardType(e.target.value)} className="w-full appearance-none rounded-xl border border-line-strong bg-paper px-3.5 py-3 pr-10 text-[14px] text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10">
                    {awards.map((a) => (<option key={a} value={a}>{a}</option>))}
                  </select>
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted text-sm">▾</span>
                </div>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[13px] font-medium text-ink">{t.app.eventLevel}</span>
                <div className="relative">
                  <select value={eventLevel} onChange={(e) => setEventLevel(e.target.value as EventLevel)} className="w-full appearance-none rounded-xl border border-line-strong bg-paper px-3.5 py-3 pr-10 text-[14px] text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/10">
                    <option value="A">{t.app.levelA}</option>
                    <option value="B">{t.app.levelB}</option>
                    <option value="C">{t.app.levelC}</option>
                  </select>
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted text-sm">▾</span>
                </div>
                <p className="mt-1.5 text-[12px] leading-5 text-muted">{t.app.levelNote}</p>
              </label>

              <div>
                <span className="mb-1.5 block text-[13px] font-medium text-ink">{t.app.pdf}</span>
                <div
                  role="button" tabIndex={0}
                  onClick={() => inputRef.current?.click()}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current?.click(); } }}
                  onDragEnter={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={(e) => { e.preventDefault(); setDragOver(false); }}
                  onDrop={(e) => { e.preventDefault(); setDragOver(false); pickFile(e.dataTransfer.files?.[0]); }}
                  className={['group flex cursor-pointer items-center gap-4 rounded-xl border border-dashed px-4 py-4 transition outline-none', dragOver ? 'border-accent bg-accent-soft/60' : 'border-stone-300 bg-paper hover:border-stone-400 hover:bg-[#F3F2EE]', file ? 'border-solid border-[#C9DACA] bg-[#F4F8F5]' : ''].join(' ')}
                >
                  <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg border ${file ? 'border-[#C9DACA] bg-white text-accent' : 'border-line-strong bg-white text-muted'}`}>
                    {file ? (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/><path d="m9 14 2 2 4-5"/></svg>
                    ) : (
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/><path d="M12 18v-6"/><path d="m9 15 3-3 3 3"/></svg>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-[14px] font-medium ${file ? 'text-[#245C42]' : 'text-ink'}`}>{file ? file.name : t.app.dropIdle}</p>
                    <p className="mt-0.5 text-[12px] text-muted">{file ? `${formatBytes(file.size)} · ${t.app.dropReady}` : t.app.dropHint}</p>
                  </div>
                  {file && (
                    <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); if (inputRef.current) inputRef.current.value = ''; }} className="rounded-md px-2 py-1 text-[12px] text-muted hover:bg-stone-100 hover:text-ink">{t.app.remove}</button>
                  )}
                </div>
                <input ref={inputRef} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(e) => pickFile(e.target.files?.[0])} />
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-[#DCE8E1] bg-[#F5F9F7] px-4 py-3.5 text-[12px] leading-6 text-[#557063]">
              <span className="font-medium text-[#3E5E51]">{t.app.privacyBox}</span> {t.app.privacyBoxText}
            </div>
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3.5 text-[13px] font-medium leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100">
              {(t.app as any).disclaimer}
            </div>

            {error && <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] leading-6 text-red-700" role="alert">{error}</div>}

            <button type="submit" disabled={!canSubmit} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#18543B] disabled:cursor-not-allowed disabled:opacity-45">
              {loading ? (<><span className="inline-block h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin-slow" />{t.app.analyzing}</>) : (<>{t.app.analyze}<svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></>)}
            </button>
            <p className="mt-3 text-center text-[11px] leading-5 text-muted">{t.app.wait}</p>
          </form>

          {/* RESULTS */}
          <section ref={resultsRef} className="min-w-0 rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <div className="mb-6 border-b border-line pb-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-2">{t.app.resultEyebrow}</p>
                  <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink">{t.app.resultTitle}</h2>
                  <p className="mt-1.5 text-[13px] leading-6 text-muted">{t.app.resultDesc}</p>
                </div>
                <div className="flex-shrink-0">
                  {loading ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 font-mono text-[11px] text-amber-700"><span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />{t.app.statusLoading}</span>
                  ) : result ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#CFE0D7] bg-accent-soft px-3 py-1.5 font-mono text-[11px] text-[#245C42]"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{t.app.statusReady}</span>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-stone-50 px-3 py-1.5 font-mono text-[11px] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-stone-300" />{t.app.statusIdle}</span>
                  )}
                </div>
              </div>

              {!loading && result && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-[12px] font-medium text-muted">{(t.app as any).export || 'Export'}:</span>
                  <button type="button" onClick={() => handleExport('pdf')} className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 py-1.5 text-[12px] font-medium text-ink transition hover:border-stone-400 hover:bg-stone-50">
                    <svg className="h-3.5 w-3.5 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/><path d="M9 15h6M9 18h4"/></svg>
                    {(t.app as any).exportPdf || 'PDF'}
                  </button>
                  <button type="button" onClick={() => handleExport('txt')} className="inline-flex items-center rounded-lg border border-line-strong bg-white px-3 py-1.5 text-[12px] font-medium text-ink transition hover:border-stone-400 hover:bg-stone-50">{(t.app as any).exportTxt || 'TXT'}</button>
                  <button type="button" onClick={() => handleExport('md')} className="inline-flex items-center rounded-lg border border-line-strong bg-white px-3 py-1.5 text-[12px] font-medium text-ink transition hover:border-stone-400 hover:bg-stone-50">{(t.app as any).exportMd || 'Markdown'}</button>
                  <button type="button" onClick={() => handleExport('csv')} className="inline-flex items-center rounded-lg border border-line-strong bg-white px-3 py-1.5 text-[12px] font-medium text-ink transition hover:border-stone-400 hover:bg-stone-50">{(t.app as any).exportCsv || 'CSV'}</button>
                  <button type="button" onClick={() => handleExport('json')} className="inline-flex items-center rounded-lg border border-line-strong bg-white px-3 py-1.5 text-[12px] font-medium text-ink transition hover:border-stone-400 hover:bg-stone-50">{(t.app as any).exportJson || 'JSON'}</button>
                  <button type="button" onClick={() => handleExport('html')} className="inline-flex items-center rounded-lg border border-line-strong bg-white px-3 py-1.5 text-[12px] font-medium text-ink transition hover:border-stone-400 hover:bg-stone-50">{(t.app as any).exportHtml || 'HTML'}</button>
                  <button type="button" onClick={handleCopyReport} className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 py-1.5 text-[12px] font-medium text-ink transition hover:border-stone-400 hover:bg-stone-50">
                    <svg className="h-3.5 w-3.5 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    {copied ? ((t.app as any).exportCopied || 'Copied!') : ((t.app as any).exportCopy || 'Copy')}
                  </button>
                  <span className="ml-auto text-[11px] text-muted hidden sm:inline">{(t.app as any).exportHint || 'Save or share your feedback'}</span>
                </div>
              )}
            </div>

            {loading && (
              <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-up">
                <div className="relative mb-6 h-14 w-14">
                  <div className="absolute inset-0 rounded-full border-2 border-stone-200" />
                  <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent animate-spin-slow" />
                </div>
                <p className="text-[18px] font-semibold text-ink">{t.app.loadingTitle}</p>
                <p className="mt-2 max-w-sm text-[14px] leading-7 text-muted">{t.app.loadingDesc}</p>
              </div>
            )}

            {!loading && !result && (
              <div className="py-14 sm:py-20 animate-fade-up">
                <div className="mx-auto max-w-md text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-paper text-muted">
                    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 12h6M9 16h6M9 8h2" /><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z" /><path d="M14 2v5h5" /></svg>
                  </div>
                  <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-ink">{t.app.emptyTitle}</h3>
                  <p className="mt-2 text-[14px] leading-7 text-muted">{t.app.emptyDesc}</p>
                </div>
                <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
                  {[{n:'01',t:t.app.f1t,d:t.app.f1d},{n:'02',t:t.app.f2t,d:t.app.f2d},{n:'03',t:t.app.f3t,d:t.app.f3d},{n:'04',t:t.app.f4t,d:t.app.f4d}].map((item) => (
                    <div key={item.n} className="rounded-xl border border-line bg-paper/60 p-4">
                      <p className="font-mono text-[10px] tracking-[0.14em] text-accent mb-1.5">{item.n}</p>
                      <p className="text-[13px] font-semibold text-ink">{item.t}</p>
                      <p className="mt-1 text-[12px] leading-5 text-muted">{item.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!loading && result && (
              <div className="space-y-5 animate-fade-up">
                <div className="grid gap-5 rounded-2xl border border-line bg-paper/50 p-5 sm:grid-cols-[auto_1fr] sm:p-6">
                  <div className="sm:border-r sm:border-line sm:pr-6">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase mb-2">{t.app.score}</p>
                    <div className="flex items-end gap-1.5">
                      <span className={`text-[56px] font-semibold leading-none tracking-[-0.04em] tabular-nums ${scoreTone(scoreNum ?? 0)}`}>{scoreNum ?? '—'}</span>
                      <span className="mb-1.5 text-[20px] text-muted">/100</span>
                    </div>
                    <p className="mt-3 text-[14px] font-semibold text-accent leading-5">{result.verdict || '—'}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-4 content-center">
                    <div><p className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase mb-1">{t.app.awardEvaluated}</p><p className="text-[13px] font-medium text-ink leading-5">{result.award_requested || awardType}</p></div>
                    <div><p className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase mb-1">{t.app.pages}</p><p className="text-[13px] font-medium text-ink leading-5">{result.portfolio_compliance?.page_limit || 'N/D'}</p></div>
                    <div><p className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase mb-1">{t.app.coverage}</p><p className="text-[13px] font-medium text-ink leading-5">{result.portfolio_compliance?.content_coverage || 'N/D'}</p></div>
                    <div><p className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase mb-1">{t.app.evidence}</p><p className="text-[13px] font-medium text-ink leading-5">{result.portfolio_compliance?.evidence_quality || 'N/D'}</p></div>
                  </div>
                </div>

                <div className="rounded-2xl border border-line p-5">
                  <div className="mb-3 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-sky-500" /><h3 className="text-[13px] font-semibold text-ink">{t.app.analysis}</h3></div>
                  <p className="text-[14px] leading-7 text-[#3f3f3d] whitespace-pre-wrap">{result.analysis || '—'}</p>
                </div>

                <div className="rounded-2xl border border-amber-200/70 bg-amber-50/40 p-5">
                  <div className="mb-3 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" /><h3 className="text-[13px] font-semibold text-ink">{t.app.gap}</h3></div>
                  <p className="text-[14px] leading-7 text-[#3f3f3d] whitespace-pre-wrap">{(result as any).unified_gap || (result as any).gap || '—'}</p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <ListBlock title={t.app.critical} items={critical} empty={t.app.noData} tone="red" />
                  <ListBlock title={t.app.strengths} items={strengths} empty={t.app.noData} tone="green" />
                  <ListBlock title={t.app.nextActions} items={actions} empty={t.app.noData} tone="blue" />
                </div>

                <div className="rounded-2xl border border-line p-5">
                  <div className="mb-4 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-violet-500" /><h3 className="text-[13px] font-semibold text-ink">{t.app.suggestions}</h3></div>
                  {suggestionsEntries.length === 0 ? (
                    <p className="text-[13px] leading-6 text-muted italic">{t.app.noSuggestions}</p>
                  ) : (
                    <div className="space-y-3">
                      {suggestionsEntries.flatMap(([category, items]) =>
                        (items as Array<Record<string, string>>).map((item, idx) => {
                          const issue = item.issue || (lang === 'en' ? 'Suggestion' : 'Sugerencia');
                          const why = item.why_it_matters_for_judges || item.why || '';
                          const change = item.suggested_portfolio_change || item.suggestion || '';
                          const how = item.how_to_do_it_without_inventing_information || '';
                          return (
                            <div key={`${category}-${idx}`} className="rounded-xl border border-line bg-paper/50 p-4">
                              <div className="mb-2 flex flex-wrap items-center gap-2">
                                <span className="inline-flex rounded-md border border-stone-200 bg-white px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-muted uppercase">{niceCategory(category)}</span>
                              </div>
                              <p className="text-[14px] font-semibold leading-6 text-ink">{issue}</p>
                              {change && <p className="mt-2 text-[13px] leading-6 text-[#3f3f3d]"><span className="font-medium text-ink">{t.app.suggestedChange}</span> {change}</p>}
                              {why && <p className="mt-1.5 text-[13px] leading-6 text-muted"><span className="font-medium text-[#555]">{t.app.why}</span> {why}</p>}
                              {how && <p className="mt-1.5 text-[13px] leading-6 text-muted"><span className="font-medium text-[#555]">{t.app.how}</span> {how}</p>}
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-line p-5">
                  <div className="mb-4 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cyan-600" /><h3 className="text-[13px] font-semibold text-ink">{t.app.questions}</h3></div>
                  {questionList.length === 0 ? (
                    <p className="text-[13px] leading-6 text-muted italic">{t.app.noQuestions}</p>
                  ) : (
                    <div className="space-y-3">
                      {questionList.map((item, idx) => {
                        const q = item.question || '';
                        const tests = item.what_the_judge_is_testing || '';
                        const level = (item as any).dificult_level || (item as any).difficulty_level || '';
                        const strategy = item.suggested_answer_strategy || '';
                        const category = (item as any).judge_profile || (item as any)._category || '';
                        return (
                          <div key={idx} className="rounded-xl border border-line bg-paper/50 p-4">
                            <div className="mb-2 flex flex-wrap items-center gap-2">
                              {category && <span className="inline-flex rounded-md border border-stone-200 bg-white px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-muted uppercase">{niceCategory(category)}</span>}
                              {level && <span className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] uppercase ${levelTone(level)}`}>{level}</span>}
                            </div>
                            <p className="text-[14px] font-semibold leading-6 text-ink">“{q}”</p>
                            {tests && <p className="mt-2 text-[13px] leading-6 text-muted"><span className="font-medium text-[#555]">{t.app.whatTests}</span> {tests}</p>}
                            {strategy && <p className="mt-2 border-t border-line pt-2 text-[13px] leading-6 text-[#3E5E51]"><span className="font-medium text-[#2F5A49]">{t.app.strategy}</span> {strategy}</p>}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <details className="rounded-2xl border border-line bg-paper/30">
                  <summary className="cursor-pointer px-5 py-4 text-[13px] font-medium text-muted hover:text-ink select-none">{t.app.rawJson}</summary>
                  <div className="border-t border-line px-5 py-4">
                    <pre className="overflow-auto max-h-96 font-mono text-[11px] leading-6 text-[#4f6a5d] whitespace-pre-wrap break-words">{JSON.stringify(result, null, 2)}</pre>
                  </div>
                </details>
              </div>
            )}
          </section>
        </div>

        <footer className="mt-10 border-t border-line pt-6 pb-2 text-center font-mono text-[11px] tracking-[0.02em] text-muted">
          {t.app.footer}
        </footer>
      </div>
    </div>
  );
}

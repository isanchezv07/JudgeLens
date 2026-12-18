import type { APIRoute } from 'astro';
import { analyzePortfolio } from '@/server/analyze';

export const prerender = false;

// Límite conservador para caber dentro del body limit de funciones serverless (Vercel ~4.5MB).
const MAX_BYTES = 4 * 1024 * 1024;

export const POST: APIRoute = async ({ request }) => {
  try {
    // Validación CSRF manual basada en el host real de la petición. Astro.site no
    // siempre coincide en Vercel (dominio personalizado, preview, etc.).
    const origin = request.headers.get('origin');
    if (origin) {
      let sameOrigin = false;
      try {
        const originHost = new URL(origin).host.toLowerCase();
        const requestHost = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '')
          .split(',')[0]
          .trim()
          .toLowerCase();
        sameOrigin = originHost === requestHost;
      } catch {}
      if (!sameOrigin) {
        return new Response(JSON.stringify({ error: 'Solicitud rechazada: origen no válido.' }), { status: 403 });
      }
    }

    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('multipart/form-data')) {
      return new Response(JSON.stringify({ error: 'Se esperaba multipart/form-data.' }), { status: 400 });
    }

    const form = await request.formData();
    const file = form.get('portfolio');
    const awardType = String(form.get('awardType') || 'Nivel World Champion');
    const provider = String(form.get('provider') || 'gemini') as 'gemini' | 'openai' | 'claude';
    const apiKey = String(form.get('apiKey') || '').trim();
    const model = String(form.get('model') || '').trim();
    const eventLevel = String(form.get('eventLevel') || 'A');

    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'Falta la API key. Se usa solo para esta solicitud y no se guarda.' }), { status: 400 });
    }
    if (!(file instanceof File) || file.size === 0) {
      return new Response(JSON.stringify({ error: 'No se subió ningún archivo PDF.' }), { status: 400 });
    }
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      return new Response(JSON.stringify({ error: 'El portafolio debe ser un PDF.' }), { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return new Response(JSON.stringify({ error: 'El PDF supera el límite de 4MB. Comprime el archivo e inténtalo de nuevo.' }), { status: 413 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const fileBase64 = bytes.toString('base64');

    const result = await analyzePortfolio({
      apiKey,
      provider,
      model: model || undefined,
      awardType,
      eventLevel,
      fileBase64,
      mimeType: 'application/pdf',
    });

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  } catch (err: any) {
    console.error('[analyze]', err);
    return new Response(JSON.stringify({ error: err?.message || 'Error interno del servidor.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
};

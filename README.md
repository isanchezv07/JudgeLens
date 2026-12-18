# JudgeLens

JudgeLens es una herramienta web (no oficial) para que equipos de FTC revisen su portafolio con ayuda de IA.

## Qué hace
- Subes tu portafolio en PDF.
- Eliges premio y nivel de evento.
- Conectas tu propia API key (Gemini, OpenAI/ChatGPT o Claude).
- Recibes feedback: puntaje, brechas, sugerencias y preguntas tipo juez.

> Guía orientativa, no oficial y no afiliada a FIRST. El feedback no es 100% exacto y no garantiza ganar ningún premio.

## Privacidad
- Tu API key y tu PDF no se guardan en el servidor. Se usan solo para generar el feedback.

## Desarrollo
```bash
npm install
npm run dev
```

## Feedback (Web3Forms)
Configura la clave pública en `.env` (debe tener prefijo `PUBLIC_` para que esté disponible en el cliente):
```env
PUBLIC_WEB3FORMS_KEY=tu_access_key
```

## Estructura de prompts
- `src/server/analyze.ts`
- `src/server/promptMap.ts`
- `src/server/prompts/buildPrompt.ts`
- `src/server/prompts/shared/*`
- `src/server/prompts/awards/*`
- `skills/` (fuente de verdad)

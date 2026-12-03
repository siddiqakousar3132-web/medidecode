// STEP 4 — Simple explanation with AI + NLP.
// The AI only WRITES WORDS (explanations, summary, questions, glossary).
// It never changes values, units, ranges or the high/low status: those come from parser.js.

import { generateText, Output, jsonSchema } from 'ai';

const MODEL = process.env.AI_MODEL || 'openai/gpt-5-mini';
const MAX_REPORT_CHARS = 12000;

const SYSTEM_PROMPT = `You are a patient-education assistant that explains medical lab reports in plain, friendly language (about a 6th–8th grade reading level).

Strict rules:
- Educational only. Never diagnose, never say the person "has" a condition, never suggest treatments, medicines, doses, or diet plans.
- Never change, round, or re-calculate any value, unit, or reference range. Do not repeat numbers unless quoting them exactly.
- The "status" for each test was calculated by comparing the value to the printed range. Do not contradict it.
- When a value is outside the range, explain neutrally that results outside a range are common, can have many causes (including how the sample was taken), and must be interpreted by a doctor.
- Use short sentences. Explain any medical word you use.
- Always encourage the person to discuss results with their doctor, who knows their full clinical context.`;

const RESULT_SCHEMA = jsonSchema({
  type: 'object',
  additionalProperties: false,
  required: ['summary', 'explanations', 'questionsForDoctor', 'glossary'],
  properties: {
    summary: {
      type: 'string',
      description: 'A 3–5 sentence plain-language overview of the whole report. No diagnosis.',
    },
    explanations: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['id', 'explanation'],
        properties: {
          id: { type: 'integer', description: 'The id of the test from the list.' },
          explanation: {
            type: 'string',
            description: '2–3 simple sentences: what the test measures and what being in/out of range generally means.',
          },
        },
      },
    },
    questionsForDoctor: {
      type: 'array',
      items: { type: 'string' },
      description: '3–5 helpful questions the patient could ask their doctor.',
    },
    glossary: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['term', 'meaning'],
        properties: { term: { type: 'string' }, meaning: { type: 'string' } },
      },
      description: 'Up to 6 medical words from the report explained simply.',
    },
  },
});

export function isAIConfigured() {
  return Boolean(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN);
}

export async function explainWithAI({ reportText, tests }) {
  const testList = tests.map(({ id, name, value, unit, referenceRange, status }) => ({
    id,
    name,
    value,
    unit,
    referenceRange,
    status,
  }));

  const { output } = await generateText({
    model: MODEL,
    system: SYSTEM_PROMPT,
    output: Output.object({ schema: RESULT_SCHEMA }),
    prompt: `Tests found in the report (values are exact; do not modify):
${JSON.stringify(testList, null, 2)}

Original report text (for context only):
"""
${reportText.slice(0, MAX_REPORT_CHARS)}
"""`,
  });

  return output;
}

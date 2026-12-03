// STEP 6 — Report summary.
// Glues everything together: parse -> add health info -> AI explanations (or
// built-in fallback) -> one result object that the webpage displays.

import { parseReport } from './parser.js';
import { getTestInfoByKey } from './knowledge.js';
import { explainWithAI, isAIConfigured } from './ai.js';
import { buildGlossary } from './glossary.js';

export const DISCLAIMER =
  'This tool is for education only. It is not a medical diagnosis or treatment advice. ' +
  'Reference ranges differ between labs, ages and sexes. Only your doctor can interpret these ' +
  'results in the context of your health history, symptoms and other tests.';

const STATUS_WORDS = { high: 'above', low: 'below' };

function builtInExplanation(test, info) {
  if (!info) {
    return test.status === 'no-range'
      ? 'This report line did not include a reference range, so we cannot compare it. Ask your doctor what this test measures.'
      : 'We do not have a simple description for this test yet. Your doctor or the lab can explain what it measures.';
  }
  const position =
    test.status === 'normal'
      ? 'Your value is inside the reference range printed on this report.'
      : test.status === 'no-range'
        ? 'No reference range was printed next to this value, so we cannot compare it.'
        : `Your value is ${STATUS_WORDS[test.status]} the reference range printed on this report. ${test.status === 'high' ? info.high : info.low} Many things can affect a single result, so your doctor will look at it together with your overall health.`;
  return `${info.what} ${position}`;
}

function builtInSummary(tests) {
  if (tests.length === 0) {
    return 'We could not find lab values with reference ranges in this report. Try pasting the text of the results table, or check the report with your doctor.';
  }
  const outside = tests.filter((t) => t.status === 'high' || t.status === 'low');
  const noRange = tests.filter((t) => t.status === 'no-range');
  const parts = [`We found ${tests.length} test result${tests.length === 1 ? '' : 's'} in your report.`];
  parts.push(
    outside.length === 0
      ? 'All results with a printed reference range are inside that range.'
      : `${outside.length} ${outside.length === 1 ? 'result is' : 'results are'} outside the printed reference range: ${outside.map((t) => t.name).join(', ')}.`,
  );
  if (noRange.length) parts.push(`${noRange.length} result(s) had no reference range printed.`);
  parts.push('Being outside a range does not by itself mean something is wrong. Please review these results with your doctor.');
  return parts.join(' ');
}

const DEFAULT_QUESTIONS = [
  'Which of these results matter most for me, and why?',
  'Could anything (food, medicines, timing of the test) have affected these results?',
  'Do any of these results need to be repeated or followed up?',
  'How do these results compare with my previous tests?',
];

export async function analyzeReport(reportText) {
  const tests = parseReport(reportText).map((test) => {
    const info = getTestInfoByKey(test.infoKey);
    return {
      ...test,
      category: info?.category ?? 'Other',
      healthInfo: info ? { title: info.title, what: info.what, high: info.high, low: info.low } : null,
      explanation: builtInExplanation(test, info),
    };
  });

  let summary = builtInSummary(tests);
  let questionsForDoctor = DEFAULT_QUESTIONS;
  let glossary = buildGlossary(reportText);
  let aiUsed = false;
  let aiError = null;

  if (isAIConfigured() && reportText.trim()) {
    try {
      const ai = await explainWithAI({ reportText, tests });
      for (const { id, explanation } of ai.explanations ?? []) {
        const test = tests.find((t) => t.id === id);
        if (test && explanation) test.explanation = explanation;
      }
      if (ai.summary) summary = ai.summary;
      if (ai.questionsForDoctor?.length) questionsForDoctor = ai.questionsForDoctor;
      if (ai.glossary?.length) glossary = ai.glossary;
      aiUsed = true;
    } catch (error) {
      console.error('[analyze] AI explanation failed, using built-in explanations:', error.message);
      aiError = 'AI explanations were unavailable, so built-in explanations are shown.';
    }
  }

  const counts = {
    total: tests.length,
    outsideRange: tests.filter((t) => t.status === 'high' || t.status === 'low').length,
    withinRange: tests.filter((t) => t.status === 'normal').length,
    noRange: tests.filter((t) => t.status === 'no-range').length,
  };

  return { summary, counts, tests, questionsForDoctor, glossary, aiUsed, aiError, disclaimer: DISCLAIMER };
}

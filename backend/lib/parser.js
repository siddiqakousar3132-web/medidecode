// STEP 3 — Report analysis.
// Reads report text line by line and pulls out: test name, value, unit and
// reference range. Everything is copied EXACTLY as printed in the report.
// The "status" is calculated by simple math (value vs. printed range), never by AI,
// so the numbers the patient sees can always be checked against the original paper.

import { findTestInfo } from './knowledge.js';

const NUMBER = String.raw`\d+(?:\.\d+)?`;

// Matches a reference range at the END of a line, e.g.
// "13.5 - 17.5", "(70-99)", "Ref: 0.4 to 4.0", "<100", "> 40", "13.5-17.5 g/dL"
const RANGE_AT_END = new RegExp(
  String.raw`(?:ref(?:erence)?\.?\s*(?:range|interval|values?)?\s*[:\-]?\s*)?[(\[]?\s*` +
    String.raw`((${NUMBER})\s*(?:-|–|—|to)\s*(${NUMBER})|(<=|>=|<|>|≤|≥)\s*(${NUMBER}))` +
    String.raw`\s*[)\]]?\s*([A-Za-zµμ%/^0-9.*]+(?:/[A-Za-zµμ0-9.^]+)?)?\s*$`,
  'i',
);

// Matches "<name> <value> <rest>" e.g. "Hemoglobin 11.2 L g/dL"
const NAME_AND_VALUE = new RegExp(
  String.raw`^\s*(.*?[A-Za-z0-9)\]%])[\s:=]+([<>]?\s*${NUMBER})(?:\s+(.*?))?\s*$`,
);

const FLAG_TOKENS = new Set(['H', 'L', 'HH', 'LL', 'HIGH', 'LOW', '(H)', '(L)', '*', 'ABNORMAL']);
const MAX_UNIT_LENGTH = 16;

function cleanName(raw) {
  return raw
    .replace(/^\s*(?:\d+[.)]\s+|[•*\-]\s+)/, '')
    .replace(/[\s:=\-–]+$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function splitFlagAndUnit(rest) {
  if (!rest) return { flag: null, unit: '' };
  let flag = null;
  const unitParts = [];
  for (const token of rest.split(/\s+/)) {
    if (FLAG_TOKENS.has(token.toUpperCase())) flag = token.replace(/[()]/g, '');
    else unitParts.push(token);
  }
  const unit = unitParts.join(' ');
  return { flag, unit: unit.length <= MAX_UNIT_LENGTH ? unit : '' };
}

function parseRange(match) {
  const [, printed, low, high, operator, limit] = match;
  if (operator) {
    return { printed: printed.trim(), operator: operator.replace('≤', '<=').replace('≥', '>='), limit: Number(limit) };
  }
  return { printed: printed.trim(), low: Number(low), high: Number(high) };
}

export function getStatus(value, range) {
  if (!range || Number.isNaN(value)) return 'no-range';
  if (range.operator) {
    const { operator, limit } = range;
    if (operator === '<' && value >= limit) return 'high';
    if (operator === '<=' && value > limit) return 'high';
    if (operator === '>' && value <= limit) return 'low';
    if (operator === '>=' && value < limit) return 'low';
    return 'normal';
  }
  if (value < range.low) return 'low';
  if (value > range.high) return 'high';
  return 'normal';
}

export function parseLine(line) {
  const rangeMatch = line.match(RANGE_AT_END);
  const textBeforeRange = rangeMatch ? line.slice(0, rangeMatch.index) : line;
  const valueMatch = textBeforeRange.match(NAME_AND_VALUE);
  if (!valueMatch) return null;

  const name = cleanName(valueMatch[1]);
  if (name.length < 2 || name.length > 60 || !/[A-Za-z]{2}/.test(name)) return null;

  const info = findTestInfo(name);
  // Without a printed range we only keep lines we recognise, to avoid picking up
  // things like "Age 45" or "Room 12".
  if (!rangeMatch && !info) return null;

  const { flag, unit: unitBeforeRange } = splitFlagAndUnit(valueMatch[3]);
  const range = rangeMatch ? parseRange(rangeMatch) : null;
  const unitAfterRange = rangeMatch?.[6] && rangeMatch[6].length <= MAX_UNIT_LENGTH ? rangeMatch[6] : '';
  const printedValue = valueMatch[2].replace(/\s+/g, '');
  const numericValue = Number(printedValue.replace(/[<>]/g, ''));

  return {
    name,
    value: printedValue,
    unit: unitBeforeRange || unitAfterRange,
    referenceRange: range ? range.printed : '',
    reportFlag: flag,
    status: getStatus(numericValue, range),
    numeric: { value: numericValue, ...(range ?? {}) },
    originalLine: line.trim(),
    infoKey: info?.key ?? null,
  };
}

export function parseReport(text) {
  const tests = [];
  for (const line of text.split(/\r?\n/)) {
    if (!/\d/.test(line)) continue;
    const parsed = parseLine(line);
    if (parsed) tests.push({ id: tests.length, ...parsed });
  }
  return tests;
}

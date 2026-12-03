// STEP 7 — Testing. Run with:  pnpm test   (or: node --test tests/)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseLine, parseReport, getStatus } from '../lib/parser.js';

test('keeps value, unit and range exactly as printed', () => {
  const result = parseLine('Hemoglobin                11.2 L    g/dL          12.0 - 15.5');
  assert.equal(result.name, 'Hemoglobin');
  assert.equal(result.value, '11.2');
  assert.equal(result.unit, 'g/dL');
  assert.equal(result.referenceRange, '12.0 - 15.5');
  assert.equal(result.reportFlag, 'L');
  assert.equal(result.status, 'low');
});

test('understands "<" and ">" style ranges', () => {
  assert.equal(parseLine('LDL Cholesterol  138  mg/dL  <100').status, 'high');
  assert.equal(parseLine('HDL Cholesterol  52  mg/dL  >40').status, 'normal');
  assert.equal(parseLine('HDL Cholesterol  38  mg/dL  >40').status, 'low');
});

test('understands brackets, colons and "to"', () => {
  const result = parseLine('Glucose (Fasting): 126 mg/dL (70 to 99)');
  assert.equal(result.name, 'Glucose (Fasting)');
  assert.equal(result.value, '126');
  assert.equal(result.referenceRange, '70 to 99');
  assert.equal(result.status, 'high');
});

test('keeps units with numbers in them', () => {
  const result = parseLine('WBC Count   7.4   x10^3/uL   4.0 - 11.0');
  assert.equal(result.unit, 'x10^3/uL');
  assert.equal(result.status, 'normal');
});

test('ignores lines that are not results', () => {
  assert.equal(parseLine('Patient ID 1234-5678'), null);
  assert.equal(parseLine('Phone: 555-1234'), null);
  assert.equal(parseLine('Test   Result   Unit   Reference Range'), null);
});

test('range edges count as within range', () => {
  assert.equal(getStatus(4.0, { low: 4.0, high: 11.0 }), 'normal');
  assert.equal(getStatus(11.0, { low: 4.0, high: 11.0 }), 'normal');
});

test('finds every result in the sample report', () => {
  const text = readFileSync(new URL('../public/sample-report.txt', import.meta.url), 'utf8');
  const tests = parseReport(text);
  assert.equal(tests.length, 18);
  assert.ok(tests.some((t) => t.name === 'Vitamin B12' && t.value === '410'));
  const outside = tests.filter((t) => t.status === 'high' || t.status === 'low').map((t) => t.name);
  assert.deepEqual(outside, [
    'Hemoglobin',
    'Hematocrit',
    'MCV',
    'Fasting Glucose',
    'Total Cholesterol',
    'LDL Cholesterol',
    'Vitamin D (25-OH)',
    'Ferritin',
  ]);
});

// Built-in glossary: common words found on lab reports, explained simply.
// Used when AI is not available, so the "Words in your report" box is never empty.

const TERMS = [
  { term: 'Reference range', match: /reference|ref\.?\s*range|normal range|bio\.?\s*ref/i, meaning: 'The range of values the lab usually sees in healthy people. Each lab sets its own, so always use the range printed on your report.' },
  { term: 'H / L flag', match: /\s[HL]\s/, meaning: 'Letters some labs print next to a result: H means higher than the printed range, L means lower. A flag is not a diagnosis.' },
  { term: 'Fasting', match: /fasting/i, meaning: 'The test was done after not eating for a set time (often 8–12 hours), because food can change the result.' },
  { term: 'mg/dL', match: /mg\/dl/i, meaning: 'Milligrams per decilitre: how much of a substance is in a small, fixed amount of blood.' },
  { term: 'g/dL', match: /\bg\/dl/i, meaning: 'Grams per decilitre: a unit often used for hemoglobin.' },
  { term: 'mmol/L', match: /mmol\/l/i, meaning: 'Millimoles per litre: a unit that counts particles of a substance in a litre of blood.' },
  { term: 'U/L', match: /\bu\/l\b|iu\/l/i, meaning: 'Units per litre: a unit used for enzymes, such as liver enzymes.' },
  { term: 'ng/mL and pg/mL', match: /ng\/ml|pg\/ml/i, meaning: 'Nanograms or picograms per millilitre: units for substances found in very small amounts, like vitamins and ferritin.' },
  { term: 'fL', match: /\bfl\b/i, meaning: 'Femtolitre: a tiny unit of volume used to describe the size of red blood cells (MCV).' },
  { term: 'x10^3/uL', match: /x\s*10\^?3|10\^3\/|\/cumm|\/ul/i, meaning: 'Thousands of cells per microlitre of blood. Used for counts such as white blood cells and platelets.' },
  { term: 'Complete Blood Count (CBC)', match: /complete blood count|\bcbc\b/i, meaning: 'A group of tests that looks at your red blood cells, white blood cells and platelets.' },
  { term: 'Lipid profile', match: /lipid/i, meaning: 'A group of tests that measures fats in your blood, such as cholesterol and triglycerides.' },
  { term: 'Thyroid tests', match: /thyroid|\btsh\b/i, meaning: 'Tests that show how your thyroid gland, which helps control your energy use, is working.' },
];

export function buildGlossary(reportText) {
  return TERMS.filter(({ match }) => match.test(reportText)).map(({ term, meaning }) => ({ term, meaning }));
}

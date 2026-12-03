// STEP 5 — Health information.
// A small built-in dictionary of common lab tests, written in plain language.
// It is used for the "Health information" section, and as a backup explanation
// when AI is not available. It is EDUCATIONAL ONLY: it describes what a test
// measures, never what a specific result means for a specific person.

export const TESTS = [
  {
    key: 'hemoglobin',
    aliases: ['hemoglobin', 'haemoglobin', 'hgb', 'hb'],
    title: 'Hemoglobin',
    category: 'Blood count',
    what: 'A protein inside red blood cells that carries oxygen from your lungs to the rest of your body.',
    high: 'Higher values can be seen with things like dehydration, smoking, or living at high altitude.',
    low: 'Lower values are often discussed in relation to anemia, which has many possible causes.',
  },
  {
    key: 'hematocrit',
    aliases: ['hematocrit', 'haematocrit', 'hct', 'pcv', 'packed cell volume'],
    title: 'Hematocrit',
    category: 'Blood count',
    what: 'The percentage of your blood that is made up of red blood cells.',
    high: 'Can read higher when the body is low on fluids, among other reasons.',
    low: 'Often moves together with hemoglobin; lower values are commonly reviewed alongside it.',
  },
  {
    key: 'rbc',
    aliases: ['rbc', 'red blood cell', 'red blood cells', 'red cell count', 'erythrocytes'],
    title: 'Red blood cell count',
    category: 'Blood count',
    what: 'How many red blood cells are in a small amount of blood. These cells carry oxygen.',
    high: 'Can be higher with dehydration or conditions that make the body produce more red cells.',
    low: 'Can be lower with blood loss, nutrition issues, or other conditions.',
  },
  {
    key: 'wbc',
    aliases: ['wbc', 'white blood cell', 'white blood cells', 'total leukocyte count', 'tlc', 'leukocytes'],
    title: 'White blood cell count',
    category: 'Blood count',
    what: 'White blood cells are part of your immune system and help your body fight germs.',
    high: 'Often rises when the body is fighting an infection or inflammation, or under stress.',
    low: 'Can be lower with some viral infections, certain medicines, or other conditions.',
  },
  {
    key: 'platelets',
    aliases: ['platelet', 'platelets', 'plt', 'platelet count'],
    title: 'Platelets',
    category: 'Blood count',
    what: 'Tiny cell fragments that help your blood clot when you get a cut.',
    high: 'Can go up temporarily after infection, inflammation, or blood loss.',
    low: 'Lower counts can affect clotting and are reviewed by doctors with other results.',
  },
  {
    key: 'mcv',
    aliases: ['mcv', 'mean corpuscular volume'],
    title: 'MCV (red cell size)',
    category: 'Blood count',
    what: 'The average size of your red blood cells.',
    high: 'Larger cells can be linked to things like low vitamin B12 or folate.',
    low: 'Smaller cells are often looked at together with iron levels.',
  },
  {
    key: 'glucose',
    aliases: ['glucose', 'blood sugar', 'fasting blood sugar', 'fbs', 'fasting glucose', 'random blood sugar', 'rbs'],
    title: 'Blood glucose (sugar)',
    category: 'Blood sugar',
    what: 'The amount of sugar in your blood at the time of the test. Your body uses it for energy.',
    high: 'Can be higher if you ate before the test, are unwell or stressed, or have trouble processing sugar.',
    low: 'Can be lower after not eating for a long time, after exercise, or with some medicines.',
  },
  {
    key: 'hba1c',
    aliases: ['hba1c', 'a1c', 'glycated hemoglobin', 'glycosylated hemoglobin', 'hemoglobin a1c'],
    title: 'HbA1c',
    category: 'Blood sugar',
    what: 'Shows your average blood sugar over roughly the past 2–3 months.',
    high: 'Higher values mean blood sugar has been higher on average over recent months.',
    low: 'Low values are uncommon and can be affected by some blood conditions.',
  },
  {
    key: 'ldl',
    aliases: ['ldl', 'ldl cholesterol', 'ldl-c', 'low density lipoprotein'],
    title: 'LDL cholesterol',
    category: 'Cholesterol',
    what: 'Often called "bad" cholesterol because high levels can build up in blood vessel walls.',
    high: 'Higher values are something doctors consider when looking at heart and blood vessel health.',
    low: 'Low LDL is usually not a concern, but your doctor will look at the full picture.',
  },
  {
    key: 'hdl',
    aliases: ['hdl', 'hdl cholesterol', 'hdl-c', 'high density lipoprotein'],
    title: 'HDL cholesterol',
    category: 'Cholesterol',
    what: 'Often called "good" cholesterol because it helps carry extra cholesterol away to the liver.',
    high: 'Higher HDL is generally seen as favourable, though very high values are reviewed individually.',
    low: 'Lower HDL is one of the factors doctors consider for heart health.',
  },
  {
    key: 'triglycerides',
    aliases: ['triglycerides', 'triglyceride', 'tg'],
    title: 'Triglycerides',
    category: 'Cholesterol',
    what: 'A type of fat in your blood that stores extra energy from food.',
    high: 'Can be higher if you ate recently before the test, and with diet, alcohol, or other factors.',
    low: 'Low values are usually not a concern.',
  },
  {
    key: 'cholesterol',
    aliases: ['total cholesterol', 'cholesterol', 'serum cholesterol'],
    title: 'Total cholesterol',
    category: 'Cholesterol',
    what: 'The total amount of cholesterol in your blood. Your body needs some to build cells.',
    high: 'Higher values are looked at together with LDL and HDL to understand heart health.',
    low: 'Low values are less common and are interpreted alongside other results.',
  },
  {
    key: 'creatinine',
    aliases: ['creatinine', 'serum creatinine', 's. creatinine'],
    title: 'Creatinine',
    category: 'Kidney',
    what: 'A waste product from your muscles. Healthy kidneys filter it out of your blood.',
    high: 'Can be higher with dehydration, high muscle mass, some medicines, or reduced kidney filtering.',
    low: 'Can be lower in people with less muscle mass.',
  },
  {
    key: 'urea',
    aliases: ['bun', 'blood urea nitrogen', 'urea', 'blood urea'],
    title: 'Urea / BUN',
    category: 'Kidney',
    what: 'A waste product made when your body breaks down protein. Kidneys remove it.',
    high: 'Can be higher with dehydration, a high-protein diet, or reduced kidney filtering.',
    low: 'Can be lower with a low-protein diet or some liver conditions.',
  },
  {
    key: 'egfr',
    aliases: ['egfr', 'gfr', 'estimated glomerular filtration rate'],
    title: 'eGFR',
    category: 'Kidney',
    what: 'An estimate of how well your kidneys are filtering your blood, calculated from creatinine.',
    high: 'Higher values usually mean good filtering.',
    low: 'Lower values can mean the kidneys are filtering less; doctors look at this over time.',
  },
  {
    key: 'uric-acid',
    aliases: ['uric acid', 'serum uric acid'],
    title: 'Uric acid',
    category: 'Kidney',
    what: 'A waste product made when the body breaks down certain foods. Kidneys remove it.',
    high: 'Higher levels can be linked with diet, fluids, kidney function, and a condition called gout.',
    low: 'Low levels are uncommon and usually not a concern.',
  },
  {
    key: 'alt',
    aliases: ['alt', 'sgpt', 'alanine aminotransferase', 'alanine transaminase'],
    title: 'ALT (liver enzyme)',
    category: 'Liver',
    what: 'An enzyme found mostly in the liver. Small amounts in blood are normal.',
    high: 'Higher levels can happen when liver cells are irritated, e.g. by medicines, alcohol, or fat in the liver.',
    low: 'Low values are usually not a concern.',
  },
  {
    key: 'ast',
    aliases: ['ast', 'sgot', 'aspartate aminotransferase', 'aspartate transaminase'],
    title: 'AST (liver enzyme)',
    category: 'Liver',
    what: 'An enzyme found in the liver and muscles.',
    high: 'Can rise with liver irritation and also after hard exercise or muscle injury.',
    low: 'Low values are usually not a concern.',
  },
  {
    key: 'alp',
    aliases: ['alp', 'alkaline phosphatase'],
    title: 'Alkaline phosphatase (ALP)',
    category: 'Liver',
    what: 'An enzyme found in the liver and bones.',
    high: 'Can be higher with liver or bone activity; it is naturally higher in growing children.',
    low: 'Low values are uncommon.',
  },
  {
    key: 'bilirubin',
    aliases: ['bilirubin', 'total bilirubin', 'bilirubin total', 'direct bilirubin', 'indirect bilirubin'],
    title: 'Bilirubin',
    category: 'Liver',
    what: 'A yellow substance made when old red blood cells break down. The liver processes it.',
    high: 'Higher levels can cause yellowing of the skin and are reviewed alongside other liver tests.',
    low: 'Low values are usually not a concern.',
  },
  {
    key: 'albumin',
    aliases: ['albumin', 'serum albumin'],
    title: 'Albumin',
    category: 'Liver',
    what: 'A protein made by the liver that helps keep fluid inside your blood vessels.',
    high: 'Can read higher with dehydration.',
    low: 'Can be lower with nutrition, liver, or kidney issues.',
  },
  {
    key: 'sodium',
    aliases: ['sodium', 'na', 'serum sodium'],
    title: 'Sodium',
    category: 'Electrolytes',
    what: 'A mineral that helps control the water balance in your body and supports nerves and muscles.',
    high: 'Often related to not having enough water in the body.',
    low: 'Can be related to too much water, some medicines, or other conditions.',
  },
  {
    key: 'potassium',
    aliases: ['potassium', 'k', 'serum potassium'],
    title: 'Potassium',
    category: 'Electrolytes',
    what: 'A mineral important for your heart rhythm, muscles, and nerves.',
    high: 'Can be affected by kidney function, some medicines, or how the blood sample was handled.',
    low: 'Can be affected by vomiting, diarrhea, or some medicines.',
  },
  {
    key: 'calcium',
    aliases: ['calcium', 'ca', 'serum calcium'],
    title: 'Calcium',
    category: 'Electrolytes',
    what: 'A mineral needed for strong bones and teeth, and for muscles and nerves to work.',
    high: 'Can be influenced by hormones, vitamin D, and some medicines.',
    low: 'Can be influenced by low vitamin D, low albumin, and other factors.',
  },
  {
    key: 'tsh',
    aliases: ['tsh', 'thyroid stimulating hormone', 'thyrotropin'],
    title: 'TSH (thyroid)',
    category: 'Thyroid',
    what: 'A hormone from the brain that tells your thyroid gland how much thyroid hormone to make.',
    high: 'A higher TSH can mean the brain is asking the thyroid to work harder.',
    low: 'A lower TSH can mean the thyroid is already making plenty of hormone.',
  },
  {
    key: 't4',
    aliases: ['t4', 'free t4', 'ft4', 'thyroxine'],
    title: 'T4 (thyroid hormone)',
    category: 'Thyroid',
    what: 'The main hormone made by your thyroid gland. It helps control your energy use.',
    high: 'Higher values mean more thyroid hormone in the blood.',
    low: 'Lower values mean less thyroid hormone in the blood.',
  },
  {
    key: 't3',
    aliases: ['t3', 'free t3', 'ft3', 'triiodothyronine'],
    title: 'T3 (thyroid hormone)',
    category: 'Thyroid',
    what: 'The active form of thyroid hormone that affects how your body uses energy.',
    high: 'Higher values mean more active thyroid hormone in the blood.',
    low: 'Lower values can be seen in thyroid conditions or during other illness.',
  },
  {
    key: 'vitamin-d',
    aliases: ['vitamin d', '25-oh vitamin d', '25 hydroxy vitamin d', 'vit d', '25(oh)d', 'vitamin d3'],
    title: 'Vitamin D',
    category: 'Vitamins & minerals',
    what: 'A vitamin that helps your body absorb calcium for healthy bones. Sunlight helps your skin make it.',
    high: 'Very high levels are uncommon and are usually related to supplements.',
    low: 'Low levels are very common, especially with little sun exposure.',
  },
  {
    key: 'vitamin-b12',
    aliases: ['vitamin b12', 'b12', 'cobalamin', 'vit b12'],
    title: 'Vitamin B12',
    category: 'Vitamins & minerals',
    what: 'A vitamin needed to make red blood cells and keep nerves healthy.',
    high: 'Higher levels are often related to supplements.',
    low: 'Low levels can be related to diet (e.g. vegetarian or vegan) or how the body absorbs B12.',
  },
  {
    key: 'iron',
    aliases: ['iron', 'serum iron'],
    title: 'Iron',
    category: 'Vitamins & minerals',
    what: 'A mineral your body uses to make hemoglobin.',
    high: 'Can be higher with supplements or conditions that store extra iron.',
    low: 'Can be lower with blood loss or low iron intake.',
  },
  {
    key: 'ferritin',
    aliases: ['ferritin', 'serum ferritin'],
    title: 'Ferritin',
    category: 'Vitamins & minerals',
    what: "A protein that stores iron. It shows how much iron your body has in reserve.",
    high: 'Can rise with inflammation as well as with extra iron stores.',
    low: 'Low ferritin usually means low iron stores.',
  },
  {
    key: 'crp',
    aliases: ['crp', 'c-reactive protein', 'c reactive protein', 'hs-crp', 'hscrp'],
    title: 'CRP',
    category: 'Inflammation',
    what: 'A protein that rises in the blood when there is inflammation somewhere in the body.',
    high: 'Can go up with infections, injuries, or long-term inflammation.',
    low: 'Low values are normal and expected.',
  },
];

function normalise(text) {
  return ` ${text.toLowerCase().replace(/[^a-z0-9()]+/g, ' ').trim()} `;
}

// Returns the dictionary entry whose alias best matches the test name.
// The longest matching alias wins, so "LDL Cholesterol" matches LDL, not Total cholesterol.
export function findTestInfo(testName) {
  const name = normalise(testName);
  let best = null;
  let bestLength = 0;
  for (const test of TESTS) {
    for (const alias of test.aliases) {
      const needle = normalise(alias);
      if (name.includes(needle) && needle.length > bestLength) {
        best = test;
        bestLength = needle.length;
      }
    }
  }
  return best;
}

export function getTestInfoByKey(key) {
  return TESTS.find((test) => test.key === key) ?? null;
}

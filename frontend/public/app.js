// Frontend interactivity: upload, send to the backend, and display results.
// All report text is inserted with textContent (never innerHTML) so a report
// cannot inject code into the page.

const $ = (selector) => document.querySelector(selector);

const form = $('#report-form');
const fileInput = $('#file-input');
const textInput = $('#text-input');
const dropZone = $('#drop-zone');
const fileNameEl = $('#file-name');
const errorEl = $('#form-error');
const analyzeBtn = $('#analyze-btn');
const loadingEl = $('#loading');
const resultsEl = $('#results');
const tabFile = $('#tab-file');
const tabText = $('#tab-text');

const STATUS_LABEL = {
  high: 'Above range',
  low: 'Below range',
  normal: 'Within range',
  'no-range': 'No range printed',
};

let activeMode = 'file';

// Small helper to build elements safely.
function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'className') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'style') Object.assign(node.style, value);
    else node.setAttribute(key, value);
  }
  for (const child of [].concat(children)) {
    if (child) node.append(child);
  }
  return node;
}

function statusPill(status) {
  return el('span', { className: `pill pill-${status}`, text: STATUS_LABEL[status] });
}

/* ---------- Tabs ---------- */
function selectTab(mode) {
  activeMode = mode;
  const isFile = mode === 'file';
  tabFile.setAttribute('aria-selected', String(isFile));
  tabText.setAttribute('aria-selected', String(!isFile));
  tabFile.tabIndex = isFile ? 0 : -1;
  tabText.tabIndex = isFile ? -1 : 0;
  $('#pane-file').hidden = !isFile;
  $('#pane-text').hidden = isFile;
}
tabFile.addEventListener('click', () => selectTab('file'));
tabText.addEventListener('click', () => selectTab('text'));
for (const tab of [tabFile, tabText]) {
  tab.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      const next = activeMode === 'file' ? tabText : tabFile;
      selectTab(activeMode === 'file' ? 'text' : 'file');
      next.focus();
    }
  });
}

/* ---------- File picking & drag-and-drop ---------- */
function showFileName() {
  const file = fileInput.files[0];
  fileNameEl.textContent = file ? `Selected: ${file.name}` : '';
}
fileInput.addEventListener('change', showFileName);

for (const type of ['dragenter', 'dragover']) {
  dropZone.addEventListener(type, (event) => {
    event.preventDefault();
    dropZone.classList.add('is-dragging');
  });
}
for (const type of ['dragleave', 'drop']) {
  dropZone.addEventListener(type, () => dropZone.classList.remove('is-dragging'));
}
dropZone.addEventListener('drop', (event) => {
  event.preventDefault();
  if (event.dataTransfer.files.length) {
    fileInput.files = event.dataTransfer.files;
    showFileName();
  }
});

/* ---------- Sample report ---------- */
$('#sample-btn').addEventListener('click', async () => {
  const response = await fetch('/sample-report.txt');
  textInput.value = await response.text();
  selectTab('text');
  textInput.focus();
});

$('#print-btn').addEventListener('click', () => window.print());

/* ---------- Submit ---------- */
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  errorEl.textContent = '';

  const body = new FormData();
  if (activeMode === 'file') {
    if (!fileInput.files[0]) {
      errorEl.textContent = 'Please choose a PDF or .txt file first.';
      return;
    }
    body.append('report', fileInput.files[0]);
  } else {
    if (!textInput.value.trim()) {
      errorEl.textContent = 'Please paste your report text first.';
      return;
    }
    body.append('text', textInput.value);
  }

  setLoading(true);
  try {
    const response = await fetch('/api/analyze', { method: 'POST', body });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Something went wrong.');
    renderResults(data);
  } catch (error) {
    errorEl.textContent = error.message;
  } finally {
    setLoading(false);
  }
});

function setLoading(isLoading) {
  analyzeBtn.disabled = isLoading;
  analyzeBtn.textContent = isLoading ? 'Reading…' : 'Simplify my report';
  loadingEl.hidden = !isLoading;
}

/* ---------- Render results ---------- */
function renderResults(data) {
  $('#ai-status').textContent = data.aiUsed
    ? 'Explanations written with AI and checked against your original values.'
    : data.aiError || 'Explanations come from our built-in health dictionary.';

  renderSummary(data);
  renderAbnormal(data.tests);
  renderTable(data.tests);
  renderExplanations(data.tests);
  renderQuestions(data.questionsForDoctor);
  renderGlossary(data.glossary);
  $('#final-disclaimer').textContent = data.disclaimer;

  resultsEl.hidden = false;
  resultsEl.focus();
  resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderSummary({ counts, summary }) {
  const items = [
    ['Tests found', counts.total, false],
    ['Outside range', counts.outsideRange, counts.outsideRange > 0],
    ['Within range', counts.withinRange, false],
  ];
  if (counts.noRange) items.push(['No range printed', counts.noRange, false]);

  $('#counts').replaceChildren(
    ...items.map(([label, value, isFlag]) =>
      el('div', { className: isFlag ? 'is-flag' : '' }, [el('dt', { text: label }), el('dd', { text: String(value) })]),
    ),
  );
  $('#summary-text').textContent = summary;
}

function formatValue(test) {
  return [test.value, test.unit].filter(Boolean).join(' ');
}

function renderAbnormal(tests) {
  const outside = tests.filter((t) => t.status === 'high' || t.status === 'low');
  const list = $('#abnormal-list');
  if (outside.length === 0) {
    list.replaceChildren(
      el('li', { className: 'empty-ok', text: 'No values were outside the reference ranges printed on this report.' }),
    );
    return;
  }
  list.replaceChildren(
    ...outside.map((test) =>
      el('li', { className: 'abnormal-item' }, [
        el('span', { className: 'abnormal-name', text: test.name }),
        el('span', { className: 'abnormal-value', text: `${formatValue(test)} · range ${test.referenceRange}` }),
        statusPill(test.status),
      ]),
    ),
  );
}

// Works out where the dot and the "normal band" sit on a 0–100% track.
function gaugePosition(numeric) {
  const { value } = numeric;
  let low;
  let high;
  if (numeric.operator) {
    const limit = numeric.limit;
    if (numeric.operator.startsWith('<')) [low, high] = [0, limit];
    else [low, high] = [limit, limit * 2];
  } else {
    [low, high] = [numeric.low, numeric.high];
  }
  const span = high - low || Math.abs(high) || 1;
  const min = Math.min(low - span * 0.5, value);
  const max = Math.max(high + span * 0.5, value);
  const toPercent = (n) => ((n - min) / (max - min)) * 100;
  return {
    bandLeft: toPercent(low),
    bandWidth: toPercent(high) - toPercent(low),
    dot: Math.min(100, Math.max(0, toPercent(value))),
  };
}

function gauge(test) {
  if (test.status === 'no-range') return statusPill(test.status);
  const pos = gaugePosition(test.numeric);
  return el('div', { className: 'gauge' }, [
    el('div', { className: 'gauge-track', 'aria-hidden': 'true' }, [
      el('span', { className: 'gauge-band', style: { left: `${pos.bandLeft}%`, width: `${pos.bandWidth}%` } }),
      el('span', { className: 'gauge-dot', style: { left: `${pos.dot}%` } }),
    ]),
    statusPill(test.status),
  ]);
}

function renderTable(tests) {
  const body = $('#results-body');
  if (tests.length === 0) {
    body.replaceChildren(
      el('tr', {}, [el('td', { colspan: '5', text: 'No lab values with reference ranges were found.' })]),
    );
    return;
  }
  body.replaceChildren(
    ...tests.map((test) => {
      const isFlag = test.status === 'high' || test.status === 'low';
      return el('tr', { className: isFlag ? 'is-flag' : '' }, [
        el('th', { scope: 'row', text: test.name }),
        el('td', { className: 'mono value', text: test.reportFlag ? `${test.value} ${test.reportFlag}` : test.value }),
        el('td', { className: 'mono', text: test.unit || '—' }),
        el('td', { className: 'mono', text: test.referenceRange || '—' }),
        el('td', {}, gauge(test)),
      ]);
    }),
  );
}

function renderExplanations(tests) {
  const container = $('#explanations');
  if (tests.length === 0) {
    container.replaceChildren(el('p', { className: 'muted', text: 'Nothing to explain yet.' }));
    return;
  }
  container.replaceChildren(
    ...tests.map((test, index) => {
      const info = test.healthInfo;
      const healthBox = info
        ? el('div', { className: 'health-info' }, [
            el('h4', { text: `Health information · ${info.title}` }),
            el('p', { text: info.what }),
            el('p', { text: `If higher: ${info.high}` }),
            el('p', { text: `If lower: ${info.low}` }),
          ])
        : null;
      const isFlag = test.status === 'high' || test.status === 'low';
      return el('details', { className: 'explain-item', ...(isFlag && index < 50 ? { open: '' } : {}) }, [
        el('summary', {}, [
          el('span', { text: test.name }),
          el('span', { className: 'category', text: test.category }),
          statusPill(test.status),
        ]),
        el('div', { className: 'explain-body' }, [
          el('p', { text: test.explanation }),
          el('div', { className: 'original-line', 'aria-label': 'Original line from your report', text: test.originalLine }),
          healthBox,
        ]),
      ]);
    }),
  );
}

function renderQuestions(questions) {
  $('#questions').replaceChildren(...questions.map((q) => el('li', { text: q })));
}

function renderGlossary(glossary) {
  const panel = $('#glossary-panel');
  panel.hidden = !glossary?.length;
  if (!glossary?.length) return;
  $('#glossary').replaceChildren(
    ...glossary.flatMap(({ term, meaning }) => [el('dt', { text: term }), el('dd', { text: meaning })]),
  );
}

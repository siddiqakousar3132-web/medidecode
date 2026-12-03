// STEP 1 — The backend (JavaScript with Node.js + Express).
// It serves the webpage from /public and offers one API: POST /api/analyze

import express from 'express';
import multer from 'multer';
import { extractTextFromFile, UserError } from './lib/extract.js';
import { analyzeReport } from './lib/analyze.js';
import { isAIConfigured } from './lib/ai.js';

const PORT = Number(process.env.PORT) || 3000;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_TEXT_CHARS = 50_000;
const ALLOWED_TYPES = new Set(['application/pdf', 'text/plain']);

const app = express();

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (process.env.NODE_ENV === 'production') {
    res.setHeader('Strict-Transport-Security', 'max-age=63072000');
  }
  next();
});

app.use(express.json({ limit: '200kb' }));
app.use(express.static('public'));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_BYTES, files: 1 },
  fileFilter: (req, file, callback) => {
    const name = file.originalname.toLowerCase();
    const okType = ALLOWED_TYPES.has(file.mimetype) || name.endsWith('.pdf') || name.endsWith('.txt');
    callback(okType ? null : new UserError('Please upload a PDF or a .txt file.'), okType);
  },
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, aiConfigured: isAIConfigured() });
});

app.post('/api/analyze', upload.single('report'), async (req, res, next) => {
  try {
    const text = req.file ? await extractTextFromFile(req.file) : String(req.body?.text ?? '');

    if (!text.trim()) {
      throw new UserError(
        req.file
          ? 'We could not read any text from this file. If it is a scanned image, try copying the results and pasting them as text.'
          : 'Please upload a report or paste its text first.',
      );
    }
    if (text.length > MAX_TEXT_CHARS) {
      throw new UserError('This report is too long. Please paste only the results section.');
    }

    const result = await analyzeReport(text);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  if (error instanceof UserError) return res.status(400).json({ error: error.message });
  if (error instanceof multer.MulterError) {
    const message = error.code === 'LIMIT_FILE_SIZE' ? 'File is too large (max 5 MB).' : error.message;
    return res.status(400).json({ error: message });
  }
  console.error('[server] Unexpected error:', error);
  res.status(500).json({ error: 'Something went wrong while reading the report. Please try again.' });
});

app.listen(PORT, () => {
  console.log(`Medical Report Simplifier running at http://localhost:${PORT}`);
  console.log(`AI explanations: ${isAIConfigured() ? 'enabled' : 'off (using built-in explanations)'}`);
});

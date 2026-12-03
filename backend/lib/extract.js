// STEP 2 — Upload medical reports.
// Turns an uploaded file (PDF or TXT) into plain text that the parser can read.

import { extractText, getDocumentProxy } from 'unpdf';

const MAX_PDF_PAGES = 20;

export async function extractTextFromFile(file) {
  const isPdf = file.mimetype === 'application/pdf' || file.originalname.toLowerCase().endsWith('.pdf');

  if (!isPdf) return file.buffer.toString('utf8');

  const pdf = await getDocumentProxy(new Uint8Array(file.buffer), { maxImageSize: 16_777_216 });
  if (pdf.numPages > MAX_PDF_PAGES) {
    throw new UserError(`Please upload a report with ${MAX_PDF_PAGES} pages or fewer.`);
  }
  const { text } = await extractText(pdf, { mergePages: true });
  return text;
}

export class UserError extends Error {}

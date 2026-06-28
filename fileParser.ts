// src/utils/fileParser.ts
//
// Extracts raw text from any supported file type, entirely client-side.
// This text is then sent to the `extract-candidate` Edge Function, which
// uses Gemini to turn it into a structured Candidate object.
//
// Supported: .pdf  .docx  .csv  .xlsx  .xls  .txt  .json  .jsonl

import * as XLSX from 'xlsx';
import Papa from 'papaparse';

export type ParsedFile = {
  fileName: string;
  fileType: string;
  /** One entry per "candidate unit" found in the file.
   *  Most file types produce exactly one entry (the whole file = one resume).
   *  CSV/XLSX with multiple rows produce one entry per row. */
  textBlocks: string[];
};

function getExtension(fileName: string): string {
  const parts = fileName.toLowerCase().split('.');
  return parts.length > 1 ? parts[parts.length - 1] : '';
}

async function parsePdf(file: File): Promise<string> {
  // Dynamic import keeps the (largeish) pdf.js bundle out of the main chunk
  // until someone actually uploads a PDF.
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = '';
  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const pageText = content.items.map((item) => ('str' in item ? item.str : '')).join(' ');
    fullText += pageText + '\n\n';
  }
  return fullText.trim();
}

async function parseDocx(file: File): Promise<string> {
  const mammoth = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value.trim();
}

async function parseCsv(file: File): Promise<string[]> {
  const text = await file.text();
  const result = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: true,
  });
  // Each row becomes its own text block — "Name: X, Title: Y, ..." — so
  // the extraction model treats each row as one candidate.
  return result.data.map((row) =>
    Object.entries(row)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n')
  );
}

async function parseXlsx(file: File): Promise<string[]> {
  const arrayBuffer = await file.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: 'array' });
  const blocks: string[] = [];

  for (const sheetName of workbook.SheetNames) {
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json<Record<string, string>>(sheet, { defval: '' });
    for (const row of rows) {
      blocks.push(
        Object.entries(row)
          .map(([k, v]) => `${k}: ${v}`)
          .join('\n')
      );
    }
  }
  return blocks;
}

async function parseJson(file: File): Promise<string[]> {
  const text = await file.text();
  try {
    const data = JSON.parse(text);
    const items = Array.isArray(data) ? data : [data];
    return items.map((item) => JSON.stringify(item, null, 2));
  } catch {
    // Not valid JSON as a whole — maybe it's JSONL
    return text
      .split('\n')
      .filter((line) => line.trim())
      .map((line) => {
        try {
          return JSON.stringify(JSON.parse(line), null, 2);
        } catch {
          return line;
        }
      });
  }
}

/**
 * Parses any supported file into one or more raw text blocks ready for
 * AI extraction. Throws a user-friendly error for unsupported types.
 */
export async function parseFile(file: File): Promise<ParsedFile> {
  const ext = getExtension(file.name);

  switch (ext) {
    case 'pdf':
      return { fileName: file.name, fileType: 'pdf', textBlocks: [await parsePdf(file)] };
    case 'docx':
      return { fileName: file.name, fileType: 'docx', textBlocks: [await parseDocx(file)] };
    case 'csv':
      return { fileName: file.name, fileType: 'csv', textBlocks: await parseCsv(file) };
    case 'xlsx':
    case 'xls':
      return { fileName: file.name, fileType: 'xlsx', textBlocks: await parseXlsx(file) };
    case 'txt':
      return { fileName: file.name, fileType: 'txt', textBlocks: [await file.text()] };
    case 'json':
    case 'jsonl':
      return { fileName: file.name, fileType: ext, textBlocks: await parseJson(file) };
    default:
      throw new Error(
        `Unsupported file type ".${ext}". Supported types: PDF, DOCX, CSV, XLSX, TXT, JSON, JSONL.`
      );
  }
}

export const ACCEPTED_FILE_EXTENSIONS = '.pdf,.docx,.csv,.xlsx,.xls,.txt,.json,.jsonl';

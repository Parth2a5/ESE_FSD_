import fs from 'node:fs';
import path from 'node:path';

const inputPath = path.resolve('docs/project-report.md');
const outputPath = path.resolve('docs/AI_Employee_Performance_Report.pdf');
const markdown = fs.readFileSync(inputPath, 'utf8');

const pageWidth = 595;
const pageHeight = 842;
const margin = 54;
const lineHeight = 14;
const maxChars = 86;

const escapePdf = (value) =>
  value
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, '');

const cleanLine = (line) => {
  return line
    .replace(/^#{1,6}\s+/, '')
    .replace(/^\|\s*/g, '')
    .replace(/\s*\|\s*/g, ' | ')
    .replace(/`{1,3}/g, '')
    .replace(/\*\*/g, '')
    .trimEnd();
};

const wrapLine = (line) => {
  const cleaned = cleanLine(line);
  if (!cleaned) return [''];

  const words = cleaned.split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) lines.push(current);
  return lines;
};

const sourceLines = markdown.split(/\r?\n/);
const pages = [];
let currentPage = [];
let remainingLines = Math.floor((pageHeight - margin * 2) / lineHeight);

for (const sourceLine of sourceLines) {
  const wrapped = wrapLine(sourceLine);

  for (const line of wrapped) {
    if (remainingLines <= 0) {
      pages.push(currentPage);
      currentPage = [];
      remainingLines = Math.floor((pageHeight - margin * 2) / lineHeight);
    }

    currentPage.push(line);
    remainingLines -= 1;
  }
}

if (currentPage.length) pages.push(currentPage);

const objects = [];
const addObject = (body) => {
  objects.push(body);
  return objects.length;
};

const fontObject = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
const pageRefs = [];

for (const [pageIndex, pageLines] of pages.entries()) {
  const textCommands = [
    'BT',
    '/F1 10 Tf',
    `${margin} ${pageHeight - margin} Td`,
    `(${escapePdf('AI-Based Employee Performance Analytics Report')}) Tj`,
    `0 -${lineHeight * 1.5} Td`
  ];

  for (const line of pageLines) {
    textCommands.push(`(${escapePdf(line)}) Tj`);
    textCommands.push(`0 -${lineHeight} Td`);
  }

  textCommands.push(`0 -${lineHeight} Td`);
  textCommands.push(`(${escapePdf(`Page ${pageIndex + 1} of ${pages.length}`)}) Tj`);
  textCommands.push('ET');

  const stream = textCommands.join('\n');
  const contentRef = addObject(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`);
  const pageRef = addObject(
    `<< /Type /Page /Parent PAGES_REF 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontObject} 0 R >> >> /Contents ${contentRef} 0 R >>`
  );

  pageRefs.push(pageRef);
}

const pagesObject = addObject(`<< /Type /Pages /Kids [${pageRefs.map((ref) => `${ref} 0 R`).join(' ')}] /Count ${pageRefs.length} >>`);
const catalogObject = addObject(`<< /Type /Catalog /Pages ${pagesObject} 0 R >>`);

for (const pageRef of pageRefs) {
  objects[pageRef - 1] = objects[pageRef - 1].replace('PAGES_REF', String(pagesObject));
}

let pdf = '%PDF-1.4\n';
const offsets = [0];

for (let index = 0; index < objects.length; index += 1) {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${index + 1} 0 obj\n${objects[index]}\nendobj\n`;
}

const xrefOffset = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;

for (let index = 1; index < offsets.length; index += 1) {
  pdf += `${String(offsets[index]).padStart(10, '0')} 00000 n \n`;
}

pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogObject} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, pdf);

console.log(`Created ${outputPath}`);

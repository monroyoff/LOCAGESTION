/**
 * Utilitaire d'export CSV universel et incorruptible
 * Conforme RFC 4180 avec BOM UTF-8 (\uFEFF) et séparateur point-virgule (;)
 * Compatible avec Microsoft Excel, Apple Numbers, Google Sheets et LibreOffice.
 */

import { notifyDownloadComplete } from './download-notifier';

export function downloadCSV(filename: string, headers: string[], rows: (string | number)[][]) {
  if (typeof window === 'undefined') return;

  const escapeCell = (val: string | number | null | undefined): string => {
    if (val === null || val === undefined) return '""';
    let str = String(val);
    // Protection contre CSV Formula Injection (=, +, -, @ en début de cellule Excel)
    if (/^[\t\r\n]*[=+\-@]/.test(str)) {
      str = `'${str}`;
    }
    return `"${str.replace(/"/g, '""')}"`;
  };

  const csvContent = [
    headers.map(escapeCell).join(';'),
    ...rows.map((row) => row.map(escapeCell).join(';')),
  ].join('\r\n');

  const finalFilename = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', finalFilename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  // Notification à l'écran du téléchargement
  notifyDownloadComplete(finalFilename);
}


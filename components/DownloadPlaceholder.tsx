"use client";

import { Download } from "lucide-react";

interface DownloadPlaceholderProps {
  title: string;
  description: string;
  fileName: string;
  label?: string;
  className?: string;
}

function pdfText(value: string) {
  return value
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .normalize("NFKD")
    .replace(/[^\x20-\x7E]/g, "?")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(value: string, limit = 76) {
  const words = value.split(/\s+/);
  const lines: string[] = [];
  let line = "";

  words.forEach((word) => {
    if (line && line.length + word.length + 1 > limit) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  });

  if (line) lines.push(line);
  return lines;
}

function textCommands(lines: string[], leading: number) {
  return lines.flatMap((line, index) => [
    ...(index === 0 ? [] : [`0 -${leading} Td`]),
    `(${pdfText(line)}) Tj`,
  ]);
}

function createPlaceholderPdf(title: string, description: string) {
  const content = [
    "BT",
    "/F1 18 Tf",
    "50 750 Td",
    ...textCommands(wrapText(title, 52), 22),
    "/F1 12 Tf",
    "0 -36 Td",
    ...textCommands(wrapText("Temporary placeholder document"), 16),
    "0 -28 Td",
    ...textCommands(wrapText(description), 16),
    "0 -36 Td",
    ...textCommands(
      wrapText("Replace this file with the final Crack & Heal resource when available."),
      16
    ),
    "ET",
  ].join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
  ];

  let document = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(document.length);
    document += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = document.length;
  document += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    document += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  document += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return document;
}

export default function DownloadPlaceholder({
  title,
  description,
  fileName,
  label = "Download placeholder",
  className,
}: DownloadPlaceholderProps) {
  const handleDownload = () => {
    const blob = new Blob([createPlaceholderPdf(title, description)], {
      type: "application/pdf",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className={
        className ??
        "inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
      }
      aria-label={`${label}: ${title}`}
    >
      {label}
      <Download className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}

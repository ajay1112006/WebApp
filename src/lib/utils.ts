import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatFileType(mimeType: string): string {
  if (!mimeType) return 'DOC';
  
  const mapping: Record<string, string> = {
    'application/pdf': 'PDF',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
    'application/msword': 'DOC',
    'text/plain': 'TXT',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PPTX',
    'application/vnd.ms-powerpoint': 'PPT',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'XLSX',
    'application/vnd.ms-excel': 'XLS',
    'text/csv': 'CSV',
  };

  if (mapping[mimeType]) return mapping[mimeType];

  // Fallback: extract the part after / and clean it up
  const part = mimeType.split('/')[1] || '';
  if (part.includes('word')) return 'DOCX';
  if (part.includes('pdf')) return 'PDF';
  
  return part.split('.')[0].toUpperCase().substring(0, 4) || 'DOC';
}

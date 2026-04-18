export function chunkText(text: string, chunkSize: number = 1000, overlap: number = 200): string[] {
  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    let end = start + chunkSize;
    
    // If not at the end, try to find a sentence/paragraph break to split at
    if (end < text.length) {
      const lastPeriod = text.lastIndexOf('.', end);
      const lastNewline = text.lastIndexOf('\n', end);
      const splitAt = Math.max(lastPeriod, lastNewline);
      
      // If we found a good break point within reasonable distance, use it
      if (splitAt > start + chunkSize / 2) {
        end = splitAt + 1;
      }
    }

    chunks.push(text.slice(start, end).trim());
    start = end - overlap;
    
    // Safety check to prevent infinite loop
    if (start >= text.length - overlap && start < text.length) {
      chunks.push(text.slice(start).trim());
      break;
    }
    if (start < 0) start = 0;
  }

  return chunks.filter(c => c.length > 0);
}

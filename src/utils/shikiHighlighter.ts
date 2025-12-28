import { createHighlighter, type Highlighter } from 'shiki';

let highlighterPromise: Promise<Highlighter> | null = null;

export function getShikiHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      // ✅ MUST be plural
     themes: ['vitesse-light', 'vitesse-dark'],
      // ✅ Explicit language bundles
      langs: [
        'javascript',
        'typescript',
        'java',
        'python',
        'json',
        'html',
        'css',
        'sql'
      ]
    });
  }

  return highlighterPromise;
}
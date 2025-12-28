import { theme } from '../theme';
import type { CSSProperties } from 'react';

interface CodeEditorProps {
  code: string;
  setCode: (code: string) => void;
  style?: CSSProperties; // external layout styles
}

export default function CodeEditor({
  code,
  setCode,
  style
}: CodeEditorProps) {
  return (
    <div style={{ ...style, height: 360 }}>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        placeholder="Paste your code here…"
        style={{
          width: '100%',
          height: '100%',
          background: theme.colors.editorBg,
          color: theme.colors.text,
          fontFamily:
            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          fontSize: 14,
          lineHeight: 1.6,
          padding: 8,
          borderRadius: theme.radius.md,
          border: `1px solid ${theme.colors.border}`,
          resize: 'none',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word'
        }}
      />
    </div>
  );
}

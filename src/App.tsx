import { useEffect, useRef, useState } from 'react';
import { getShikiHighlighter } from './utils/shikiHighlighter';
import { downloadNodeAsImage } from './utils/downloadImage';

import CodeEditor from './components/CodeEditor';
import Preview from './components/Preview';
import Toolbar from './components/Toolbar';
import ResizeHandle from './components/ResizeHandle';

const DEFAULT_SPLIT = 50;

export default function App() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [fileName, setFileName] = useState('code.png');
  const [html, setHtml] = useState('');
  const [previewPercent, setPreviewPercent] = useState(DEFAULT_SPLIT);

  const previewRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  /* ===========================
     RESIZE (UNCONSTRAINED)
     =========================== */
  const handleResize = (deltaPx: number) => {
    const width = containerRef.current?.clientWidth;
    if (!width) return;

    const deltaPercent = (deltaPx / width) * 100;

    setPreviewPercent((p) => p + deltaPercent);
  };

  /* ===========================
     DOWNLOAD
     =========================== */
  const handleDownload = async () => {
    if (!previewRef.current) return;

    const node = previewRef.current;
    node.classList.add('no-scrollbar');

    const safeName = fileName.endsWith('.png')
      ? fileName
      : `${fileName}.png`;

    try {
      await downloadNodeAsImage(node, safeName);
    } finally {
      node.classList.remove('no-scrollbar');
    }
  };

  /* ===========================
     RESET WHEN EMPTY
     =========================== */
  useEffect(() => {
    if (!code.trim()) {
      setPreviewPercent(DEFAULT_SPLIT);
      setHtml('');
      return;
    }

    (async () => {
      const highlighter = await getShikiHighlighter();

      const lang = highlighter
        .getLoadedLanguages()
        .includes(language)
        ? language
        : 'plaintext';

      const result = highlighter.codeToHtml(code, {
        lang,
        themes: {
          light: 'vitesse-light',
          dark: 'vitesse-dark'
        }
      });

      setHtml(result);
    })();
  }, [code, language]);

  return (
    <div style={{ padding: 48 }}>
      <Toolbar
        language={language}
        setLanguage={setLanguage}
        fileName={fileName}
        setFileName={setFileName}
        hasCode={!!code.trim()}
        onDownload={handleDownload}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          ref={containerRef}
          style={{
            display: 'grid',
            gridTemplateColumns: `${100 - previewPercent}% 6px ${previewPercent}%`,
            alignItems: 'stretch',
            position: 'relative',  
          }}
        >
          {/* Editor */}
<div style={{ width: `${previewPercent}%`, paddingRight: 8 }}>
  <CodeEditor code={code} setCode={setCode} />
</div>

{/* Resize handle */}
<ResizeHandle
  onResize={handleResize}
  leftPercent={previewPercent}
/>

{/* Preview */}
<div style={{ flex: 1, paddingLeft: 8 }}>
  <Preview
    html={html}
    previewRef={previewRef}
    fileName={fileName}
  />
</div>
        </div>
      </div>
    </div>
  );
}
